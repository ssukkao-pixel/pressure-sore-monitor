// ผู้ดูแลระบบแก้ไฟล์นี้: ใส่ Web app URL ของ Google Apps Script ของแต่ละแอป
// หมายเหตุ: URL นี้ทุกคนที่เปิดโค้ดหน้าเว็บเห็นได้ ซ่อนไม่ได้ จึงป้องกันด้วย "รหัสหน่วยงาน" ที่ฝั่ง Apps Script (ชีต Access)
// ใครมี URL แต่ไม่มีรหัสที่ถูกต้อง จะอ่าน/บันทึกข้อมูลไม่ได้
window.PI_CONFIG = {
  assessmentUrl: '',   // URL ของ Code.gs (แอปเฝ้าระวัง)
  prevalenceUrl: ''    // URL ของ Prevalence_Code.gs (แอปสำรวจความชุก)
};
