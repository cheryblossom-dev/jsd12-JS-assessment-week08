const prompt = require("prompt-sync")();

const name = prompt("คุณชื่ออะไรครับ? ");
console.log(`สวัสดีครับคุณ ${name}! ยินดีด้วย คุณติดตั้งสำเร็จแล้ว`);

const hat = "♛";
const hole = "❌ ";
const fieldway = "☁️";
const cat = "⭐";

///สร้างสนามจ้าคุณต้องรอดนะ เพราะตอนนี้มีแค่ ไอคอนแต่ยังไม่มีกระดานให้เดินนะจ๊ะ
///แล้วจะสร้างสนามยังไง
//1.มองสนามให้เป็นพิกัด เหมือนตำแหน่งเมาส์บนหน้าจอคอมพิวเตอร์
// แถว (row)คือแนวตั้ง ขึ้น/ลง
// คอลัมน์ (col) ซ้าย/ขวา
// งั้นถ้ามุมซ้านบนสุดของสนามต้องเป็น [0][0]
//งั้นถ้าเราจะเลื่อนตัวละครไปทางขวา ก็ต้อง col= col+1
//งั้นถ้าเราจะเลื่อนตัวละครลงมา ก็ต้อง row= row+1
//2.เปรียบเทียบ class กับ เครื่องจักรสร้างเกมส์ ต้องสร้างแบบฟอร์มมาก่อนเพื่อให้นำข้อมูลที่ผู้เล่นเอามาใส่ได้
// นี่คือแบบฟอร์มเกมส์ที่ต้องสร้างรอให้ผู้เล่นมากรอก
// class Field คือชื่อแบบฟอร์ม
// แล้วต้องสร้าง construtor เพื่อเอาไว้รับค่าจากผู้ใช้ที่กรอกข้อมูลเข้ามาเหมือน ปากกาที่จะเขียนให้เราในแบบฟอร์ม
class Field {
  constructor(inputMap) {
    this.myGameMap = inputMap;
    this.currow = 0;
    this.curcol = 0;
    // บอกเครื่องว่า "ทันทีที่สร้างเสร็จ ให้เอาแมววางที่จุดเริ่มทันที"
    this.myGameMap[this.currow][this.curcol] = cat;
  }
  ///สร้างฟังชั่นเพื่อรับคำสั่งจากผู้เล่น
  //1.ลบตัวเก่า เอาแมวออกจากจุดเดิมที่[0,0]
  //2.ขยับพิกัดให้ this.curcol+1เพื่อเดินไปขวา
  //3.วางตัวใหม่ เอาแมวไปวาง [0,1]
  ///สร้างจอยสติ๊ก ปุ่มขวา จัดการบวกเลขและแปะแมว
  // 1. ปุ่มเดินซ้าย (แนวราบเปลี่ยน: คอลัมน์ลดลง)
  moveLeft() {
    if (this.curcol > 0) {
      this.curcol = this.curcol - 1;
      this.myGameMap[this.currow][this.curcol] = cat;
    }
  }
  // 2. ปุ่มเดินขวา (แนวราบเปลี่ยน: คอลัมน์เพิ่ม)
  moveRight() {
    if (this.curcol < this.myGameMap[0].length - 1) {
      // เช็คไม่ให้เกินขอบขวา
      ///1.ขยับพิกัดในหัวคอมพิวเตอร์ก่อน
      this.curcol = this.curcol + 1;
      ///2.เอาแมวไปแปะตรงตำแหน่งใหม่
      //ไปหยิบแผนที่ที่อยู่ในเครื่องจักรนี้มาใช้
      this.myGameMap[this.currow][this.curcol] = cat;
    }
  }
  // 3. ปุ่มเดินขึ้น (แนวตั้งเปลี่ยน: แถวลดลง)
  moveUp() {
    if (this.currow > 0) {
      this.currow = this.currow - 1;
      this.myGameMap[this.currow][this.curcol] = cat;
    }
  }
  // 4. ปุ่มเดินลง (แนวตั้งเปลี่ยน: แถวบวกขึ้น)

  moveDown() {
    if (this.currow < this.myGameMap.length - 1) {
      // เช็คไม่ให้เกินขอบล่าง
      this.currow = this.currow + 1;
      this.myGameMap[this.currow][this.curcol] = cat;
    }
  }
  print() {
    // ล้างหน้าจอเก่าออกก่อนเพื่อให้ดูเหมือนเฟรมเกมขยับ
    console.clear();
    // วนลูปวาดแผนที่ออกมา
    this.myGameMap.forEach((row) => {
      console.log(row.join(" "));
    });
  }
}

////ได้เครื่องเล่นเกมส์ละ มีที่เก็บเดินซ้ายขวา บนล่าง ต่อมาก็มีแผนที่ละว่าให้อยู่ตรงไหน  ต่อไปก็สร้างแผนที่
// --- 1. เตรียมแผนที่ (ตลับเกม) ---
const myMap = [
  [fieldway, fieldway, fieldway],
  [fieldway, fieldway, fieldway],
  [fieldway, hole, hat],
];
// --- 2. สร้างตู้เกม ---
const myGame = new Field(myMap);
// --- 3. เริ่มเล่นเกม (จอยสติ๊กอยู่ตรงนี้) ---

// --- ส่วนการรันเกม ---
while (true) {
  // สเต็ป 1: วาดหน้าจอ (Show)
  myGame.print();

  // สเต็ป 2: รับคำสั่ง (Input)
  const input = prompt("เดินไปไหน? (u, d, l, r): ").toLowerCase();

  // สเต็ป 3: สั่งปุ่มทำงาน (Action)
  // ใน while loop ด้านล่างสุดของไฟล์
  if (input === "r") {
    myGame.moveRight();
  } else if (input === "d") {
    myGame.moveDown();
  } else if (input === "u") {
    myGame.moveUp();
  } else if (input === "l") {
    myGame.moveLeft();
  }

  // สเต็ป 4: พอมันจบเงื่อนไข มันจะวนกลับไปที่ myGame.print() ข้างบนสุดเพื่อโชว์ภาพใหม่ทันที!
}
