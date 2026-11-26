---
title: "ใบแจ้งหนี้โรงแรมผ่าน API: อ่านสรุป สร้างใบแจ้งหนี้ และดาวน์โหลด PDF (พร้อมโค้ด)"
seoTitle: "ใบแจ้งหนี้โรงแรมผ่าน API: สร้างและดาวน์โหลด PDF (โค้ด)"
description: "อ่านสรุปใบแจ้งหนี้ของการจอง สร้างใบแจ้งหนี้อย่างปลอดภัย และดาวน์โหลด PDF ด้วย Hotelier Tools API พร้อมโค้ด curl และ Node.js"
date: 2026-11-26
category: api
tags: [api, ใบแจ้งหนี้, pdf, การจอง, โค้ด, little hotelier, บัญชี]
keywords: [hotel invoice api, little hotelier invoice api, ดาวน์โหลดใบแจ้งหนี้โรงแรม pdf api, สร้างใบแจ้งหนี้ api โรงแรม, ใบแจ้งหนี้โรงแรมอัตโนมัติ, endpoint pdf ใบแจ้งหนี้การจอง, hotelier tools invoices api]
feature: invoicing
demoPath: /developer/rest-api
cover: /images/blog/demo/en/invoice-at-checkout.webp
coverAlt: "ใบแจ้งหนี้ตอนเช็คเอาท์ใน Hotelier Tools แสดงขั้นตอนออกใบแจ้งหนี้ของการจอง พร้อมรายละเอียดแขกและตัวเลือกดาวน์โหลดใบแจ้งหนี้"
faq:
  - q: "endpoint ไหนแสดงใบแจ้งหนี้ของการจอง"
    a: "GET /reservations/{id}/invoices คืนสรุปใบแจ้งหนี้ของการจองนั้น ให้อ่านก่อนสร้างอะไรก็ตาม"
  - q: "สร้างใบแจ้งหนี้ผ่าน API อย่างไร"
    a: "POST /reservations/{id}/invoices ต้องมีสิทธิ์ invoicing.issue การเรียกแต่ละครั้งอาจสร้างใบแจ้งหนี้เพิ่ม จึงควรอ่านสรุปก่อน"
  - q: "ดาวน์โหลด PDF อย่างไร"
    a: "GET /reservations/{id}/invoices/{invoiceId}/download คืน PDF ของใบแจ้งหนี้หนึ่งใบ ส่ง header Authorization ของคุณแล้วบันทึกไบต์ที่ได้ลงไฟล์"
  - q: "แฟล็ก send ทำอะไร"
    a: "ส่งใบแจ้งหนี้ให้แขกทางอีเมล ปิดไว้ในการทดสอบและสคริปต์ เว้นแต่แขกควรได้รับเอกสารทันที"
  - q: "แฟล็ก force ใช้ทำอะไร"
    a: "ข้ามคำเตือนที่เซิร์ฟเวอร์แสดง เช่น อาจซ้ำกับใบเดิม ใช้เฉพาะหลังจากที่คนอ่านคำเตือนแล้ว"
---

ใบแจ้งหนี้คือจุดที่ความผิดพลาดของ API มีราคาแพงที่สุด การเรียกซ้ำอาจสร้างเอกสารที่สอง และแฟล็ก `send` จะส่งอีเมลถึงแขก คู่มือนี้แสดงวิธีอ่านสรุปใบแจ้งหนี้ สร้างใบแจ้งหนี้ และดาวน์โหลด PDF พร้อมการตรวจสอบที่ทำให้กระบวนการปลอดภัย ตัวอย่างใช้ curl และ Node.js 22+

เริ่มด้วยคีย์ที่มีสิทธิ์ `invoicing.issue` สำหรับการสร้าง และ `reservations.view` สำหรับการอ่าน ดู[การยืนยันตัวตน API](/blog/hotel-api-authentication-api-keys)

## ขั้นตอนที่ 1: อ่านสรุปก่อน

อ่านก่อนเขียนเสมอ สรุปแสดงสิ่งที่มีอยู่แล้วสำหรับการจองนั้น

```bash [curl]
curl -s "https://dashboard.hotelier.tools/api/v1/reservations/{id}/invoices" \
  -H "Authorization: Bearer $HT_API_KEY"
```

หากการจองมีใบแจ้งหนี้อยู่แล้ว ให้หยุดตรงนั้น เว้นแต่คุณมีเหตุผลที่จะสร้างอีกใบ endpoint แบบเขียนจะไม่ตรวจให้คุณ

## ขั้นตอนที่ 2: สร้างใบแจ้งหนี้โดยไม่ส่ง

```js [generate-invoice.mjs]
const BASE = "https://dashboard.hotelier.tools/api/v1";
const H = {
  Authorization: `Bearer ${process.env.HT_API_KEY}`,
  "Content-Type": "application/json",
};
const reservationId = process.argv[2];
if (!reservationId) throw new Error("Usage: node generate-invoice.mjs <reservationId>");

// 1. Read the summary.
const summaryRes = await fetch(`${BASE}/reservations/${reservationId}/invoices`, { headers: H });
const summary = await summaryRes.json();
if (!summaryRes.ok) throw new Error(`summary ${summaryRes.status} ${summary.data?.code ?? ""}`);
console.log("Existing invoices:", JSON.stringify(summary).slice(0, 500));

// 2. Generate, without sending the guest an email.
const res = await fetch(`${BASE}/reservations/${reservationId}/invoices`, {
  method: "POST",
  headers: H,
  body: JSON.stringify({ send: false }),
});
const body = await res.json();
if (res.status === 402) throw new Error(`Plan does not include invoicing: ${body.data?.code}`);
if (res.status === 403) throw new Error(`Role lacks ${body.data?.permission}`);
if (!res.ok) throw new Error(`generate ${res.status} ${body.data?.code ?? ""} ${body.statusMessage ?? ""}`);
console.log("Created:", JSON.stringify(body).slice(0, 500));
```

