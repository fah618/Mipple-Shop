/* content/queue.js — queue table data. Edit this file, commit, push: the website updates itself.

   status : "wait" ยังไม่เริ่ม | "wip" กำลังทำ | "done" เสร็จแล้ว | "no" ยกเลิก
   payment: "full" เต็มจำนวน  | "dep" มัดจำ   | "none" ยังไม่ชำระ
   date   : expected finish date, YYYY-MM-DD
   updated: set to today's date when you change something (shown above the table), or null */
window.MIPPLE_QUEUE = {
  "updated": "2026-12-11T06:11:20.039Z",
  "rows": [
    {"id":"TOT261208-01","name":"Boa","type":"เซตแมลงแกะ","status":"done","date":"2026-12-10","payment":"full"},
    {"id":"TOT261211-01","name":"Red Riding Hood","type":"ชุดแกะ","status":"wip","date":"2026-12-11","payment":"full"},
    {"id":"TOT261211-02","name":"The Flash","type":"หน้ากากกวิ้น","status":"wait","date":"2026-12-12","payment":"full"}
  ]
};
