---
title: "การยืนยันตัวตน API ของ Hotelier Tools: สร้าง เก็บ และหมุนเวียน API key (พร้อม curl, Node และ Python)"
seoTitle: "การยืนยันตัวตนและ API key ของ Hotelier Tools API (2026)"
description: "วิธีสร้าง API key htk_ ส่งเป็น Bearer token เก็บอย่างปลอดภัย หมุนเวียนคีย์ และรับมือข้อผิดพลาด 401 และ 403 พร้อมตัวอย่าง curl, Node.js และ Python"
date: 2026-11-26
category: api
tags: [api, การยืนยันตัวตน, api key, bearer token, little hotelier, ความปลอดภัย, นักพัฒนา]
keywords: [hotelier tools api key, little hotelier api key, การยืนยันตัวตน hotel api, bearer token hotel api, htk api key, little hotelier api authentication, ความปลอดภัย api โรงแรม, หมุนเวียน api key]
feature: api-mcp
demoPath: /developer/api-keys
cover: /images/blog/demo/en/api-keys.webp
coverAlt: "หน้า API keys ใน Hotelier Tools พร้อมฟอร์ม Generate a new key ช่องชื่อ ปุ่ม Generate key และคีย์ที่ใช้งานอยู่หนึ่งรายการพร้อมปุ่ม Revoke"
faq:
  - q: "จะขอ API key ของ Hotelier Tools ได้อย่างไร"
    a: "เข้าสู่ระบบ เชื่อมต่อ Little Hotelier ในหน้า Credentials หากยังไม่ได้ทำ แล้วเปิด Developer, API & MCP, API Keys ตั้งชื่อ กด Generate key และคัดลอกคีย์ทันที คีย์ขึ้นต้นด้วย htk_ และแสดงเพียงครั้งเดียว"
  - q: "มี API key ได้กี่รายการ"
    a: "สูงสุด 10 รายการต่อบัญชี ให้แต่ละเครื่องมือมีคีย์ของตัวเอง เช่น n8n-prod หรือ claude-code-laptop เพื่อเพิกถอนรายการหนึ่งได้โดยไม่กระทบรายการอื่น"
  - q: "การตอบกลับ 401 หมายถึงอะไร"
    a: "คีย์หายไป พิมพ์ผิด ถูกเพิกถอน หรือใช้ไม่ได้ด้วยเหตุอื่น 401 หมายถึงเรื่องนี้เท่านั้น ส่วน 403 หมายถึงคีย์ใช้ได้ แต่บทบาทของคุณไม่มีสิทธิ์ที่การเรียกนั้นต้องการ"
  - q: "API key เข้าถึงสองที่พักได้ไหม"
    a: "ไม่ได้ คีย์ผูกกับที่พักเดียว การส่งคีย์จากที่พักอื่นจะได้ 409 account_mismatch และคุณไม่ต้องส่ง property header"
  - q: "หมุนเวียนคีย์โดยไม่มีช่วงหยุดทำงานได้อย่างไร"
    a: "สร้างคีย์ใหม่ก่อน สลับสคริปต์หรือเวิร์กโฟลว์ไปใช้คีย์ใหม่ เรียกใช้สำเร็จหนึ่งครั้ง แล้วจึงเพิกถอนคีย์เก่าในหน้า API Keys หากเพิกถอนก่อน งานทุกอย่างที่ยังใช้คีย์นั้นจะหยุดทำงาน"
---

ทุกการเรียก REST API ของ Hotelier Tools และทุกการเชื่อมต่อ MCP ที่ใช้คีย์ เริ่มจากสิ่งเดียวกัน: Bearer token ที่ขึ้นต้นด้วย `htk_` คู่มือนี้อธิบายวิธีสร้าง ที่เก็บ วิธีหมุนเวียน และความหมายของข้อผิดพลาดด้านการยืนยันตัวตน ตัวอย่างใช้ curl, Node.js และ Python เลือกคัดลอกแบบที่ตรงกับเทคโนโลยีของคุณได้เลย

ดูรายการ endpoint ทั้งหมดได้ที่ [เอกสารอ้างอิง REST API](/blog/hotelier-tools-openapi-rest-api-reference) และสำหรับการเรียกอ่านจริงครั้งแรก ดู [การดึงรายการจองด้วยโค้ด](/blog/hotel-api-list-reservations-code)

## คีย์ทำอะไรได้และทำอะไรไม่ได้

คีย์ผูกกับสามสิ่ง:

