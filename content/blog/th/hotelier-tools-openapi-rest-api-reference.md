---
title: "REST API ของ Hotelier Tools: OpenAPI spec กลุ่ม endpoint ทั้งหมด และวิธีเรียกใช้"
seoTitle: "REST API และ OpenAPI Spec ของ Hotelier Tools (คู่มือ 2026)"
description: "Hotelier Tools API spec: 205 path, 244 operation ใน 27 กลุ่ม การยืนยันตัวตนด้วยคีย์ htk_ รหัสข้อผิดพลาด rate limit และตัวอย่าง curl"
date: 2026-11-25
category: api
tags: [api, rest, openapi, swagger, little hotelier, developers, reference]
keywords: [hotelier tools api, hotelier tools openapi, hotelier tools openapi json, little hotelier rest api reference, endpoint ของ little hotelier api, little hotelier openapi, openapi spec api โรงแรม, การยืนยันตัวตน little hotelier api, rate limit little hotelier api]
feature: api-mcp
demoPath: /developer/rest-api
cover: /images/blog/demo/en/rest-api-reference.webp
coverAlt: "หน้าเอกสารอ้างอิง REST API ใน Hotelier Tools แสดงกลุ่ม endpoint พร้อม method และ path ของแต่ละกลุ่ม และมีส่วนตัวสำรวจแบบโต้ตอบอยู่ด้านล่าง"
faq:
  - q: "OpenAPI spec ของ Hotelier Tools อยู่ที่ไหน?"
    a: "อยู่ที่ https://dashboard.hotelier.tools/api/v1/openapi.json เป็น OpenAPI 3.0.3 ชื่อ Hotelier Tools API เวอร์ชัน 1.0.0 และโหลดเข้า Swagger UI, Postman, Insomnia หรือเครื่องมือสร้างโค้ดใดก็ได้"
  - q: "ยืนยันตัวตนกับ Hotelier Tools API อย่างไร?"
    a: "ส่ง Authorization: Bearer htk_YOUR_KEY สร้างคีย์ได้ที่ Developer, API & MCP, API Keys คีย์ทำงานกับที่พักหนึ่งแห่ง ในนามของผู้สร้างคีย์ และใช้บทบาทปัจจุบันของคนนั้น มีเพียง /health, /openapi.json และ GET /methods ที่เปิดสาธารณะ"
  - q: "รหัสสถานะแต่ละตัวหมายถึงอะไร?"
    a: "401 หมายถึงไม่มีคีย์หรือคีย์ไม่ถูกต้อง 403 หมายถึงบทบาทของคุณไม่อนุญาตให้ทำสิ่งนั้น (data.code คือ permission_denied) 402 หมายถึงแพ็กเกจไม่รวมฟีเจอร์นั้น 409 account_mismatch หมายถึงคีย์เป็นของที่พักอื่น 429 คือ rate limit ให้อ่าน data.code แทนข้อความ"
  - q: "rate limit คือเท่าไร?"
    a: "100 คำขอต่อนาทีต่อที่อยู่ IP ทุกการตอบกลับมี X-RateLimit-Limit, X-RateLimit-Remaining และ X-RateLimit-Reset ส่วน 429 จะมี Retry-After ด้วย"
  - q: "สร้างการจองผ่าน API ได้ไหม?"
    a: "ได้ ด้วย POST /reservations ซึ่งต้องมีสิทธิ์ reservations.edit หากได้รับ 502 พร้อม create_uncertain แปลว่าการจองอาจถูกสร้างไปแล้ว ให้ตรวจสอบก่อนส่งคำขอซ้ำ"
  - q: "API เสถียรหรือยัง?"
    a: "ยังเป็น beta spec และรายการ methods อาจเปลี่ยน จึงควรกำหนดการเชื่อมต่อของคุณให้ตรงกับวันที่หนึ่งและตรวจ spec ก่อนปล่อยแต่ละรุ่น ยังไม่มีคีย์ sandbox สาธารณะและยังไม่มี SDK อย่างเป็นทางการ"
