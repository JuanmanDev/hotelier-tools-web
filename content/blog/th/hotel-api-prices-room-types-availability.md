---
title: "Hotel API: อ่านราคา ประเภทห้อง และห้องว่างตามวันที่ (พร้อมโค้ด) และสิ่งที่ไม่ควรเขียน"
seoTitle: "Hotel API ราคา ประเภทห้อง และห้องว่าง (โค้ด, 2026)"
description: "อ่านราคา สต็อก และประเภทห้องตามช่วงวันที่ด้วย Hotelier Tools API (curl, JavaScript) และดูว่าการเขียนราคาแบบใดเปลี่ยนราคาที่แขกเห็น"
date: 2026-11-26
category: api
tags: [api, ราคา, ห้องว่าง, ประเภทห้อง, สต็อก, โค้ด, little hotelier]
keywords: [hotel availability api, hotel room types api, little hotelier prices api, hotel inventory api, ตรวจห้องว่างด้วยโค้ด, ตัวอย่าง api ราคาห้องพัก, hotelier tools prices endpoint, api ราคาโรงแรมแบบอ่านอย่างเดียว]
feature: api-mcp
demoPath: /developer/rest-api
cover: /images/blog/demo/en/rest-api-reference.webp
coverAlt: "เอกสารอ้างอิง REST API ใน Hotelier Tools แสดงกลุ่ม endpoint ได้แก่ Prices, Pricing และ Competitor prices พร้อมเทมเพลตโค้ดด้านล่าง"
faq:
  - q: "endpoint ไหนให้ราคาและสต็อก"
    a: "GET /prices พร้อม startDate และ endDate พารามิเตอร์ทั้งสองจำเป็น และการเรียกจะคืนราคาและสต็อกของช่วงนั้น"
  - q: "แสดงรายการประเภทห้องอย่างไร"
    a: "GET /room-types พร้อมพารามิเตอร์ startDate จะคืนประเภทห้องและสต็อกตั้งแต่วันที่นั้น"
  - q: "API บอกแขกได้ไหมว่ามีห้องว่าง"
    a: "ได้ ผ่านข้อมูลชุดเดียวกับที่ปฏิทินของคุณแสดง ใช้สำหรับการตรวจภายใน แดชบอร์ด หรือเอเจนต์ที่ตอบคำถามพนักงาน สำหรับการจองของแขกให้ใช้ booking engine ของ Little Hotelier"
  - q: "การเรียกราคาแบบใดเปลี่ยนสิ่งที่แขกจ่าย"
    a: "POST /price-recommendations/apply และเส้นทาง apply หรือ write อื่น ๆ ภายใต้ pricing เปลี่ยนราคาจริง ควรอ่านคำแนะนำและบันทึกก่อนดำเนินการใด ๆ และอย่ารันจากลูป"
  - q: "ต้องมีสิทธิ์พิเศษเพื่ออ่านราคาไหม"
    a: "GET /prices ต้องมี pricing.view ส่วน GET /room-types ต้องมี reservations.view คีย์ที่ไม่มีสิทธิ์จะได้ 403 พร้อม data.code เป็น permission_denied ให้ตรวจรายการ x-permission ของแต่ละการดำเนินการ"
---

ราคา สต็อก และประเภทห้องตอบคำถามที่ทีมโรงแรมถามบ่อยที่สุด: สุดสัปดาห์หน้ามีอะไรว่าง เดือนมีนาคมเราคิดราคาเท่าไร และประเภทห้องใดใกล้เต็ม คู่มือนี้แสดงการเรียกอ่านสำหรับคำถามเหล่านั้น วิธีเรียกอย่างปลอดภัย และการเรียกราคาแบบใดที่เปลี่ยนสิ่งที่แขกจ่าย endpoint แบบอ่านไม่เปลี่ยนอะไร แต่ endpoint แบบเขียนเปลี่ยน

เรื่องการยืนยันตัวตน ให้อ่าน [คู่มือการยืนยันตัวตน API](/blog/hotel-api-authentication-api-keys) ก่อน ตัวอย่างใช้ `$HT_API_KEY`

## อ่านราคาและสต็อกของช่วงวันที่

`GET /prices` ต้องใช้ทั้ง `startDate` และ `endDate` ให้ช่วงสั้นไว้ อย่างมากไม่กี่สัปดาห์ เพื่อให้คำตอบอ่านง่าย

```bash [curl]
curl -s "https://dashboard.hotelier.tools/api/v1/prices?startDate=2027-02-01&endDate=2027-02-14" \
  -H "Authorization: Bearer $HT_API_KEY"
```

```js [Node.js 22+]
const params = new URLSearchParams({ startDate: "2027-02-01", endDate: "2027-02-14" });
const res = await fetch(`https://dashboard.hotelier.tools/api/v1/prices?${params}`, {
  headers: { Authorization: `Bearer ${process.env.HT_API_KEY}` }
});
const body = await res.json();
if (!res.ok) throw new Error(`${res.status} ${body.data?.code ?? ""}`);
console.log(JSON.stringify(body, null, 2).slice(0, 2000));
```

พิมพ์คำตอบหนึ่งครั้งก่อนเขียนโค้ดแยกวิเคราะห์ ชื่อฟิลด์ของราคาและสต็อกกำหนดไว้ในชนิดข้อมูลของสเปก จึงควรตรวจใน OpenAPI JSON แทนการเดา

## แสดงรายการประเภทห้อง

ประเภทห้องให้ชื่อและโครงสร้างสต็อกที่ราคาอ้างถึง เรียกครั้งเดียวต่อการรันและแคชผลลัพธ์ เพราะเปลี่ยนไม่บ่อย

```python [room_types.py]
import os, json, urllib.parse, urllib.request

