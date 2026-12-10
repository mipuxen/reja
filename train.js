/*
=================== MIT TASK - D ============================
Topshiriq sharti:
Shunday function tuzing, u 2ta string parametr ega bolsin,
hamda agar har ikkala string bir hil harflardan iborat bolsa true aks holda false qaytarsin.
MASALAN: checkContent("mitgroup", "gmtiprou") return qiladi true;
*/

// masalani yechimi:
function checkContent(str1, str2) {
  if (str1.length !== str2.length) {
    return false;
  }

  const tartiblangan1 = str1.split("").sort().join("");
  const tartiblangan2 = str2.split("").sort().join("");

  return tartiblangan1 === tartiblangan2;
}

// split("") stringni harflarga ajratadi, sort() alifbo boyicha tartiblaydi, join("") yana string qiladi
// "mitgroup" ham "gmtiprou" ham tartiblangandan keyin "gimoprtu" boladi, shuning uchun true chiqadi
console.log(checkContent("mitgroup", "gmtiprou")); // true
console.log(checkContent("hello", "olleh")); // true
console.log(checkContent("salom", "salam")); // false. chunki harflari har hil
console.log(checkContent("BRUCEWAYNE", "BRUCE")); // false. chunki uzunligi har hil bolsa darhol false qaytadigan shart berildi
console.log(checkContent("Rafael", "RaFaeL")); // false. chunki JavaScript katta va kichik harfni har hil harf deb hisoblaydi ("F" va "f" bir hil emas)

/*
=================== MIT TASK - C ============================
Topshiriq sharti:
Shunday class tuzing tuzing nomi Shop, va uni constructoriga 3 hil mahsulot pass bolsin,
hamda classning 3ta methodi bolsin, biri qoldiq, biri sotish va biri qabul.
Har bir method ishga tushgan vaqt ham log qilinsin.
MASALAN: const shop = new Shop(4, 5, 2);
shop.qoldiq() return hozir 20:40da 4ta non, 5ta lagmon va 2ta cola mavjud!
shop.sotish('non', 3) & shop.qabul('cola', 4) & shop.qoldiq()
return hozir 20:50da 1ta non, 5ta lagmon va 6ta cola mavjud!


masalani yechimi:
const moment = require("moment");

class Shop {
  constructor(non, lagmon, cola) {
    this.non = non;
    this.lagmon = lagmon;
    this.cola = cola;
  }

  qoldiq() {
    const vaqt = moment().format("HH:mm");
    return `hozir ${vaqt}da ${this.non}ta non, ${this.lagmon}ta lagmon va ${this.cola}ta cola mavjud!`;
  }

  sotish(nomi, soni) {
    const vaqt = moment().format("HH:mm");
    if (this[nomi] === undefined) {
      console.log(`hozir ${vaqt}da ${nomi} degan mahsulot yo'q!`);
    } else {
      this[nomi] -= soni;
      console.log(`hozir ${vaqt}da ${soni}ta ${nomi} sotildi`);
    }
  }

  qabul(nomi, soni) {
    const vaqt = moment().format("HH:mm");
    if (this[nomi] === undefined) {
      console.log(`hozir ${vaqt}da ${nomi} degan mahsulot yo'q!`);
    } else {
      this[nomi] += soni;
      console.log(`hozir ${vaqt}da ${soni}ta ${nomi} qabul qilindi`);
    }
  }
}

hammasida vaqt ishlaydio va hozir degan sozdan keyin vaqt aytib ishlaydi
const shop = new Shop(4, 5, 2);
console.log(shop.qoldiq()); // 4ta non, 5ta lagmon va 2ta cola mavjud!
shop.sotish("non", 3); // 3ta non sotildi
shop.qabul("cola", 4); // 4ta cola qabul qilindi
shop.sotish("banan", 3); // banan degan mahsulot yo'q! deb chiqdi.  chunki nomi undefined bolsa yoq deb chiqadigan shart berildi
console.log(shop.qoldiq()); // 1ta non, 5ta lagmon va 6ta cola mavjud!
*/