---

REST API ของ Hotelier Tools ให้ที่พัก Little Hotelier ของคุณมีอินเทอร์เฟซแบบ JSON ผ่าน HTTPS คำอธิบาย OpenAPI สาธารณะอยู่ที่ **https://dashboard.hotelier.tools/api/v1/openapi.json** ซึ่งรวม **205 path และ 244 operation** ใน **27 กลุ่ม** พร้อมชนิดข้อมูลที่ตั้งชื่อไว้ 84 ชนิด หน้านี้อธิบายว่า spec จัดระเบียบอย่างไร ยืนยันตัวตนอย่างไร ข้อผิดพลาดหมายถึงอะไร และเรียกครั้งแรกอย่างไร

หากต้องการฉบับสั้น ให้อ่าน[Little Hotelier มี API ไหม?](/blog/little-hotelier-api)ก่อน ส่วนฝั่ง AI ดู[MCP server คืออะไร](/blog/what-is-mcp-server-hotels)และ[คู่มือตั้งค่า MCP](/blog/little-hotelier-mcp-claude-code-cursor-vscode)

::callout{type="note" title="API อิสระ ไม่ใช่ API ทางการของ SiteMinder"}
Hotelier Tools ไม่ได้มีส่วนเกี่ยวข้องกับ SiteMinder หรือ Little Hotelier และไม่ได้รับการรับรองจากทั้งสองบริษัท API ใช้ล็อกอิน Little Hotelier ของที่พักคุณเอง สถานะคือ beta และ spec ระบุว่า `/api/v1` เป็นของฟีเจอร์ API & MCP ในแพ็กเกจ Pro ควรตรวจสอบราคาก่อนสร้างระบบบนพื้นฐานนี้
::

## หา spec ได้ที่ไหน

- **OpenAPI JSON:** `https://dashboard.hotelier.tools/api/v1/openapi.json` เวอร์ชัน 3.0.3 ชื่อ "Hotelier Tools API" เวอร์ชัน 1.0.0 อีเมลซัพพอร์ตคือ support@hotelier.tools
- **เซิร์ฟเวอร์:** spec ระบุ `https://dashboard.hotelier.tools/api/v1` เป็น production และ `/api/v1` เป็นเซิร์ฟเวอร์แบบ relative สำหรับโฮสต์ปัจจุบัน
- **ตัวสำรวจแบบโต้ตอบ:** หน้า REST API ใน Developer คือ **REST API & Swagger** (`/developer/rest-api`) พร้อมแม่แบบโค้ด

นำเข้า JSON นี้ใน Swagger UI, Postman, Insomnia หรือเครื่องมือสร้างโค้ดที่คุณชอบ spec ยังเป็นรายการพารามิเตอร์ที่ถูกต้องที่สุดด้วย เพราะบทความนี้ไม่ได้ระบุทุกฟิลด์ซ้ำ

::demo-cta{path="/developer/rest-api"}
::

::screenshot{src="/images/blog/demo/en/rest-api-demo-live.jpg" alt="หน้า REST API และ Swagger ของเดโม Hotelier Tools มีคำเตือนว่าเป็นอินสแตนซ์เดโม ช่องอนุญาตด่วนสำหรับ Bearer token URL หลัก https://demo.hotelier.tools/api/v1 และเทมเพลตโค้ด cURL, JavaScript, Python และ PowerShell" caption="หน้า REST API ในเดโม: วางคีย์ในช่องอนุญาตด่วนเพื่อลองใช้ explorer หรือคัดลอกเทมเพลตโค้ด" path="/developer/rest-api" width="1568" height="744"}
::

## การยืนยันตัวตน

ทุก endpoint ยกเว้น `GET /health`, `GET /openapi.json` และ `GET /methods` ต้องมี Bearer token รับได้สองแบบ