params = urllib.parse.urlencode({"startDate": "2027-02-01"})
req = urllib.request.Request(
    f"https://dashboard.hotelier.tools/api/v1/room-types?{params}",
    headers={"Authorization": f"Bearer {os.environ['HT_API_KEY']}"},
)
with urllib.request.urlopen(req, timeout=20) as r:
    print(json.dumps(json.load(r), indent=2)[:2000])
```

## การตรวจห้องว่างแบบง่าย

"เราว่างในวันเหล่านี้ไหม" มักเป็นสองคำถาม: มีประเภทห้องอะไรบ้าง และสต็อกของแต่ละคืนเป็นเท่าไร นำสองส่วนมาประกอบกันในโค้ดของคุณ:

```js [availability-check.mjs]
const KEY = process.env.HT_API_KEY;
const H = { Authorization: `Bearer ${KEY}` };
const BASE = "https://dashboard.hotelier.tools/api/v1";

async function get(path, query) {
  const res = await fetch(`${BASE}${path}?${new URLSearchParams(query)}`, { headers: H });
  const body = await res.json();
  if (!res.ok) throw new Error(`${path} ${res.status} ${body.data?.code ?? ""}`);
  return body;
}

const [rooms, prices] = await Promise.all([
  get("/room-types", { startDate: "2027-02-01" }),
  get("/prices", { startDate: "2027-02-01", endDate: "2027-02-03" }),
]);

// Inspect both bodies once, then map room type IDs to the inventory rows you need.
console.log("room types:", JSON.stringify(rooms).slice(0, 500));
console.log("prices:", JSON.stringify(prices).slice(0, 500));
```

เรียกสองครั้งแบบขนานได้ แต่อย่าเรียก endpoint ราคาหนึ่งครั้งต่อคืน เพราะจะคูณจำนวนคำขอเทียบกับขีดจำกัดการเรียก

## การเรียกแบบเขียน: เปลี่ยนราคาจริง

การอ่านปลอดภัย การเรียกเหล่านี้เปลี่ยนสิ่งที่แขกเห็นหรือจ่าย จึงควรถือว่าแต่ละรายการเป็นการเปลี่ยนแปลงบนระบบจริง:

- `POST /price-recommendations/apply` ใช้ราคาที่แนะนำกับ Little Hotelier ต้องมี `pricing.apply` และรับ `updates` เป็นรายการ หรือ `window` อย่างใดอย่างหนึ่ง ไม่ใช่ทั้งสอง
- การเรียกอื่นภายใต้ `pricing` และ `price-recommendations` เขียนกฎหรือราคา
- การหยุดขายและการเปลี่ยนช่องทาง รวมถึงลิงก์ชำระเงิน ก็ส่งผลถึงแขกหรือ OTA เช่นกัน

ก่อนการเขียนใด ๆ:

1. อ่านคำแนะนำหรือค่าปัจจุบันแล้วบันทึกไว้
2. ตรวจ endpoint บันทึกราคา เพื่อให้เห็นก่อนและหลัง
3. ใช้ทีละรายการ ไม่ใช่เป็นรายการยาว แล้วตรวจผลลัพธ์
4. เก็บแฟล็ก `force` และตัวเลือก "ใช้ทั้งหมด" ไว้ให้คนใช้หลังอ่านคำเตือนแล้ว

::callout{type="warning" title="ระบบอัตโนมัติกับราคา"}
สคริปต์ที่ใช้ราคาแนะนำซ้ำทุกชั่วโมงอาจยกเลิกการตัดสินใจด้วยมือข้ามคืน รันการเขียนราคาเฉพาะจากคำขอของคนหรือจากเวิร์กโฟลว์ที่มีขั้นตอนอนุมัติชัดเจน และเก็บบันทึกทุกการเปลี่ยนแปลง
::

## ข้อมูลคู่แข่งและช่องทาง

คีย์เดียวกันอ่านราคาคู่แข่งและคำแนะนำด้านราคาได้ ซึ่งมีประโยชน์สำหรับการเปรียบเทียบรายสัปดาห์ ข้อมูลเบื้องหลัง endpoint เหล่านั้นมาจากฟีเจอร์การดึงข้อมูลและการตั้งราคาในแดชบอร์ด จึงควรตรวจวันที่ความสดใหม่ในแต่ละคำตอบก่อนนำไปใช้ตั้งราคา อ่าน[คู่มือการตั้งราคาแบบไดนามิก](/blog/dynamic-pricing-little-hotelier)เพื่อดูว่าคำแนะนำถูกสร้างอย่างไร

## สรุป

- `GET /prices` ต้องมี `startDate` และ `endDate`; `GET /room-types` ต้องมี `startDate`
- รวมการเรียกไม่กี่ครั้งแบบขนาน แทนการเรียกหนึ่งครั้งต่อคืน
- พิมพ์คำตอบหนึ่งครั้ง แล้วแมปฟิลด์ด้วยชื่อจากสเปก
- การเขียนราคาเปลี่ยนสิ่งที่แขกจ่าย อ่าน บันทึก ใช้ทีละหนึ่ง ตรวจผล

ที่เกี่ยวข้อง: [ดึงรายการจองด้วยโค้ด](/blog/hotel-api-list-reservations-code) และ [ขีดจำกัดการเรียกและการลองใหม่](/blog/hotel-api-rate-limits-retries-errors)
