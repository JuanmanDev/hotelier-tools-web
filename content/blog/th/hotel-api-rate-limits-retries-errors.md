---
title: "ขีดจำกัดการเรียกและการลองใหม่ของ Hotel API: รับมือ 429, 502 และ create_uncertain โดยไม่สร้างการจองซ้ำ"
seoTitle: "ขีดจำกัดการเรียกและการลองใหม่ของ Hotel API: 429, 502 (2026)"
description: "Hotelier Tools API อนุญาต 100 คำขอต่อนาทีต่อ IP อ่าน header ขีดจำกัด หน่วงเวลาเมื่อเจอ 429 และลองใหม่หลัง create_uncertain อย่างปลอดภัย"
date: 2026-11-26
category: api
tags: [api, ขีดจำกัดการเรียก, ลองใหม่, ข้อผิดพลาด, ความเสถียร, little hotelier, โค้ด]
keywords: [hotel api rate limit, little hotelier api rate limit, api 429 retry after, ตรรกะลองใหม่ hotel api, create_uncertain reservation api, จัดการข้อผิดพลาด hotel api, idempotent reservation api, hotelier tools rate limit]
feature: api-mcp
demoPath: /developer/rest-api
cover: /images/blog/demo/en/rest-api-reference.webp
coverAlt: "หน้าเอกสารอ้างอิง REST API ใน Hotelier Tools พร้อมตารางกลุ่ม endpoint และตัวอย่างโค้ดสำหรับการจัดการข้อผิดพลาด"
faq:
  - q: "ขีดจำกัดการเรียกของ Hotelier Tools API คือเท่าไร"
    a: "100 คำขอต่อนาทีต่อที่อยู่ IP ทุกคำตอบมี header X-RateLimit-Limit, X-RateLimit-Remaining และ X-RateLimit-Reset ส่วน 429 จะมี Retry-After ด้วย"
  - q: "ควรทำอย่างไรเมื่อได้ 429"
    a: "รอตามจำนวนวินาทีใน Retry-After แล้วลองใหม่ อย่าลองใหม่ทันทีในลูป ลดจำนวนการเรียกโดยแบ่งเป็นช่วงวันที่"
  - q: "create_uncertain บน POST /reservations หมายถึงอะไร"
    a: "502 พร้อม create_uncertain หมายความว่า Little Hotelier อาจสร้างการจองแล้ว แม้การเรียกจะล้มเหลว ให้ค้นหาการจองก่อนส่งคำขอเดิมอีกครั้ง ไม่เช่นนั้นอาจสร้างซ้ำ"
  - q: "ลองใหม่ POST ที่ล้มเหลวได้อย่างปลอดภัยไหม"
    a: "ไม่ใช่โดยอัตโนมัติ คำขอ GET ทำซ้ำได้อย่างปลอดภัย ส่วน POST ที่สร้างหรือส่งอะไรต้องตรวจสอบก่อน เช่น อ่านสรุป รายการ หรือการจอง"
  - q: "การตอบกลับ 423 หมายถึงอะไร"
    a: "การเข้าสู่ระบบ Little Hotelier ของที่พักถูกหยุดชั่วคราวหลังล็อกอินล้มเหลวซ้ำ (lh_frozen) ยังไม่มีการดำเนินการใด การลองใหม่จึงไม่ช่วยจนกว่าจะแก้ล็อกอิน"
---

บั๊กของงานเชื่อมต่อส่วนใหญ่ไม่ได้เกิดในเส้นทางปกติ แต่ปรากฏเมื่อ API บอกว่า "ช้าลงหน่อย" หรือ "ติดต่ออีกระบบไม่ได้" กลางงาน คู่มือนี้อธิบายขีดจำกัดการเรียกของ Hotelier Tools วิธีหน่วงเวลาเมื่อเจอ 429 และวิธีลองใหม่หลัง 502 โดยไม่สร้างการจองซ้ำ

ตัวอย่างใช้ Node.js 22+ สำหรับตารางข้อผิดพลาดฉบับเต็ม ดู[เอกสารอ้างอิง REST API](/blog/hotelier-tools-openapi-rest-api-reference)

