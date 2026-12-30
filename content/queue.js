/* content/queue.js — queue table data. Edit this file, commit, push: the website updates itself.

   status : "wait" ยังไม่เริ่ม | "wip" กำลังทำ | "done" เสร็จแล้ว | "no" ยกเลิก
   payment: "full" เต็มจำนวน  | "dep" มัดจำ   | "none" ยังไม่ชำระ
   date   : expected finish date, YYYY-MM-DD
   updated: set to today's date when you change something (shown above the table), or null */
window.MIPPLE_QUEUE = {
  "updated": "2026-12-30T10:05:07.763Z",
  "rows": [
    {"id":"MP251107-02","name":"ยังไม่บรีฟ","type":"เซตแมลงแมว","status":"wait","date":"2026-11-23","payment":"dep"},
    {"id":"TOT261208-01","name":"Boa","type":"เซตแมลงแกะ","status":"done","date":"2026-12-10","payment":"full"},
    {"id":"TOT261211-01","name":"Red Riding Hood","type":"ชุดแกะ","status":"done","date":"2026-12-11","payment":"full"},
    {"id":"TOT261211-02","name":"The Flash","type":"หน้ากากกวิ้น","status":"done","date":"2026-12-12","payment":"full"},
    {"id":"TOT261211-03","name":"Barbie","type":"เซตแมลงคาว","status":"done","date":"2026-12-14","payment":"full"},
    {"id":"TOT261214-01","name":"Zero two","type":"เซตแมลงต่าย","status":"done","date":"2026-12-16","payment":"full"},
    {"id":"TOT261221-01","name":"Albedo","type":"เซตแมลงคาว","status":"done","date":"2026-12-23","payment":"full"},
    {"id":"TOT261221-02","name":"Chibiusa","type":"เซตแมลงคาว","status":"done","date":"2026-12-27","payment":"full"},
    {"id":"TOT261227-01","name":"Sister Iris","type":"หน้าแกะ","status":"done","date":"2026-12-28","payment":"full"},
    {"id":"TOT261228-01","name":"Elsa","type":"ชุดหมวกแมลงคาว","status":"wip","date":"2026-12-30","payment":"full"},
    {"id":"TOT261228-02","name":"หน้ากว้ิน x3","type":"หน้ากว้ิน x3","status":"wait","date":"2026-12-31","payment":"dep"}
  ]
};