/*
=================== MIT TASK - B ============================
Topshiriq sharti: 
Shunday function tuzing, u 1ta string parametrga ega bo`lsin, hamda o`sha stringda qatnashgan raqamlarni sonini bizga return qilsin.
MASALAN countDigits("ad2a54y79wet0sfgb9") 7ni return qiladi.

masalani yechimi:
function countDigits(str) {
  let count = 0; //
  for (let i = 0; i < str.length; i++) {
    if (str[i] >= "0" && str[i] <= "9") {
      count++;
    }
  }
  return count;
}

console.log(countDigits("ad2a54y79wet0sfgb9")); // 7 ta son bor
console.log(countDigits("abc")); // 0  raqam bitta ham yo'q
console.log(countDigits("12345")); // 5 ta son bor hammasi raqam
console.log(countDigits("a1b2c3")); // 3 ta son bor
console.log(countDigits("")); // 0  bo'sh string ham nol bo`lib chiqdi
console.log(countDigits("2026-yil 7-dekabr")); //  (2,0,2,6,7) bugungi sanada 5ta son bor

==================== MIT TASK - A ====================*/

/*

###. MEETINGDA BAJARILDI:

Shunday 2 parametrli function tuzing, hamda birinchi parametrdagi letterni ikkinchi parametrdagi sozdan qatnashga sonini return qilishi kerak boladi.
MASALAN countLetter("e", "engineer") 3ni return qiladi.

masalani yechimi:
agarda npm run train deganimda train.js ishga tushmasa yengilgina “FAIL” bo’lasiz!


DEFINE
let count = 0;
function countLetter(letter, word) {
  for (let a = 0; a < word.length; a++) {
    if (word[a] === letter) {
      count++;
    }
  }
  return count;
  ternary uslubda if else
  return count === 0 ? "bu harf yo‘q edi" : count; //meetingda Rafael ideyasi
}
let count = 0; // JACK shuyerga yozsa ham ishlaydi deb aytdi

CALL
console.log(countLetter("e", "engineer"));
console.log(countLetter("a", "Rafael meetingda yechishga yordam berdi"));
console.log(countLetter("a", "engineer")); // bu harf yoq edi deb chiqadi.
console.log(countLetter("v", "john va jack javob topishdi"));
*/
/* 21-dars. NodeJS event loop va Callback functionlarni o`rganamiz.
      #Darsimiz Rejai

      1. #NODEJS - Single Thread hamda Multi Process dasturlash.
      2. #Asynchronous dasturlash:Callback functionlar.
      3. #Callback amallarni NodeJS backend serverda ahamiyati.


      node js => single thread with event loop(offloading) => thread pol 1,2,3,4 pools
      apache, PHP => new thread

    NODEJS PROCESS (Instance of a program in execution on a computer)
    engine name(LIBUV)

    SINGLE THREAD (SEQUENCE of INSTRTUCTIONS)

    Initialize program => Execute "top-level" code => Require modules => Register event callbacks => START EVENT LOOP (OFFLAODING => THREAD POOL 1,2,3,4 pools 

Additiona l$ threads(or more)

Offload work from the event loop

Handle heavy ("expensive") tasks:

    File System APIs
    Cryptography 
    Compresion
    DNS lookups
*/

// console.log("Jack Ma maslahatlari");
// const list = [
//   "Yaxshi talaba bo‘ling", // 0~20
//   "To‘g‘ri boshliq tanlang va ko‘proq xato qiling", // 20~30
//   "o‘zingiz ustida ishlashni boshlang", // 30~40
//   "siz kuchli bolgan narsalarni qiling", //40~50
//   "yoshlarga investitsiya qiling", // 50~60
//   "endi dam oling, foydasi yo‘q endi", // 60
// ];

//Callback function
// function maslahatBering(a, callback) {
//   if (typeof a !== "number") callback("Please, Insert a number!", null);
//   else if (a <= 20) callback(null, list[0]);
//   else if (a > 20 && a <= 30) callback(null, list[1]);
//   else if (a > 20 && a <= 40) callback(null, list[2]);
//   else if (a > 20 && a <= 50) callback(null, list[3]);
//   else if (a > 20 && a <= 60) callback(null, list[4]);
//   else {
//     setTimeout(function () {
//       callback(null, list[5]);
//     }, 5000);
//   }
// }