- **API key** ขึ้นต้นด้วย `htk_` ส่งเป็น `Authorization: Bearer htk_xxxxxxxx` สร้างได้ที่ **Developer > API & MCP > API Keys** มีได้สูงสุด 10 คีย์
- **Supabase JWT** จากเซสชันในเบราว์เซอร์ ซึ่งแดชบอร์ด Hotelier Tools ใช้เอง

คีย์ผูกกับที่พักหนึ่งแห่งและทำงานในนามของผู้สร้างคีย์ ด้วยบทบาท **ปัจจุบัน** ของคนนั้น ผลที่ตามมาในทางปฏิบัติมีสามข้อ

1. คีย์ของพนักงานแผนกต้อนรับ (front desk) ทำได้เท่าที่แผนกต้อนรับทำได้ ไม่เกินนั้น
2. หากมีคนถูกนำออกจากทีม คีย์ของคนนั้นจะหยุดทำงานตั้งแต่คำขอถัดไป
3. คุณไม่ต้องส่งเฮดเดอร์ระบุที่พัก คีย์จากที่พักอื่นจะได้ `409 account_mismatch`

แต่ละ operation ระบุสิ่งที่ต้องมี ทั้งในคำอธิบาย ("Access") และในส่วนขยาย `x-permission` ตัวอย่างเช่น `reservations.view`, `reservations.edit`, `invoicing.issue`, `pricing.view` และ `invoice_links.manage` spec ลิงก์ไปยังเอกสารสิทธิ์ในโปรเจกต์ เพื่อให้ดูได้ว่าบทบาทใดมีสิทธิ์อะไร

เก็บคีย์ไว้ในตัวแปรสภาพแวดล้อม (environment variable) ไม่ใช่ในไฟล์ที่คุณคอมมิต

::screenshot{src="/images/blog/demo/en/api-keys-demo-live.jpg" alt="หน้า API keys ของเดโม Hotelier Tools มีคู่มือ 4 ขั้นตอน ฟอร์มสร้างคีย์ใหม่พร้อมช่องชื่อและปุ่ม และรายการคีย์ที่ใช้งานอยู่" caption="ตั้งชื่อแต่ละคีย์ตามเครื่องมือที่ใช้ คีย์จะแสดงเพียงครั้งเดียวตอนสร้าง และเพิกถอนได้ทุกเมื่อ" path="/developer/api-keys" width="1568" height="744"}
::

```bash [Terminal]
export HT_API_KEY="htk_YOUR_KEY"
curl -s https://dashboard.hotelier.tools/api/v1/reservations?startDate=2027-01-01&endDate=2027-01-07&limit=20 \
  -H "Authorization: Bearer $HT_API_KEY"
```

## ข้อผิดพลาด

ข้อผิดพลาดทุกแบบมีรูปร่างเดียวกัน

```json [error body]
{
  "statusCode": 403,
  "statusMessage": "Forbidden",
  "data": { "code": "permission_denied", "permission": "invoicing.issue" }
}
```

ให้อ่าน `data.code` ไม่ใช่ประโยค เพราะประโยคอาจเปลี่ยนได้ รหัสสถานะที่มีความหมาย

