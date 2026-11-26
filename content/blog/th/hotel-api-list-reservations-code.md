---
title: "วิธีดึงรายการจอง Little Hotelier ผ่าน API: ตัวอย่าง curl, Node.js และ Python"
seoTitle: "ดึงรายการจองผ่าน Hotelier Tools API (ตัวอย่างโค้ด)"
description: "ตัวอย่างโค้ดที่ใช้งานได้ ดึงรายการจองตามวันที่และสถานะ ดูการจองเดียว และแบ่งหน้าในช่วงคนแน่นด้วย Hotelier Tools API ทั้ง curl, Node.js และ Python"
date: 2026-11-26
category: api
tags: [api, การจอง, โค้ด, curl, node.js, python, little hotelier, rest]
keywords: [little hotelier reservations api, ดึงรายการจอง api, ตัวอย่าง api การจองโรงแรม, little hotelier api curl, little hotelier api node.js, ระบบจองโรงแรม python, hotelier tools reservations endpoint, ดึงการจองด้วย id api โรงแรม]
feature: api-mcp
demoPath: /developer/rest-api
cover: /images/blog/demo/en/rest-api-reference.webp
coverAlt: "หน้าเอกสารอ้างอิง REST API ใน Hotelier Tools แสดงกลุ่ม endpoint พร้อมกลุ่ม Reservations และเทมเพลตโค้ดสำหรับ cURL, JavaScript, Python และ PowerShell"
faq:
  - q: "endpoint สำหรับดึงรายการจองคืออะไร"
    a: "GET https://dashboard.hotelier.tools/api/v1/reservations พร้อมพารามิเตอร์ startDate, endDate และ status กับ limit ที่ไม่บังคับ ต้องมีสิทธิ์ reservations.view"
  - q: "ดึงรายการจองได้สูงสุดกี่รายการต่อการเรียก"
    a: "100 รายการต่อการเรียก ค่าเริ่มต้นคือ 50 หากต้องการมากกว่านั้น ให้ย่อช่วงวันที่แล้วเรียกอีกครั้ง แทนการขอหลายพันรายการพร้อมกัน"
  - q: "ดึงการจองเดียวอย่างไร"
    a: "เรียก GET /reservations/{id} ด้วย ID ตัวเลขหรือ UUID การจองของที่พักอื่นจะได้ 404 เหมือนกับการจองที่ไม่มีอยู่"
  - q: "ทำไมโค้ดของฉันแสดงโครงสร้างต่างจากตัวอย่าง"
    a: "Reservation schema ถูกอธิบายว่ารูปแบบอาจแตกต่างกันได้ ให้พิมพ์คำตอบทั้งหมดหนึ่งครั้ง ตรวจฟิลด์ที่ต้องการ แล้วอ่านฟิลด์เหล่านั้นด้วยชื่อ ไม่ใช่ด้วยตำแหน่ง"
  - q: "กรองการจองตามสถานะได้ไหม"
    a: "ได้ พารามิเตอร์ status รับค่า เช่น confirmed, cancelled, checked_in, checked_out และ no_show ตามที่ระบุใน Reservation schema"
---

การดึงรายการจองคือการเรียกแรกที่งานเชื่อมต่อส่วนใหญ่ทำ ไม่ว่าจะเป็นรายงานรายวัน ชีต แดชบอร์ด หรือระบบอัตโนมัติที่ตรวจว่าพรุ่งนี้ใครมาถึง คู่มือนี้แสดงการเรียก `GET /reservations` พร้อมช่วงวันที่และตัวกรองสถานะ การค้นหาการจองเดียว และวิธีง่าย ๆ ในการแบ่งหน้าในช่วงที่มีคนมาก ตัวอย่างมี curl, Node.js 22+ และ Python 3.11+

ก่อนเริ่ม ให้สร้างคีย์ตามที่อธิบายใน [การยืนยันตัวตน API](/blog/hotel-api-authentication-api-keys) คีย์ต้องมีสิทธิ์ `reservations.view`