// console.log("Passed here 0");
// maslahatBering(65, (err, data) => {
//   if (err) console.log("ERROR:", err);
//   console.log("javob:", data);
// });

// console.log("Passed here 1");

// ===============================================================================
//setinterval bilan callback qanday ishalshi sinab ko`ramiz:
// function maslahatBering(a, callback) {
//   if (typeof a !== "number") callback("Please, Insert a number!", null);
//   else if (a <= 20) callback(null, list[0]);
//   else if (a > 20 && a <= 30) callback(null, list[1]);
//   else if (a > 20 && a <= 40) callback(null, list[2]);
//   else if (a > 20 && a <= 50) callback(null, list[3]);
//   else if (a > 20 && a <= 60) callback(null, list[4]);
//   else {
//     setInterval(function () {
//       callback(null, list[5]);
//     }, 1000);
//   }
// }

// console.log("Passed here 0");
// maslahatBering(65, (err, data) => {
//   if (err) console.log("ERROR:", err);
//   console.log("javob:", data);
// });

// console.log(
//   "har bir sekundda callback + setInterval bitta javobni qaytarib beryapti.",
// );

/* har bir sekundda callback + setInterval bitta javobni qaytarib beryapti.
promise + setIntervalda esa bir marta chiqdi


 ===============================================================================
*/
/* 22-dars. Asynchronous functionlarni qo‘llash  
        #DARSIMIZ REJASI

    1. #Asynchronous dasturlash: Asynchronous functionlar 
    2. #Asynchronous dasturlash: Promise functionlar 
    3. #Callback vs Asynchronouse vs Promise

*/

//  1. #Asynchronous dasturlash: Asynchronous functionlar:

//Asynchronous functionga o‘zgartiramiz:
//Define:

// async function maslahatBering(a) {
//   if (typeof a !== "number") throw new Error("Please, Insert a number!");
//   else if (a <= 20) return list[0];
//   else if (a > 20 && a <= 30) return list[1];
//   else if (a > 20 && a <= 40) return list[2];
//   else if (a > 20 && a <= 50) return list[3];
//   else if (a > 20 && a <= 60) return list[4];
//   else {
//     return list[5]

//     //   setTimeout(function () {
//     //     return list[5];
//     //   }, 5000);
//   }
// }

//then/catch uslub
// console.log("Passed here 0"); //birinchi chiqdi
// maslahatBering(25)
//   .then((data) => {
//     console.log("ANSWER:", data);
//   })
//   .catch((err) => {
//     console.log("ERROR:", err);
//   });
// console.log("Passed here 1"); //ikkinchi chiqdi

//synchronous function butunlay ishlab bo`lgach, asynchronous function natijalari bilan NodeJS ishlay boshlaydi.

//async/await ishlatish uslubi:
// async function run() {
//   let javob = await maslahatBering(20);
//   console.log(javob);
//   javob = await maslahatBering(31);
//   console.log(javob);
//   javob = await maslahatBering(41);
//   console.log(javob);
// }
// run();
//ketma-ketlik tiniq ishladi

//=================================================
// 2. #Asynchronous dasturlash: Promise functionlar:

// async function maslahatBering(a) {
//   if (typeof a !== "number") throw new Error("Please, Insert a number!");
//   else if (a <= 20) return list[0];
//   else if (a > 20 && a <= 30) return list[1];
//   else if (a > 20 && a <= 40) return list[2];
//   else if (a > 20 && a <= 50) return list[3];
//   else if (a > 20 && a <= 60) return list[4];
//   else {
//     return new Promise((resolve, reject) => {
//       //promise ichida setTimeout ishlaydi
//       setTimeout(() => {
//         resolve(list[5]);
//       }, 5000);
//     });
//   }
// }

// async function run() {
//   // 5 sekund kutib keyin javob kelgach keyingisiga o‘tib ketyapti. ungacha  kutib, javob kelsa keyingisiga o‘tyapti
//   let javob = await maslahatBering(65);
//   console.log(javob);
//   javob = await maslahatBering(31);
//   console.log(javob);
//   javob = await maslahatBering(41);
//   console.log(javob);
// }
// run();