| สถานะ | ความหมาย |
|---|---|
| 400 | คำขอไม่ถูกต้องหรือขาดพารามิเตอร์ |
| 401 | ไม่มีข้อมูลยืนยันตัวตนหรือไม่ถูกต้อง สถานะนี้เท่านั้นที่หมายถึงเรื่องนี้ |
| 402 | แพ็กเกจไม่รวมสิ่งนี้ (`plan_blocked`) หรือที่นั่งเต็มแล้ว (`seat_limit`) ใช้เฉพาะที่เซิร์ฟเวอร์บังคับตามแพ็กเกจ |
| 403 | บทบาทของคุณไม่มีสิทธิ์ (`permission_denied` พร้อม `data.permission`) หรือการกระทำนั้นเป็นของเจ้าของเท่านั้น |
| 404 | ไม่พบ ข้อมูลจากที่พักอื่นก็ได้คำตอบเดียวกัน |
| 409 | สถานะปัจจุบันไม่อนุญาต เช่น `already_member` หรือ `link_closed` หรือ `account_mismatch` สำหรับคีย์จากที่พักอื่น |
| 422 | พารามิเตอร์ของคำค้นไม่ถูกต้อง |
| 423 | การลงชื่อเข้าใช้ Little Hotelier ของที่พักนี้ถูกพักไว้หลังล็อกอินล้มเหลว (`lh_frozen`) ยังไม่ได้พยายามทำอะไร |
| 429 | ติด rate limit ให้ทำตาม `Retry-After` |
| 500 | ข้อผิดพลาดฝั่งเซิร์ฟเวอร์ที่ไม่คาดคิด |
| 502 | Little Hotelier ไม่ตอบกลับ (`lh_unavailable`) หรืออีเมลส่งไม่สำเร็จ (`email_failed` ไม่มีอะไรเปลี่ยนแปลง) สำหรับ `POST /reservations` `create_uncertain` หมายถึงการจองอาจมีอยู่แล้ว ให้ตรวจดูก่อนส่งซ้ำ |
| 503 | เซิร์ฟเวอร์ทำสิ่งนี้ไม่ได้ในตอนนี้ เช่น บริการอีเมลล่ม (`invite_email_failed`) |

spec กำหนดสิ่งเหล่านี้เป็นการตอบกลับที่ใช้ร่วมกัน ได้แก่ BadRequest, Unauthorized, PaymentRequired, Forbidden, NotFound, Conflict, ValidationError, Locked, RateLimited, InternalError, BadGateway และ ServiceUnavailable

## Rate limit

ขีดจำกัดคือ **100 คำขอต่อนาทีต่อที่อยู่ IP** ทุกการตอบกลับมี

- `X-RateLimit-Limit`: เพดานของคุณ
- `X-RateLimit-Remaining`: จำนวนครั้งที่เหลือในช่วงเวลานั้น
- `X-RateLimit-Reset`: เวลาที่ช่วงเวลารีเซ็ต

เมื่อชนขีดจำกัด คุณจะได้ `429` พร้อม `Retry-After` ให้รวมการอ่านเป็นชุด เช่น `GET /reservations` หนึ่งครั้งต่อหนึ่งช่วงวันที่ ไม่ใช่หนึ่งครั้งต่อหนึ่งการจอง

## กลุ่ม endpoint

ตารางแสดงแต่ละกลุ่มใน spec จำนวน operation และสิ่งที่ครอบคลุม ตัวเลขคือจำนวน operation ไม่ใช่ path

