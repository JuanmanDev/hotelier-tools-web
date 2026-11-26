---
title: "เชื่อมต่อ n8n กับ Little Hotelier: REST API, MCP server และการตั้งค่าที่ปลอดภัย (พร้อมตัวอย่าง)"
seoTitle: "เชื่อมต่อ n8n กับ Little Hotelier: API และ MCP (2026)"
description: "เชื่อมต่อ n8n กับ Little Hotelier ผ่าน Hotelier Tools REST API หรือ MCP server: credential การเรียกทดสอบครั้งแรก การลองใหม่ การแบ่งหน้า และการตั้งค่าที่ปลอดภัย"
date: 2026-11-26
category: api
tags: [n8n, mcp, api, ระบบอัตโนมัติ, little hotelier, การเชื่อมต่อ, นักพัฒนา, no-code]
keywords: [n8n little hotelier api, เชื่อมต่อ n8n กับ pms โรงแรม, n8n mcp server โรงแรม, n8n little hotelier integration, little hotelier n8n, เชื่อมต่อ n8n hotel api, n8n mcp client tool, ตั้งค่า hotelier tools n8n]
feature: automations
demoPath: /developer/mcp-setup
cover: /images/blog/demo/en/mcp-setup.webp
coverAlt: "หน้าตั้งค่า MCP ใน Hotelier Tools พร้อมที่อยู่เซิร์ฟเวอร์ ตัวแทนของคีย์ Bearer และแท็บการตั้งค่าไคลเอนต์สำหรับเชื่อมต่อไคลเอนต์ AI"
faq:
  - q: "n8n เชื่อมต่อกับ Little Hotelier โดยตรงได้ไหม"
    a: "Little Hotelier ไม่มี API สาธารณะสำหรับเจ้าของที่พัก n8n เชื่อมต่อผ่าน Hotelier Tools REST API หรือ MCP server โดยใช้ API key ของ Hotelier Tools ซึ่งทำงานบนที่พัก Little Hotelier ของคุณด้วยสิทธิ์ของคุณ"
  - q: "การเชื่อมต่อแบบ REST ต่างจากแบบ MCP ใน n8n อย่างไร"
    a: "การเชื่อมต่อแบบ REST ใช้โหนด HTTP Request และ endpoint ตายตัวที่คุณเลือก เวิร์กโฟลว์จึงคาดเดาได้ ส่วนแบบ MCP ให้ AI agent ใน n8n เลือกเครื่องมือเอง ใช้ REST สำหรับงานตามเวลา และ MCP สำหรับโฟลว์แบบเอเจนต์ที่คุณตรวจอย่างรอบคอบ"
  - q: "ใส่ API key ที่ไหนใน n8n"
    a: "ใน credential แบบ Header Auth โดยใช้ชื่อ Authorization และค่า Bearer htk_... ใช้ credential นั้นซ้ำในทุกโหนด HTTP Request เพื่อเปลี่ยนคีย์ได้ที่เดียว"
  - q: "เอเจนต์ n8n เปลี่ยนแปลงข้อมูลใน Little Hotelier ได้ไหม"
    a: "ได้ หากคีย์มีสิทธิ์เขียนและเอเจนต์เรียกเครื่องมือเขียน เครื่องมือเขียนทำงานทันทีที่ถูกเรียก โดยไม่มีการ์ดอนุมัติ จึงควรให้เอเจนต์ใช้เครื่องมืออ่านเท่านั้น เว้นแต่มีคนตรวจทุกขั้นตอน"
  - q: "ทดสอบการเชื่อมต่อก่อนอย่างไร"
    a: "เรียก GET /account/context ด้วยโหนด HTTP Request จะคืนว่าคีย์ทำงานในนามใคร และบัญชีอยู่ในสถานะปกติหรือไม่ และไม่ต้องใช้ข้อมูลอื่นเลย"
---

n8n คือเครื่องมือที่ทีมโรงแรมหลายแห่งเลือกใช้เมื่ออยากได้ระบบอัตโนมัติโดยไม่ต้องมีนักพัฒนาเฝ้าอยู่: ตารางเวลา โหนดไม่กี่ตัว และอีเมลหรือสเปรดชีตตอนท้าย คู่มือนี้แสดงวิธีเชื่อมต่อ n8n กับ Little Hotelier ผ่าน Hotelier Tools ไม่ว่าจะใช้ REST API สำหรับงานตามเวลาที่คาดเดาได้ หรือ MCP server สำหรับโฟลว์แบบเอเจนต์ ครอบคลุม credential การเรียกทดสอบครั้งแรก การลองใหม่ และความผิดพลาดที่ทำให้ล้มเหลวอย่างเงียบ ๆ