## คำขอ

| พารามิเตอร์ | จำเป็น | หมายเหตุ |
|---|---|---|
| `startDate` | จำเป็นในทางปฏิบัติ | จุดเริ่มของช่วง `YYYY-MM-DD` |
| `endDate` | จำเป็นในทางปฏิบัติ | จุดสิ้นสุดของช่วง `YYYY-MM-DD` |
| `status` | ไม่จำเป็น | `confirmed`, `cancelled`, `checked_in`, `checked_out` หรือ `no_show` |
| `limit` | ไม่จำเป็น | 1 ถึง 100 ค่าเริ่มต้น 50 |

วันที่คือช่วงเช็คอินที่ API ใช้ในการค้นหา เลือกช่วงที่คุณอธิบายให้เพื่อนร่วมงานฟังได้ เช่น "ผู้มาถึงสัปดาห์หน้า" และให้สั้นไว้

คำตอบมีแฟล็ก `success`, `count` และแถวข้อมูลใน `data` ให้อ่านอาร์เรย์จาก `body.data` ไม่ใช่จากระดับบนสุด

## curl

```bash [Terminal]
curl -s "https://dashboard.hotelier.tools/api/v1/reservations?startDate=2027-01-01&endDate=2027-01-07&status=confirmed&limit=100" \
  -H "Authorization: Bearer $HT_API_KEY"
```

ส่งผลลัพธ์ผ่าน `jq` หากมี เพื่ออ่านระหว่างที่คุณหาโครงสร้าง:

```bash [Terminal]
curl -s "https://dashboard.hotelier.tools/api/v1/reservations?startDate=2027-01-01&endDate=2027-01-07&limit=5" \
  -H "Authorization: Bearer $HT_API_KEY" | jq .
```

## Node.js

เวอร์ชันนี้พิมพ์สรุปที่อ่านง่ายและล้มเหลวอย่างชัดเจนเมื่อเกิดข้อผิดพลาด เพื่อไม่ให้คีย์เสียดูเหมือน "ไม่มีการจอง"

```js [list-reservations.mjs]
const BASE = "https://dashboard.hotelier.tools/api/v1";

async function listReservations({ startDate, endDate, status, limit = 100 }) {
  const params = new URLSearchParams({ startDate, endDate, limit: String(limit) });
  if (status) params.set("status", status);

  const res = await fetch(`${BASE}/reservations?${params}`, {
    headers: { Authorization: `Bearer ${process.env.HT_API_KEY}` }
  });

  if (res.status === 429) {
    throw new Error(`Rate limited. Retry after ${res.headers.get("Retry-After")} s`);
  }
  const body = await res.json();
  if (!res.ok) {
    throw new Error(`${res.status} ${body.data?.code ?? ""} ${body.statusMessage ?? ""}`.trim());
  }
  return body;
}

const body = await listReservations({ startDate: "2027-01-01", endDate: "2027-01-07", status: "confirmed" });
// The first run: print the whole shape once, then pick the fields you need.
console.log(JSON.stringify(body, null, 2).slice(0, 2000));
```

## Python

```python [list_reservations.py]
import os, json, urllib.parse, urllib.request, urllib.error

BASE = "https://dashboard.hotelier.tools/api/v1"

def list_reservations(start_date, end_date, status=None, limit=100):
    params = {"startDate": start_date, "endDate": end_date, "limit": limit}
    if status:
        params["status"] = status
    url = f"{BASE}/reservations?{urllib.parse.urlencode(params)}"
    req = urllib.request.Request(url, headers={"Authorization": f"Bearer {os.environ['HT_API_KEY']}"})
    try:
        with urllib.request.urlopen(req, timeout=20) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        detail = json.loads(e.read() or b"{}")
        code = detail.get("data", {}).get("code", "")
        raise SystemExit(f"{e.code} {code} {detail.get('statusMessage', '')}")

if __name__ == "__main__":
    data = list_reservations("2027-01-01", "2027-01-07", status="confirmed")
    print(json.dumps(data, indent=2)[:2000])
```

