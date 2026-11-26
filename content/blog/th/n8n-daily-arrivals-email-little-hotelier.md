---
title: "เวิร์กโฟลว์ n8n: ส่งอีเมลรายชื่อผู้เข้าพักพรุ่งนี้จาก Little Hotelier ทุกเช้า (พร้อมโค้ด)"
seoTitle: "n8n + Little Hotelier: เวิร์กโฟลว์อีเมลผู้เข้าพักรายวัน (2026)"
description: "สร้างเวิร์กโฟลว์ n8n ที่เรียก Hotelier Tools API ทุกเช้า กรองผู้เข้าพักพรุ่งนี้ และส่งอีเมลถึงฟรอนต์เดสก์ ตั้งค่าทีละโหนดพร้อมโค้ด"
date: 2026-11-26
category: api
tags: [n8n, ระบบอัตโนมัติ, เวิร์กโฟลว์, little hotelier, api, ผู้เข้าพัก, ฟรอนต์เดสก์, no-code]
keywords: [n8n little hotelier, n8n โรงแรมอัตโนมัติ, little hotelier automation n8n, n8n hotel api workflow, อีเมลผู้เข้าพักรายวัน โรงแรมอัตโนมัติ, n8n http request hotel api, ฟรอนต์เดสก์โรงแรมอัตโนมัติ n8n, hotelier tools n8n]
feature: automations
demoPath: /developer/rest-api
cover: /images/blog/demo/en/daily-lists-arrivals.webp
coverAlt: "รายชื่อผู้เข้าพักรายวันใน Hotelier Tools แสดงแขกที่ถึงกำหนดเช็คอินวันนี้ พร้อมประเภทห้องและป้ายสถานะ"
faq:
  - q: "ต้องเขียนโค้ดเพื่อใช้ n8n กับ Little Hotelier ไหม"
    a: "ไม่มากนัก โหนด HTTP Request เรียก API ได้โดยไม่ต้องเขียนโค้ด เวิร์กโฟลว์นี้ใช้โหนด Code สั้น ๆ สำหรับตัวกรอง ซึ่งทำได้ด้วยโหนด If และ Filter ที่มีใน n8n เช่นกัน"
  - q: "เวิร์กโฟลว์เรียก API endpoint ไหน"
    a: "GET /reservations โดยตั้ง startDate และ endDate เป็นวันพรุ่งนี้ พร้อม status=confirmed ต้องมีสิทธิ์ reservations.view บนคีย์"
  - q: "เก็บ API key ไว้ที่ไหนใน n8n"
    a: "ใน n8n credential ประเภท Header Auth โดยใช้ชื่อ Authorization และค่า Bearer ตามด้วยคีย์ htk_ ของคุณ อย่าพิมพ์คีย์ลงในโหนดโดยตรง เพราะทุกคนที่แก้ไขเวิร์กโฟลว์ได้จะเห็นโหนดนั้น"
  - q: "เวิร์กโฟลว์จะส่งข้อความถึงแขกไหม"
    a: "ไม่ในเวอร์ชันนี้ เพียงอ่านการจองและส่งอีเมลถึงทีมของคุณ การเพิ่มข้อความถึงแขกเป็นอีกขั้นตอนหนึ่งที่ต้องมีการอนุมัติของตัวเอง"
  - q: "ถ้าการเรียก API ล้มเหลวตอน 7 โมงเช้าล่ะ"
    a: "เปิด Retry On Fail ที่โหนด HTTP Request พร้อมเวลารอสั้น ๆ และเพิ่มสาขาข้อผิดพลาดที่ส่งอีเมลรหัสข้อผิดพลาดให้คุณ เวิร์กโฟลว์ที่ล้มเหลวอย่างเงียบ ๆ แย่กว่าเวิร์กโฟลว์ที่มาช้า"
---