อ่าน[การยืนยันตัวตน API](/blog/hotel-api-authentication-api-keys)ก่อนเพื่อสร้างคีย์ Little Hotelier เองไม่มี API ให้เจ้าของที่พัก เส้นทางนี้จึงเป็นทางที่ควรใช้ ดูภูมิหลังที่ [Little Hotelier มี API ไหม](/blog/little-hotelier-api)

## เลือก REST หรือ MCP

| | REST พร้อม HTTP Request | MCP พร้อมโหนดไคลเอนต์ MCP |
|---|---|---|
| เหมาะกับ | ตารางเวลา รายงาน ซิงก์ไปยังชีตหรือฐานข้อมูล | เอเจนต์ที่ตอบคำถามหรือเลือกขั้นตอน |
| ใครตัดสินการเรียก | คุณ ในเวิร์กโฟลว์ | เอเจนต์ จากเครื่องมือที่เซิร์ฟเวอร์เสนอ |
| ความคาดเดาได้ | สูง: endpoint เดิม ฟิลด์เดิม | ต่ำกว่า: เอเจนต์อาจเลือกเครื่องมือต่างกัน |
| ความเสี่ยงการเขียน | คุณควบคุมทุกการเขียน | การเขียนทำงานทันทีที่เอเจนต์เรียก |
| เริ่มที่ | [ดึงรายการจอง](/blog/hotel-api-list-reservations-code) | [รายการเครื่องมือ](/blog/hotelier-tools-mcp-tools-list) |

เริ่มด้วย REST เพิ่ม MCP เมื่อคุณรู้ว่าอยากให้เอเจนต์ตอบคำถามอะไร

## ตัวเลือกที่ 1: REST ด้วยโหนด HTTP Request

### สร้าง credential

ใน n8n สร้าง credential แบบ **Header Auth** ชื่อ `Hotelier Tools`:

- ชื่อ header: `Authorization`
- ค่า header: `Bearer htk_YOUR_KEY`

ทุกโหนด HTTP Request ใช้ credential นี้ หากคีย์เปลี่ยน คุณอัปเดตที่เดียว

### ทดสอบด้วย endpoint บัญชี

เพิ่มโหนด **HTTP Request** ด้วย:

- Method: `GET`
- URL: `https://dashboard.hotelier.tools/api/v1/account/context`
- Authentication: Generic Credential Type, Header Auth, `Hotelier Tools`

รันดู คำตอบที่ปกติจะบอกว่าคีย์ทำงานในนามใคร หากได้ 401 ค่า header ผิด หากได้ 403 คีย์ไม่มีสิทธิ์สำหรับขั้นตอนถัดไป

### เรียก endpoint รายการจอง

ใช้ `GET /reservations` พร้อม `startDate` และ `endDate` ในพารามิเตอร์ query ดังที่แสดงใน[เวิร์กโฟลว์ผู้เข้าพักด้วย n8n](/blog/n8n-daily-arrivals-email-little-hotelier) ให้ช่วงสั้นไว้ endpoint คืนได้สูงสุด 100 แถวต่อการเรียก และแถวอยู่ใน `data`

### ให้โหนดทนต่อการสะดุด

ที่โหนด HTTP Request เปิด **Settings** แล้วตั้งค่า:

- **Retry On Fail:** เปิด ลองสามครั้ง ห่างกัน 60 วินาที
- **Continue On Fail:** เฉพาะเมื่อโหนดถัดไปตรวจข้อผิดพลาด มิฉะนั้นปิดไว้

ลองใหม่การอ่านได้อิสระ อย่าเพิ่มการลองใหม่ให้โหนดที่สร้างการจองหรือส่งข้อความ เพราะการลองใหม่อาจทำให้การกระทำซ้ำ [คู่มือขีดจำกัดการเรียกและการลองใหม่](/blog/hotel-api-rate-limits-retries-errors)อธิบายกรณี `create_uncertain`

### แบ่งช่วงเวลายาวในโหนด Loop

เมื่อต้องดึงทั้งเดือน ใช้โหนด **Split In Batches** หรือ **Loop Over Items** กับรายการหน้าต่างรายสัปดาห์ และโหนด **Wait** สั้น ๆ ระหว่างการเรียก API อนุญาต 100 คำขอต่อนาทีต่อ IP การเรียกหนึ่งครั้งต่อหน้าต่างจึงอยู่ในขีดจำกัดสบาย ๆ