1. **ที่พักเดียว** คุณไม่ต้องส่ง property ID คีย์จากที่พักอื่นจะได้ `409 account_mismatch`
2. **บุคคลเดียว** คีย์ทำงานในนามผู้ใช้ที่สร้างมัน ด้วยบทบาท**ปัจจุบัน**ของผู้ใช้นั้น หากภายหลังลดบทบาทลง คีย์ก็สูญเสียสิทธิ์เหล่านั้นด้วย
3. **เฉพาะสิทธิ์ของบุคคลนั้น** คีย์ของพนักงานฟรอนต์เดสก์ออกใบแจ้งหนี้ไม่ได้ หากฟรอนต์เดสก์ไม่มีสิทธิ์ สเปกระบุสิทธิ์ที่แต่ละการดำเนินการต้องใช้ เช่น `reservations.view`, `reservations.edit` หรือ `invoicing.issue`

มีผลในทางปฏิบัติสองข้อ หากสมาชิกทีมออกจากงาน คีย์ของเขาจะหยุดใช้ได้ตั้งแต่คำขอถัดไป และคีย์ไม่มีวันมีอำนาจมากกว่าล็อกอินที่อยู่เบื้องหลัง

## ขั้นตอนที่ 1: สร้างคีย์

1. เปิด **Developer, API & MCP, API Keys** (`/developer/api-keys`)
2. ตั้งชื่อตามที่ที่จะใช้ เช่น `n8n-production` หรือ `cursor-laptop`
3. กด **Generate key** แล้วคัดลอกค่าทันที คีย์แสดงเพียงครั้งเดียว

::screenshot{src="/images/blog/demo/en/api-keys.webp" alt="หน้า API keys ใน Hotelier Tools: ฟอร์ม Generate a new key พร้อมช่องชื่อ ปุ่ม Generate key และคีย์ที่ใช้งานอยู่หนึ่งรายการพร้อมปุ่ม Revoke" caption="หนึ่งคีย์ต่อหนึ่งเครื่องมือ: เมื่อเลิกใช้เครื่องมือ คุณเพิกถอนเฉพาะคีย์ของมัน" path="/developer/api-keys"}
::

## ขั้นตอนที่ 2: เก็บคีย์ให้พ้นจากโค้ด

อย่าวางคีย์ลงในไฟล์ที่จะถูกนำเข้า Git เก็บเป็นตัวแปรสภาพแวดล้อมแล้วอ่านตอนรันไทม์

```bash [macOS / Linux]
echo 'export HT_API_KEY="htk_YOUR_KEY"' >> ~/.zshrc   # or ~/.bashrc, then open a new terminal
```

```powershell [Windows PowerShell]
setx HT_API_KEY "htk_YOUR_KEY"   # then open a new terminal
```

สำหรับไฟล์ `.env` ที่ใช้ในโปรเจกต์ Node หรือ Python ให้เพิ่มไฟล์นั้นใน `.gitignore` ก่อนสร้าง:

```bash [.env]
HT_API_KEY=htk_YOUR_KEY
```

## ขั้นตอนที่ 3: ส่งเป็น Bearer token

header เหมือนกันในทุกภาษา: `Authorization: Bearer htk_...` ต่อไปนี้เป็นการเรียกอ่านอย่างเดียวไปยัง health check สาธารณะก่อน ซึ่งไม่ต้องใช้คีย์ แล้วจึงเรียกแบบยืนยันตัวตนไปยัง `GET /account/context` ซึ่งบอกว่าคีย์ทำงานในนามใคร

```bash [curl]
# Public: no key needed
curl -s https://dashboard.hotelier.tools/api/v1/health

# Authenticated: who does this key act as?
curl -s https://dashboard.hotelier.tools/api/v1/account/context \
  -H "Authorization: Bearer $HT_API_KEY"
```

```js [Node.js 22+]
const res = await fetch("https://dashboard.hotelier.tools/api/v1/account/context", {
  headers: { Authorization: `Bearer ${process.env.HT_API_KEY}` }
});
const body = await res.json();
if (!res.ok) {
  console.error(res.status, body.data?.code ?? "", body.statusMessage);
  process.exit(1);
}
console.log(JSON.stringify(body, null, 2));
```

```python [Python 3.11+]
import os, json, urllib.request, urllib.error

req = urllib.request.Request(
    "https://dashboard.hotelier.tools/api/v1/account/context",
    headers={"Authorization": f"Bearer {os.environ['HT_API_KEY']}"},
)
try:
    with urllib.request.urlopen(req, timeout=15) as r:
        print(json.dumps(json.load(r), indent=2))
except urllib.error.HTTPError as e:
    print(e.code, e.read().decode())
```

มีเพียง `GET /health`, `GET /openapi.json` และ `GET /methods` ที่เป็นสาธารณะ ที่เหลือทั้งหมดต้องใส่ header