| กลุ่ม | Ops | ครอบคลุมอะไร |
|---|---|---|
| Reservations | 24 | แสดงรายการ สร้าง อ่าน และเปลี่ยนการจอง ใบแจ้งหนี้ และงานประจำวันของแผนกต้อนรับ |
| Methods | 26 | method ของ Little Hotelier ที่ค้นพบอัตโนมัติ เรียกใช้ตามชื่อ |
| Received invoices | 19 | ใบแจ้งหนี้จากซัพพลายเออร์: อัปโหลด อ่านด้วย AI สถานะ ส่งออกให้นักบัญชี |
| Guest invoice links | 23 | ลิงก์ที่ให้แขกกรอกรายละเอียดใบแจ้งหนี้ และการตรวจสอบสิ่งที่แขกส่งมา |
| Team | 12 | สมาชิก คำเชิญ บทบาทที่กำหนดเอง และบันทึกการตรวจสอบของทีม |
| Property | 13 | รายละเอียดที่พัก ชื่อ โปรไฟล์สำหรับแขก และคำแปลด้วย AI ที่เผยแพร่ไปยัง Little Hotelier |
| INE survey | 13 | ทะเบียนสถานประกอบการ รายงานอัตราการเข้าพักที่บันทึกไว้ การตรวจสอบ และการยื่นต่อ INE |
| Invoice on leave | 8 | การออกใบแจ้งหนี้อัตโนมัติ: การลงทะเบียน งานประจำวัน และสรุปของงาน |
| Payment reminders | 8 | กฎการเตือน ตัวอย่าง การส่ง และบันทึก |
| Promo codes | 11 | โค้ดโปรโมชันของเว็บไซต์ ตัวอย่าง การเขียนพร้อมบันทึก การพักและเริ่มใหม่ |
| Invoice issuers | 11 | ผู้ออกใบแจ้งหนี้ โลโก้ และการออกใบแจ้งหนี้สำหรับการเข้าพักในนามบริษัทอื่น |
| Guest register | 10 | แขกที่จะมาถึง สถานะทะเบียนตำรวจ และลิงก์เช็คอิน |
| Emails you receive | 5 | อีเมลของทีม การตรวจทานด้วย AI และการสมัครรับ |
| Guest messaging | 6 | กล่องข้อความแขก การสนทนาของการจอง และการตอบกลับ |
| Availability queue | 6 | การรอวันที่ที่เต็ม: คิว รันทันที และการตั้งค่า |
| Automated checks | 5 | ปัญหาที่การตรวจสอบพบ แก้ไข ตรวจซ้ำ และลบ |
| Do-not-rebook list | 5 | รายชื่อแขกที่เฝ้าระวังและการตรวจเทียบกับการจอง |
| Hotel mailbox | 6 | ที่อยู่ใบแจ้งหนี้ที่รับอีเมลจากซัพพลายเออร์ |
| Payments | 7 | ลิงก์ชำระเงิน การตั้งค่าการชำระเงินล่วงหน้าของ OTA |
| Expedia payments | 5 | การเข้าพักแบบ Expedia Collect และคำขอชำระเงิน |
| Price recommendations | 4 | ราคาที่แนะนำ คำนวณใหม่ นำไปใช้ และบันทึกราคา |
| Competitor prices | 4 | ราคาคู่แข่ง ความเท่าเทียมของช่องทาง และคำขอดึงข้อมูล |
| Pricing | 3 | กฎราคาและราคาพร้อมสต็อก |
| Extra beds | 4 | การตั้งค่าเตียงเสริมและแขกที่มาถึงซึ่งต้องการเตียงหรือเปล |
| Scheduled tasks | 3 | งานเบื้องหลัง: ตรวจสอบ ตั้งเวลา พัก และรันทันที |
| Guests | 1 | ค้นหาแขกด้วยชื่อ เบอร์โทร อีเมล หรือรหัสอ้างอิงการจอง |
| Account | 1 | คีย์ทำงานในนามใครและที่ไหน |
| System | 1 | การตรวจสุขภาพ (เปิดสาธารณะ) |

### การเรียกที่ควรเริ่มก่อน

- `GET /reservations?startDate=&endDate=&status=&limit=`: ช่วงเช็คอิน สูงสุด 100 รายการต่อครั้ง (ค่าเริ่มต้น 50) ต้องมี `reservations.view`
- `GET /reservations/{id}`: การจองหนึ่งรายการด้วย ID ตัวเลขหรือ UUID
- `GET /reservations/{id}/invoices` และ `POST /reservations/{id}/invoices`: อ่านสรุปใบแจ้งหนี้ หรือสร้างใบใหม่ การสร้างต้องมี `invoicing.issue` และ body รับแฟลก `force` และ `send` โดย `send` จะส่งอีเมลถึงแขก จึงควรใช้อย่างระมัดระวัง
- `GET /reservations/{id}/invoices/{invoiceId}/download`: PDF ของใบแจ้งหนี้หนึ่งใบ
- `GET /prices?startDate=&endDate=`: ราคาและสต็อกของช่วงวันที่ (ต้องระบุทั้งสองค่า)
- `GET /guests?query=`: ค้นหาจากชื่อ เบอร์โทร อีเมล และรหัสอ้างอิงการจอง พร้อมการแบ่งหน้า
- `GET /room-types?startDate=`: ประเภทห้องและสต็อกตั้งแต่วันเริ่มต้น
- `GET /methods` และ `POST /methods/{methodName}`: ค้นหาและรัน method ของ Little Hotelier โดย `GET /methods` เปิดสาธารณะ ไคลเอนต์ AI จึงแสดงรายการได้โดยไม่ต้องมีคีย์