นี่คือโหนด Code ที่สร้างหน้าต่าง ซึ่งวางไว้ก่อน loop ได้:

```js [Code node: weekly windows]
// Produces one item per 7-day window starting from a date, for a month or more.
const start = new Date($json.startDate + 'T00:00:00Z');
const weeks = Number($json.weeks ?? 4);
const items = [];
for (let i = 0; i < weeks; i++) {
  const s = new Date(start); s.setUTCDate(s.getUTCDate() + i * 7);
  const e = new Date(s);     e.setUTCDate(e.getUTCDate() + 7);
  items.push({ json: {
    startDate: s.toISOString().slice(0, 10),
    endDate: e.toISOString().slice(0, 10),
  }});
}
return items;
```

แมป `startDate` และ `endDate` จากแต่ละรายการเข้ากับพารามิเตอร์ query ของโหนด HTTP Request

## ตัวเลือกที่ 2: MCP ใน n8n

n8n รุ่นใหม่มีโหนดไคลเอนต์ MCP ป้ายชื่อที่แน่นอนเปลี่ยนไประหว่างรุ่น จึงควรดูเอกสารของรุ่นที่คุณใช้สำหรับโหนด MCP Client Tool การตั้งค่าที่ต้องใช้เหมือนกันทุกที่:

- **Endpoint:** `https://dashboard.hotelier.tools/api/mcp`
- **Transport:** HTTP streamable (หน้าตั้งค่า MCP แสดงค่าปัจจุบัน)
- **Authentication:** header ชื่อ `Authorization` พร้อม `Bearer htk_YOUR_KEY`

เชื่อมต่อกับโหนด AI Agent และให้คำสั่งที่ชัดเจนแก่เอเจนต์ เช่น "ตอบคำถามเกี่ยวกับผู้เข้าพักและห้อง ใช้เครื่องมืออ่านเท่านั้น ห้ามเปลี่ยนการจองเด็ดขาด"

::callout{type="warning" title="เครื่องมือเขียนทำงานโดยไม่มีการ์ดอนุมัติ"}
ภายในแดชบอร์ด Hotelier Tools การเปลี่ยนแปลงจะรอให้คนอนุมัติ แต่ผ่าน MCP เครื่องมือเขียนจะทำงานทันทีที่เอเจนต์เรียก ให้เอเจนต์ใช้คีย์ที่มีสิทธิ์อ่านเท่านั้น เว้นแต่มีคนตรวจทุกขั้นตอนก่อนที่เอเจนต์จะลงมือ
::

## เช็กลิสต์ด้านความปลอดภัย

- เก็บคีย์ใน credential ไม่ใช่ในพารามิเตอร์ของโหนดหรือในโน้ต
- สร้างคีย์หนึ่งชุดสำหรับ n8n และตั้งชื่อ `n8n-production` เพื่อเพิกถอนแยกได้
- ให้คีย์นั้นมีเฉพาะสิทธิ์ที่เวิร์กโฟลว์ต้องใช้
- ใช้คีย์แยกสำหรับการทดสอบ พร้อมที่พักทดสอบหากมี
- ส่งออกเวิร์กโฟลว์โดยไม่รวม credential และตรวจไฟล์ส่งออกทุกครั้งก่อนแชร์

## การแก้ปัญหา

- **โหนดทำงานในตัวแก้ไขแต่ไม่ทำงานตามเวลา** ตรวจเขตเวลาของเวิร์กโฟลว์ และว่าเวิร์กโฟลว์เปิดใช้งานอยู่
- **ผลลัพธ์ว่าง** พิมพ์คำตอบทั้งหมดหนึ่งครั้ง แล้วตรวจช่วงวันที่และตัวกรอง `status`
- **ข้อผิดพลาดที่อธิบายไม่ได้** อ่าน `data.code` ในเนื้อหาคำตอบ เชื่อถือได้มากกว่าข้อความ

## สรุป

- ใช้ credential แบบ Header Auth พร้อม `Authorization: Bearer htk_...`
- ทดสอบด้วย `GET /account/context` ก่อนอย่างอื่น
- ใช้ REST สำหรับงานตามเวลา และลองใหม่เฉพาะการอ่าน
- ใช้ MCP สำหรับเอเจนต์ พร้อมสิทธิ์อ่านเท่านั้น เว้นแต่คนอนุมัติทุกการเขียน

ต่อไป: [เวิร์กโฟลว์ผู้เข้าพักรายวัน](/blog/n8n-daily-arrivals-email-little-hotelier) หรือ[รายการเครื่องมือ MCP ทั้งหมด](/blog/hotelier-tools-mcp-tools-list)