## การอ่านข้อผิดพลาดด้านการยืนยันตัวตน

| สถานะ | ความหมาย | สิ่งที่ควรทำ |
|---|---|---|
| 401 | คีย์หาย พิมพ์ผิด ถูกเพิกถอน หรือใช้ไม่ได้ | ตรวจว่าตัวแปรถูกตั้งไว้ในสภาพแวดล้อมที่รันโค้ด แล้วเทียบตัวอักษรแรก ๆ สร้างคีย์ใหม่หากจำเป็น |
| 403 | คีย์ใช้ได้ แต่บทบาทของคุณไม่มีสิทธิ์ (`permission_denied` พร้อม `data.permission`) | ขอให้เจ้าของเปลี่ยนบทบาทของคุณ หรือใช้คีย์ของคนที่มีสิทธิ์นั้น |
| 409 | `account_mismatch`: คีย์เป็นของที่พักอื่น | ใช้คีย์ที่สร้างบนที่พักที่คุณกำลังเรียก |
| 423 | การเข้าสู่ระบบ Little Hotelier ถูกหยุดชั่วคราวหลังล็อกอินล้มเหลว (`lh_frozen`) | ยังไม่มีการดำเนินการใด แก้ล็อกอิน Little Hotelier ในหน้า Credentials ก่อนลองใหม่ |

ให้อ่าน `data.code` เสมอ แทนที่จะอ่านประโยค เพราะประโยคอาจเปลี่ยนไประหว่างรุ่น

## หมุนเวียนคีย์อย่างปลอดภัย

หมุนเวียนคีย์เมื่อมีคนออกจากงาน เมื่อคีย์อาจรั่วไหล หรือปีละครั้งเป็นกิจวัตร ลำดับที่ปลอดภัยคือ:

1. สร้างคีย์ใหม่พร้อมชื่อที่ชัดเจน เช่น `n8n-production-2027`
2. อัปเดตตัวแปรสภาพแวดล้อม ข้อมูลรับรองของเวิร์กโฟลว์ หรือไฟล์ `.mcp.json` ให้ใช้คีย์ใหม่
3. เรียกใช้แบบไม่เป็นอันตรายหนึ่งครั้ง เช่นคำขอ `/account/context` ข้างต้น แล้วตรวจว่าได้ 200
4. เพิกถอนคีย์เก่าในหน้า API Keys

หากเพิกถอนก่อน สคริปต์ทุกตัวที่ยังใช้ค่าเก่าจะพัง และคุณจะรู้จากการรันที่ล้มเหลว

## หากคีย์รั่วไหล

1. เพิกถอนที่ `/developer/api-keys` ทันที การเพิกถอนมีผลตั้งแต่คำขอถัดไป
2. ตรวจบันทึกการตรวจสอบของทีมว่ามีการเรียกที่คุณไม่คาดคิดหรือไม่
3. สร้างคีย์ทดแทนและอัปเดตทุกที่ที่ใช้คีย์เก่า

อย่ารอยืนยันว่ารั่วจริงก่อนเพิกถอน คีย์ที่เพิกถอนทำให้คุณเสียเวลาตั้งค่าไม่กี่นาที แต่คีย์ที่ยังใช้ได้ในที่เก็บสาธารณะ ใครก็ใช้ได้

::callout{type="warning" title="อย่าให้คีย์แก่แอป AI สาธารณะหรือแอปที่ใช้ร่วมกัน"}
คีย์ทำให้ผู้ถือทำงานบนที่พักของคุณด้วยสิทธิ์ของคุณได้ ใช้หนึ่งคีย์ต่อหนึ่งเครื่องมือที่คุณเชื่อถือ และปิดสิทธิ์เขียนสำหรับเครื่องมือที่ต้องการแค่อ่าน
::

## สรุป

- หนึ่งคีย์ `htk_` ต่อหนึ่งเครื่องมือ ผูกกับที่พักเดียวและบุคคลที่สร้างมัน
- เก็บไว้ในตัวแปรสภาพแวดล้อมหรือที่เก็บความลับ ไม่ใช่ใน Git
- ส่งเป็น `Authorization: Bearer`; 401 หมายถึงตัวคีย์ผิด 403 หมายถึงบทบาทผิด
- หมุนเวียนโดยสร้างก่อน สลับที่สอง และเพิกถอนทีหลังสุด

ต่อไป: [ดึงรายการจองด้วยโค้ด](/blog/hotel-api-list-reservations-code) หรืออ่าน [คู่มือขีดจำกัดการเรียกและการลองใหม่](/blog/hotel-api-rate-limits-retries-errors)