## ขีดจำกัด

ขีดจำกัดคือ **100 คำขอต่อนาทีต่อที่อยู่ IP** header บอกว่าคุณอยู่ตรงไหน:

- `X-RateLimit-Limit`: เพดานของช่วงเวลานั้น
- `X-RateLimit-Remaining`: จำนวนการเรียกที่เหลือ
- `X-RateLimit-Reset`: เวลาที่ช่วงเวลารีเซ็ต

หากเกิน คุณจะได้ `429` พร้อม `Retry-After` เป็นวินาที ขีดจำกัดนับต่อ IP ดังนั้นเซิร์ฟเวอร์ที่รันสคริปต์สิบตัวผ่านที่อยู่เดียวจะใช้โควตาร่วมกัน

## อ่าน header ทุกการเรียก

```js [rate-aware-fetch.mjs]
export async function apiFetch(path, options = {}) {
  const res = await fetch(`https://dashboard.hotelier.tools/api/v1${path}`, {
    ...options,
    headers: { Authorization: `Bearer ${process.env.HT_API_KEY}`, ...options.headers },
  });
  const remaining = Number(res.headers.get("X-RateLimit-Remaining"));
  if (Number.isFinite(remaining) && remaining < 10) {
    console.warn(`Only ${remaining} calls left this minute`);
  }
  return res;
}
```

## หน่วงเวลาเมื่อเจอ 429

ใช้ `Retry-After` เมื่อมี และถอยกลับไปใช้ exponential backoff เมื่อไม่มี จำกัดจำนวนครั้งที่ลอง เพื่อให้งานที่พังหยุดแทนที่จะหมุนไปเรื่อย ๆ

```js [backoff.mjs]
export async function withBackoff(fn, { maxAttempts = 5 } = {}) {
  for (let attempt = 1; ; attempt++) {
    const res = await fn();
    if (res.status !== 429 && res.status !== 502 && res.status !== 503) return res;
    if (attempt >= maxAttempts) throw new Error(`Gave up after ${attempt} attempts: ${res.status}`);

    const retryAfter = Number(res.headers.get("Retry-After"));
    const waitSeconds = Number.isFinite(retryAfter) && retryAfter > 0
      ? retryAfter
      : Math.min(60, 2 ** attempt);
    console.warn(`${res.status}, waiting ${waitSeconds}s (attempt ${attempt})`);
    await new Promise((r) => setTimeout(r, waitSeconds * 1000));
  }
}
```

ใช้ wrapper นี้กับการอ่านเท่านั้น การลองใหม่ของการอ่านปลอดภัย แต่การลองใหม่ของการเขียนต้องผ่านการตรวจสอบด้านล่าง

## ลองใหม่อย่างปลอดภัย: GET เทียบกับ POST

| ประเภทการเรียก | ทำซ้ำได้อย่างปลอดภัยไหม | สิ่งที่ต้องทำก่อนลองใหม่ |
|---|---|---|
| `GET` (รายการ การอ่าน การดาวน์โหลด) | ได้ | ลองใหม่พร้อม backoff ได้เลย |
| `POST` ที่สร้างบางอย่าง (`/reservations`, ใบแจ้งหนี้, ลิงก์ชำระเงิน) | ไม่ใช่แบบไม่ดูตา | ค้นหาวัตถุนั้นก่อน |
| `POST` ที่ส่งบางอย่าง (อีเมล ข้อความถึงแขก การยื่นเอกสาร) | ไม่ได้ | ตรวจบันทึกหรือกล่องขาออกก่อนส่งซ้ำ |
| `POST /price-recommendations/apply` และการเขียนราคาอื่น ๆ | ไม่ได้ | อ่านค่าปัจจุบันและบันทึกราคา |

## ตัวอันตราย: create_uncertain

เมื่อ `POST /reservations` คืน `502` พร้อม `create_uncertain` แสดงว่าเซิร์ฟเวอร์ยืนยันไม่ได้ว่า Little Hotelier สร้างการจองหรือไม่ การจองอาจมีอยู่แล้ว การส่ง body เดิมอีกครั้งอาจสร้างรายการซ้ำ

ลำดับที่ปลอดภัย:

1. หยุด อย่าส่งคำขอซ้ำ
2. ค้นหาการจองด้วย `GET /guests?query=` โดยใช้ชื่อแขก อีเมล หรือโทรศัพท์ หรือดึงรายการจองของช่วงเช็คอิน
3. หากพบ ให้บันทึก ID แล้วทำต่อ
4. หากไม่พบหลังรอสักครู่ ให้สร้างอีกครั้งหนึ่งและบันทึกทั้งสองครั้ง

```js [create-reservation-safely.mjs]
async function createReservationOnce(body, searchFn) {
  const res = await fetch("https://dashboard.hotelier.tools/api/v1/reservations", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.HT_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (res.ok) return data;

  if (res.status === 502 && data.data?.code === "create_uncertain") {
    const existing = await searchFn(body); // your lookup, using GET /guests or GET /reservations
    if (existing) return { recovered: true, existing };
    throw new Error("create_uncertain and no match found. Check Little Hotelier before retrying.");
  }
  throw new Error(`${res.status} ${data.data?.code ?? ""} ${data.statusMessage ?? ""}`);
}
```

## รหัสสถานะอื่นที่ต้องตอบสนองต่างกัน

- **423 `lh_frozen`** การเข้าสู่ระบบ Little Hotelier ของที่พักถูกหยุดชั่วคราวหลังล็อกอินล้มเหลว ยังไม่มีการดำเนินการใด การลองใหม่ในลูปอาจทำให้การหยุดนั้นนานขึ้น ให้แก้ล็อกอินในหน้า Credentials
- **502 `lh_unavailable`** Little Hotelier ไม่ตอบ การเขียนยังไม่เกิดขึ้น หน่วงเวลาแล้วลองใหม่เหมือนการอ่าน
- **503** บริการทำสิ่งนี้ไม่ได้ในตอนนี้ เช่น ผู้ให้บริการอีเมลล่ม ลองใหม่ภายหลัง
- **402 หรือ 403** แพ็กเกจหรือสิทธิ์ การลองใหม่ไม่เปลี่ยนคำตอบ

## ออกแบบงานให้ทำงานได้ดี

- **กระจายงาน** งานที่อ่าน 300 ครั้งในหนึ่งนาทีจะเจอ 429 รันเป็นช่วงตามที่อธิบายใน[การดึงรายการจองด้วยโค้ด](/blog/hotel-api-list-reservations-code)
- **บันทึกทุกการเขียน** เก็บคำขอ สถานะคำตอบ และรหัสข้อมูล คุณจะต้องใช้เมื่อเจอ `create_uncertain`
- **หนึ่งงานต่อหนึ่งวัตถุประสงค์** รายงานรายคืนกับแดชบอร์ดสดไม่จำเป็นต้องใช้ลูปเดียวกัน
- **หยุดเมื่อเจอ 401 และ 403** นี่คือปัญหาการตั้งค่า backoff แก้ไม่ได้ และจะซ่อนปัญหาไว้เท่านั้น

## สรุป

- 100 คำขอต่อนาทีต่อ IP อ่าน `X-RateLimit-Remaining` และเคารพ `Retry-After`
- หน่วงเวลาแล้วลองใหม่การอ่านได้อิสระ ตรวจก่อนลองใหม่ทุกอย่างที่สร้างหรือส่ง
- `create_uncertain` หมายถึงค้นหาก่อนแล้วค่อยตัดสินใจ อย่าส่งซ้ำแบบไม่ดูตา
- 401, 402, 403 และ 423 ไม่ใช่ปัญหาที่แก้ด้วยการลองใหม่ ให้แก้ที่สาเหตุ

ที่เกี่ยวข้อง: [การยืนยันตัวตนและข้อผิดพลาดของคีย์](/blog/hotel-api-authentication-api-keys) และ[ใบแจ้งหนี้ผ่าน API](/blog/hotel-api-invoices-pdf-download)