## ดึงการจองเดียว

เมื่อมี ID จากรายการแล้ว ให้ดึงเรคคอร์ดฉบับเต็ม ID เป็น ID ตัวเลขหรือ UUID ก็ได้

```bash [Terminal]
curl -s "https://dashboard.hotelier.tools/api/v1/reservations/{id}" \
  -H "Authorization: Bearer $HT_API_KEY"
```

## แบ่งหน้าในช่วงที่มีคนมาก

คู่มือนี้ไม่มี cursor ให้ติดตาม รูปแบบที่ปลอดภัยจึงเป็นการแบ่งช่วงเวลาเป็นหน้าต่างย่อย และให้แต่ละการเรียกอยู่ใต้ขีดจำกัด 100 แถว เช่น หนึ่งการเรียกต่อหนึ่งสัปดาห์ของปี แทนที่จะเรียกครั้งเดียวสำหรับสิบสองเดือน:

```js [weekly-windows.mjs]
function weeklyWindows(startIso, weeks) {
  const out = [];
  let d = new Date(startIso + "T00:00:00Z");
  for (let i = 0; i < weeks; i++) {
    const end = new Date(d);
    end.setUTCDate(end.getUTCDate() + 7);
    out.push({
      startDate: d.toISOString().slice(0, 10),
      endDate: end.toISOString().slice(0, 10),
    });
    d = end;
  }
  return out;
}

// Use with listReservations() from above; wait between calls to stay under 100 per minute.
for (const w of weeklyWindows("2027-01-01", 4)) {
  const body = await listReservations({ ...w, limit: 100 });
  console.log(w.startDate, "done");
}
```

หากช่วงใดคืนมาครบ 100 แถวพอดี ให้แบ่งครึ่งแล้วเรียกอีกครั้ง วิธีนี้ทำให้คุณอยู่ต่ำกว่าขีดจำกัดที่อธิบายใน [ขีดจำกัดการเรียกและการลองใหม่](/blog/hotel-api-rate-limits-retries-errors) มาก

## ตรวจสอบข้อมูลที่ได้

- พิมพ์คำตอบฉบับเต็มหนึ่งครั้งก่อนเขียนโค้ดแยกวิเคราะห์ใด ๆ แถวอยู่ใน `body.data` Reservation schema ถูกบันทึกว่ารูปแบบอาจแตกต่างกันได้
- เทียบยอดรวมกับปฏิทิน Little Hotelier ของวันหนึ่งที่คุณรู้จักดี ความต่างมักมาจากช่วงวันที่ ไม่ใช่ API
- ถือว่า `cancelled` และ `no_show` เป็นสถานะของตัวเองในรายงาน อย่านับเป็นการจอง

## ไปต่อที่ไหน

- อ่านราคาและประเภทห้องของช่วงเดียวกัน: [ราคา ประเภทห้อง และห้องว่าง](/blog/hotel-api-prices-room-types-availability)
- ทำรายชื่อผู้มาถึงรายวันอัตโนมัติโดยไม่ต้องเขียนโค้ด: [เวิร์กโฟลว์ผู้มาถึงรายวันด้วย n8n](/blog/n8n-daily-arrivals-email-little-hotelier)

## สรุป

- `GET /reservations` พร้อม `startDate`, `endDate`, `status` ที่ไม่บังคับ และ `limit` สูงสุด 100
- พิมพ์โครงสร้างทั้งหมดหนึ่งครั้ง แล้วอ่านฟิลด์ด้วยชื่อ
- แบ่งช่วงเวลายาวเป็นหน้าต่างย่อย อย่าวนเรียกโดยไม่พัก
- ข้อผิดพลาดมาพร้อม `data.code` ให้อ่านค่านั้น ไม่ใช่ประโยค
