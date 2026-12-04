# CalTracker v0.3.0 — Mobile & PWA

## ทดลองบนคอม
เปิดโฟลเดอร์นี้ใน VS Code และใช้ Live Preview หรือรัน `python -m http.server 8000` แล้วเปิด http://localhost:8000/ (ไม่ควรใช้ file:// สำหรับ PWA)

## เผยแพร่ฟรีด้วย GitHub Pages
1. สร้าง Public repository ชื่อ CalTracker ใน GitHub
2. อัปโหลดไฟล์ทั้งหมดในโฟลเดอร์นี้ไปไว้ระดับบนสุดของ repository (ไม่ใช่ ZIP หรือโฟลเดอร์ซ้อน)
3. Settings > Pages > Source: Deploy from a branch > main > /(root) > Save
4. เปิดลิงก์ HTTPS ที่ Pages แสดงหลังเผยแพร่สำเร็จ
5. iPhone/iPad: Safari > Share > Add to Home Screen > Open as Web App (ถ้ามี) > Add. Android: Chrome > ⋮ > Install app หรือ Add to Home screen
6. เปิดแอปออนไลน์ครั้งแรกและตรวจว่าขึ้นพร้อมใช้งานออฟไลน์ก่อนปิดเน็ต

## ข้อมูลส่วนตัว
ประวัติเก็บใน localStorage ไม่ได้ส่งไป GitHub ไม่มีระบบซิงก์อัตโนมัติ ให้สำรอง JSON จากเวอร์ชันเดิมแล้วนำเข้าในเว็บใหม่ (การนำเข้าแทนที่ข้อมูลปัจจุบัน) อย่าอัปโหลด JSON ประวัติอาหารขึ้น repository สาธารณะ

ข้อมูลโภชนาการและกิจกรรมเดิมไม่ได้เปลี่ยนแปลง; แคลอรี่เป็นค่าประมาณ ไม่ใช่ค่าที่วัดได้จริง