ฟรอนต์เดสก์ส่วนใหญ่เริ่มวันด้วยคำถามเดียวกัน: วันนี้หรือพรุ่งนี้ใครจะมา และเขาต้องการอะไร บทเรียนนี้สร้างเวิร์กโฟลว์ใน [n8n](https://n8n.io) ที่ถาม Hotelier Tools API ทุกเช้า เก็บผู้เข้าพักที่ยืนยันแล้วของพรุ่งนี้ และส่งรายชื่อทางอีเมลให้ทีม ใช้เวลาประมาณ 20 นาที ใช้เพียง endpoint รายการจอง และทำงานได้โดยไม่ต้องเปิดแดชบอร์ด

คุณต้องมี n8n instance (คลาวด์หรือโฮสต์เอง) API key ของ Hotelier Tools ที่มี `reservations.view` และโหนดอีเมลที่คุณใช้อยู่แล้ว สำหรับคีย์ ทำตาม[การยืนยันตัวตน API](/blog/hotel-api-authentication-api-keys)

## เวิร์กโฟลว์ทำอะไร

1. **Schedule Trigger** ทำงานเวลา 07:00 ทุกวัน
2. **HTTP Request** เรียก `GET /reservations` สำหรับพรุ่งนี้พร้อม `status=confirmed`
3. **Code** เก็บเฉพาะแถวที่เช็คอินพรุ่งนี้ และจัดรูปแบบรายการสั้น ๆ
4. **Send Email** ส่งรายการไปยังฟรอนต์เดสก์

## ขั้นตอนที่ 1: เก็บคีย์เป็น credential

1. ใน n8n เปิด **Credentials, Create credential** แล้วเลือก **Header Auth**
2. ชื่อ: `Hotelier Tools`
3. ชื่อ header: `Authorization`
4. ค่า header: `Bearer htk_YOUR_KEY`

การบันทึกคีย์เป็น credential ทำให้คีย์ไม่อยู่ในโหนด ไม่อยู่ในเวิร์กโฟลว์ที่ส่งออก และไม่อยู่ในบันทึกที่คนเห็นเมื่อแก้ไขโฟลว์

## ขั้นตอนที่ 2: ตารางเวลา

เพิ่ม **Schedule Trigger** ด้วยกฎ "ทุกวันเวลา 07:00" ตามเขตเวลาของโรงแรมคุณ ตั้งเขตเวลาของเวิร์กโฟลว์ในการตั้งค่าด้วย เพื่อให้ 07:00 หมายถึงเวลาท้องถิ่น

## ขั้นตอนที่ 3: โหนด HTTP Request

เพิ่มโหนด **HTTP Request** ต่อจาก trigger:

| การตั้งค่า | ค่า |
|---|---|
| Method | GET |
| URL | `https://dashboard.hotelier.tools/api/v1/reservations` |
| Authentication | Generic Credential Type แล้ว Header Auth แล้ว **Hotelier Tools** |
| Send Query Parameters | เปิด |
| `startDate` | `{{ $now.plus({ days: 1 }).toFormat('yyyy-MM-dd') }}` |
| `endDate` | `{{ $now.plus({ days: 2 }).toFormat('yyyy-MM-dd') }}` |
| `status` | `confirmed` |
| `limit` | `100` |

ใต้ **Settings** ของโหนดนี้ เปิด **Retry On Fail** ลองสามครั้ง รอ 60 วินาที เมื่อ Little Hotelier สะดุดชั่วครู่ อีเมลตอนเช้าจะไม่หยุดไปด้วย

รันโหนดหนึ่งครั้ง ผลลัพธ์มีฟิลด์ `success`, `count` และ `data` และการจองอยู่ใน `data` แต่ละการจองมี `guestName`, `status`, `checkIn`, `checkOut`, `roomType` และ `totalAmount` ตรวจผลลัพธ์ของคุณเอง เพราะสคีมาระบุว่ารูปแบบอาจแตกต่างกันได้

::screenshot{src="/images/blog/demo/en/daily-lists-arrivals.webp" alt="รายชื่อผู้เข้าพักรายวันใน Hotelier Tools พร้อมชื่อแขก ประเภทห้อง และป้ายสถานะของแขกที่ถึงกำหนดเช็คอินวันนี้" caption="ผู้เข้าพักชุดเดียวกับที่คุณจะส่งอีเมลจาก n8n แสดงในแดชบอร์ด เพื่อให้เทียบจำนวนของหนึ่งวันได้" path="/daily-lists"}
::

## ขั้นตอนที่ 4: กรองในโหนด Code

เพิ่มโหนด **Code** ในโหมด "Run Once for All Items" แล้ววางโค้ดนี้:

```js [Code node]
// Keep only reservations whose check-in is tomorrow, and build one text line per guest.
const tomorrow = $now.plus({ days: 1 }).toFormat('yyyy-MM-dd');
const rows = ($input.first().json.data ?? []).filter(r => r.checkIn === tomorrow);

const lines = rows
  .sort((a, b) => String(a.roomType ?? '').localeCompare(String(b.roomType ?? '')))
  .map(r => `- ${r.guestName ?? 'Guest'} | ${r.roomType ?? 'room type not set'} | ${r.status}`);

return [{
  json: {
    date: tomorrow,
    count: rows.length,
    subject: `Arrivals tomorrow (${tomorrow}): ${rows.length}`,
    body: rows.length
      ? `Confirmed arrivals for ${tomorrow}:\n\n${lines.join('\n')}`
      : `No confirmed arrivals for ${tomorrow}.`,
  },
}];
```

มีสองรายละเอียดที่สำคัญ ตัวกรองเทียบ `checkIn` เป็นสตริง `YYYY-MM-DD` ธรรมดา จึงไม่มีเรื่องเขตเวลามาเซอร์ไพรส์ และวันที่ไม่มีผู้เข้าพักก็ยังส่งอีเมล ซึ่งบอกทีมว่าเวิร์กโฟลว์ทำงานแล้ว

## ขั้นตอนที่ 5: ส่งอีเมล

เพิ่มโหนด **Send Email** (หรือ Gmail, Outlook หรือ Slack ตามที่ทีมอ่าน) แมปดังนี้:

- **To:** ที่อยู่ฟรอนต์เดสก์ของคุณ
- **Subject:** `{{ $json.subject }}`
- **Text:** `{{ $json.body }}`

ส่งทดสอบถึงตัวคุณเอง แล้วเปิดใช้งานเวิร์กโฟลว์

## ข้อผิดพลาดและสิ่งที่ควรดู

- **401 Unauthorized** credential ผิดหรือคีย์ถูกเพิกถอน สร้างคีย์ใหม่และอัปเดต credential ไม่ใช่โหนด
- **403 พร้อม `permission_denied`** คีย์ไม่มี `reservations.view` อ่าน `data.permission` ในเนื้อหาข้อผิดพลาด
- **429** เรียกมากเกินไปในหนึ่งนาที เวิร์กโฟลว์วันละครั้งไม่ควรถึงขั้นนี้ จึงตรวจว่าไม่มีสคริปต์อื่นใช้ IP เดียวกัน
- **ไม่มีแถวในวันที่คนเยอะ** ตรวจว่าสถานะการจองเป็น `confirmed` ไม่ใช่อย่างอื่น และยืนยันช่วงวันที่ในผลลัพธ์ด้วย

เพิ่มเวิร์กโฟลว์ **Error Trigger** ที่ส่งอีเมลถึงคุณเมื่อเวิร์กโฟลว์นี้ล้มเหลว รายการตอนเช้าที่ไม่มาถึงเป็นเรื่องที่มองข้ามง่าย

## ทำให้ดีขึ้นโดยไม่เพิ่มความเสี่ยง

- เพิ่มอีเมลที่สองสำหรับผู้ออกจากที่พักเช้าวันถัดไป ใช้รูปแบบเดียวกันกับ `checkOut`
- ส่งรายการไปที่ Slack แทนอีเมลด้วยผลลัพธ์โหนด Code เดียวกัน
- ให้เวิร์กโฟลว์เป็นแบบอ่านอย่างเดียว ข้อความถึงแขกหรือการเปลี่ยนการจองควรเป็นขั้นตอนแยกที่ตั้งใจทำ พร้อมการอนุมัติของคน

สำหรับวิธีเชื่อมต่อ n8n แบบอื่น อ่าน [n8n และ Little Hotelier: เชื่อมต่อ API และ MCP server](/blog/n8n-little-hotelier-api-mcp-connect) สำหรับรายละเอียดการเรียก ดู[การดึงรายการจองด้วยโค้ด](/blog/hotel-api-list-reservations-code)

## สรุป

- Schedule, HTTP Request, Code, Email: สี่โหนด
- คีย์อยู่ใน credential แบบ Header Auth ไม่ใช่ในโหนด
- กรองด้วย `checkIn` เป็นสตริงวันที่ และส่งอีเมลแม้รายการว่าง
- เปิดการลองใหม่และเวิร์กโฟลว์ข้อผิดพลาด แล้วคงไว้เป็นแบบอ่านอย่างเดียว