body รับแฟล็ก `force` และ `send` ปิดทั้งสองไว้ในสคริปต์ ใช้ `send: true` เฉพาะเมื่อแขกต้องได้รับใบแจ้งหนี้ตอนนี้ และหลังจากที่คนตกลงเรื่องเวิร์กโฟลว์นั้นแล้วเท่านั้น

## ขั้นตอนที่ 3: ดาวน์โหลด PDF

การดาวน์โหลดต้องมี `invoicing.view` ใช้ ID ใบแจ้งหนี้จากสรุปหรือจากคำตอบของการสร้าง บันทึกไบต์ลงไฟล์ แทนการพิมพ์ออกมา

```bash [curl]
curl -s -o invoice.pdf \
  "https://dashboard.hotelier.tools/api/v1/reservations/{id}/invoices/{invoiceId}/download" \
  -H "Authorization: Bearer $HT_API_KEY"
file invoice.pdf   # should report a PDF document, not JSON
```

หากไฟล์มี JSON แสดงว่าการเรียกล้มเหลว เปิดด้วยโปรแกรมแก้ไขข้อความแล้วอ่าน `data.code`

## ส่งออกเป็นชุดสำหรับนักบัญชี

สำหรับใบแจ้งหนี้ทั้งเดือน ให้วนตามการจองที่คุณรู้จักอยู่แล้ว ไม่ใช่ทุกการจองของที่พัก พักระหว่างการเรียกและเก็บบันทึกสิ่งที่สร้าง เพื่อให้การรันซ้ำไม่สร้างเอกสารซ้ำ

```js [batch-download.mjs]
import { writeFile } from "node:fs/promises";

const BASE = "https://dashboard.hotelier.tools/api/v1";
const H = { Authorization: `Bearer ${process.env.HT_API_KEY}` };

async function downloadInvoice(reservationId, invoiceId) {
  const res = await fetch(`${BASE}/reservations/${reservationId}/invoices/${invoiceId}/download`, { headers: H });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(`${reservationId}/${invoiceId}: ${res.status} ${body.data?.code ?? ""}`);
  }
  const bytes = Buffer.from(await res.arrayBuffer());
  await writeFile(`invoices/${reservationId}-${invoiceId}.pdf`, bytes);
}

// Example pairs; in practice load them from the summary calls above.
const pairs = [["123", "456"]];
for (const [r, i] of pairs) {
  await downloadInvoice(r, i);
  await new Promise((resolve) => setTimeout(resolve, 700)); // stay well under 100 requests per minute
}
```

สร้างโฟลเดอร์ `invoices` ก่อน ไม่เช่นนั้นการเขียนไฟล์จะล้มเหลว

## สิ่งที่มักผิดพลาด

- **ใบแจ้งหนี้ซ้ำ** สคริปต์สองตัว หรือสคริปต์กับคน สร้างให้การเข้าพักเดียวกัน ให้อ่านสรุปก่อนการสร้างทุกครั้ง
- **อีเมลถึงแขกโดยไม่ตั้งใจ** ปล่อยให้ `send` เปิดอยู่ในการทดสอบ ทดสอบกับการจองที่คุณเป็นเจ้าของ โดยตั้ง `send` เป็น false
- **ผู้ออกใบแจ้งหนี้ผิด** หากคุณใช้ผู้ออกใบแจ้งหนี้สำหรับบริษัทอื่น ให้ตรวจผู้ออกของการจองก่อน endpoint ของผู้ออกใบแจ้งหนี้แยกจากเส้นทางนี้
- **ข้อผิดพลาดเรื่องแพ็กเกจและบทบาท** 402 หมายถึงแพ็กเกจไม่รวมฟีเจอร์นี้ 403 หมายถึงบทบาทของคุณไม่มี `invoicing.issue` ทั้งสองอย่างไม่ใช่บั๊กในโค้ดของคุณ

## สรุป

- อ่านสรุปก่อนการเขียนใด ๆ
- `POST /reservations/{id}/invoices` สร้างเอกสารใหม่ทุกครั้ง ปิด `send` และ `force` ในสคริปต์
- `GET .../download` คืน PDF ตรวจชนิดไฟล์หลังบันทึก
- ทำเป็นชุดพร้อมการพักและบันทึก เพื่อให้การรันซ้ำไม่สร้างซ้ำ

ที่เกี่ยวข้อง: [ขีดจำกัดการเรียกและการลองใหม่](/blog/hotel-api-rate-limits-retries-errors) และ[คู่มือใบแจ้งหนี้ตอนเช็คเอาท์](/blog/send-invoice-to-guest-at-checkout)สำหรับขั้นตอนในแดชบอร์ด
