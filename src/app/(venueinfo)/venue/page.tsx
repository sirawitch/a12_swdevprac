import getVenues from "@/libs/getVenues"; // นำเข้าฟังก์ชันสำหรับ Fetch ข้อมูล
import VenueCatalog from "@/components/VenueCatalog"; // นำเข้า Component สำหรับแสดงรายการสถานที่
import React from "react";

// Server Component (ไม่ต้องเป็น async เพราะส่ง Promise ไปให้ VenueCatalog)
export default function VenuePage() {
  // เรียกฟังก์ชัน getVenues ซึ่งจะคืนค่าเป็น Promise
  // Next.js จะจัดการส่ง Promise นี้ไปยัง VenueCatalog (ที่เป็น async component) ให้
  const venues = getVenues();

  return (
    <main className="p-4 md:p-8">
      <br/>
      <VenueCatalog venuesJson={venues} />
    </main>
  );
}