schema `Reservation` ถูกอธิบายว่า "shape may vary" (รูปแบบอาจเปลี่ยน) และมี `id`, `guestName`, `status` (`confirmed`, `cancelled`, `checked_in`, `checked_out` หรือ `no_show`), `checkIn`, `checkOut`, `roomType` และ `totalAmount` ให้ตรวจการตอบกลับจริงสำหรับทุกฟิลด์ที่คุณต้องการ

## การเขียนข้อมูลและสิ่งที่ต้องระวัง

การเรียกแบบอ่านไม่เปลี่ยนอะไร การเรียกแบบเขียนเปลี่ยนข้อมูลจริงใน Little Hotelier

- การสร้างใบแจ้งหนี้ทำซ้ำได้ `POST /reservations/{id}/invoices` แต่ละครั้งสร้างใบใหม่ได้อีก ให้อ่านสรุปก่อน
- อีเมลถึงแขกและทีมเป็นของจริง operation `send`, `email` และ `submit-ine` ส่งข้อความหรือยื่นเอกสารจริง
- การเขียนราคา เช่น `POST /price-recommendations/apply` เปลี่ยนราคาที่แขกจ่าย
- ลิงก์ชำระเงินและการเตือนส่งถึงแขกได้

ใช้ endpoint `preview` เมื่อมี (การเตือนชำระเงิน โค้ดโปรโมชัน ข้อเสนอลิงก์ใบแจ้งหนี้) และเก็บแฟลก `force` ไว้ใช้เฉพาะกรณีที่มีคนอ่านคำเตือนแล้ว

## ตรวจสอบเร็วๆ ด้วยโค้ด

```js [Node 22+]
const res = await fetch("https://dashboard.hotelier.tools/api/v1/reservations?startDate=2027-01-01&endDate=2027-01-07&limit=20", {
  headers: { Authorization: `Bearer ${process.env.HT_API_KEY}` }
});
if (res.status === 429) console.log("Wait", res.headers.get("Retry-After"), "seconds");
const body = await res.json();
if (!res.ok) console.error(body.data?.code, body.statusMessage);
```

## สรุป

- spec อยู่ที่ `https://dashboard.hotelier.tools/api/v1/openapi.json`: OpenAPI 3.0.3, 205 path, 244 operation, 27 กลุ่ม
- ยืนยันตัวตนด้วย `Authorization: Bearer htk_...` คีย์ทำงานในนามผู้สร้าง ด้วยบทบาทปัจจุบันของคนนั้น
- อ่าน `data.code` เมื่อเกิดข้อผิดพลาด 401 คือการยืนยันตัวตน 403 คือสิทธิ์ 402 คือแพ็กเกจ
- ขีดจำกัดคือ 100 คำขอต่อนาทีต่อ IP โดยมี `Retry-After` เมื่อได้ 429
- การเขียนเปลี่ยนข้อมูลจริง จึงควรใช้ขั้นตอน preview และการยืนยัน
- API ยังเป็น beta ให้กำหนดโค้ดของคุณให้ตรงกับวันที่หนึ่งและตรวจ spec ซ้ำก่อนปล่อยแต่ละรุ่น
