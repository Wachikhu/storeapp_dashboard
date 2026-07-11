# Stock Executive Dashboard

Next.js dashboard สำหรับผู้บริหารดูข้อมูลสต็อกสินค้า เชื่อมต่อ Neon PostgreSQL แบบสด (live query ทุกครั้งที่โหลดหน้า)

## Run

```bash
npm install
npm run dev
```

เปิด http://localhost:3000 (จะ redirect ไป `/overview` อัตโนมัติ)

`.env.local` มี `DATABASE_URL` ชี้ไปที่ฐานข้อมูล Neon อยู่แล้ว

## Pages

- `/overview` — ภาพรวม (KPI: มูลค่าสต็อกรวม, จำนวน SKU, สินค้าใกล้หมด, ปริมาณเคลื่อนไหว)
- `/stock-value` — มูลค่าสต็อกแยกตามคลัง/หมวดหมู่ + ตาราง Top 10
- `/low-stock` — สินค้าต่ำกว่าจุดสั่งซื้อ (reorder point)
- `/movements` — แนวโน้ม IN/OUT และสินค้าที่เคลื่อนไหวออกมากที่สุด

Filter bar (คลัง/หมวดหมู่/ซัพพลายเออร์/ช่วงเวลา) อยู่ใต้เมนู fixed top และกรองข้อมูลทุกกราฟ/สถิติแบบทันที (client-side, ไม่ต้องโหลดหน้าใหม่) ตัวกรองจะจำค่าไว้ตอนสลับแท็บ

## Notes

- Fonts: Anuphan (ไทย) + Inter (อังกฤษ/ตัวเลข) ผ่าน `next/font/google`
- ข้อมูลทั้งหมดดึงจาก DB ครั้งเดียวตอนโหลดหน้า (`app/layout.tsx`) แล้วกรอง/คำนวณฝั่ง client — เหมาะกับขนาดข้อมูลปัจจุบัน หากข้อมูลโตมากในอนาคตควรย้าย aggregation ไปทำที่ SQL/API แทน

ทดสอบ update โปแกรมดูเท่านั้น