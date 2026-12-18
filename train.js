console.log("TRAIN AREA!");

////###################
//MITTASK K
//Shunday function yozing, u string qabul qilsin va string ichidagi unli harflar sonini qaytarsin.
// MASALAN: countVowels("string") return 1;

const countVowels = (str) => {
  const vowels = "aeiouAEIUO";
  let count = 0;

  for (let char of str) {
    if (vowels.includes(char)) {
      count++;
    }
  }

  return count;
};

console.log(countVowels("string"));

// ////HOME TASK
// //TASK D :

// //Shunday function tuzing, u 2ta string parametr ega bolsin, hamda agar har ikkala string bir hil harflardan iborat bolsa true aks holda false qaytarsin

// //MASALAN checkContent("mitgroup", "gmtiprou") return qiladi true;

// function checkContent(str1, str2) {
//   if (str1.length !== str2.length) {
//     return false;
//   }

//   const sort1 = str1.split("").sort().join("");
//   const sort2 = str2.split("").sort().join("");

//   return sort1 === sort2;
// }

// console.log(checkContent("mitgroup", "gmtiprou")); // true
// console.log(checkContent("hello", "oehll"));

// // //TASK C
// // Shunday class tuzing tuzing nomi Shop, va uni constructoriga 3 hil mahsulot pass bolsin, hamda classning 3ta methodi bolsin, biri qoldiq, biri sotish va biri qabul. Har bir method ishga tushgan vaqt ham log qilinsin.
// // MASALAN: const shop = new Shop(4, 5, 2); shop.qoldiq() return hozir 20:40da 4ta non, 5ta lagmon va 2ta cola mavjud! shop.sotish('non', 3) & shop.qabul('cola', 4) & shop.qoldiq() return hozir 20:50da 1ta non, 5ta lagmon va 6ta cola mavjud!
// const moment = require("moment");

// class Shop {
//   constructor(bread, lagman, cola) {
//     this.bread = bread;
//     this.lagman = lagman;
//     this.cola = cola;
//   }
//   checkStock() {
//     const time = moment().format("HH:mm:ss");
//     return `At ${time}, there are ${this.bread} bread, ${this.lagman} lagman, and ${this.cola} cola available!`;
//   }

//   sell(product, amount) {
//     const time = moment().format("HH:mm:ss");
//     if (this[product] !== undefined) {
//       if (this[product] >= amount) {
//         this[product] -= amount;
//         console.log(`At ${time}, ${amount} ${product} sold!`);
//       } else {
//         console.log(`At ${time}, not enough ${product} in stock! (Available: ${this[product]})`);
//       }
//     } else {
//       console.log(`At ${time}, this product does not exist in the shop!`);
//     }
//   }

//   receive(product, amount) {
//     const time = moment().format("HH:mm:ss");
//     if (this[product] !== undefined) {
//       this[product] += amount;
//       console.log(`At ${time}, ${amount} ${product} received!`);
//     } else {
//       console.log(`At ${time}, we cannot accept this type of product!`);
//     }
//   }
// }

// const shop = new Shop(4, 5, 1);

// console.log(shop.checkStock());

// shop.sell("bread", 3);

// shop.receive("cola", 7);

// console.log(shop.checkStock());

//TASK B

/* 
Shunday function tuzing, u 1ta string parametrga ega bolsin,
hamda osha stringda qatnashgan raqamlarni sonini bizga return qilsin.
MASALAN countDigits("ad2a54y79wet0sfgb9") 7ni return qiladi.*/

//yechim:
// function countDigits (str) {
//     let count = 0;
//     for (let i = 0; i < str.length; i++) {
//         if (str[i] >= '0' && str[i] <= '9') {
//             count++;
//         }
//     }
//     return count;
// };
// //javob:
// console.log("answer:", countDigits("ad2a54y79wet0sfgb9"));

//TASK A

// Harf sifatida kiritilgan birinchi parametr,
// kiritilgan ikkinchi parametr tarkibida nechta ekanligini qaytaruvchi
// Funktsiya tuzing

// Masalan: countLetter("e", "engineer")
// 'engineer' so'zi tarkibida 'e' harfi 3 marotaba takrorlanganligi uchun
// 3 sonini qaytaradi

// function countLetter(word, letter) {
//     let count = 0;
//     for (let i = 0; i < word.length; i++) {
//         if (word[i] === letter) {
//             count++;
//         }
//     }
//     return count;
// };
// console.log("answer:", countLetter("engineer", "e")); //3

// console.log("JACK MA's quotes ");
// const list = [
//     "Be a good student.",// 0-20;
//     "Follow a good boss and join a good company to learn how to do things properly.",//20-30;
//     "If you want to do something yourself, just do it. You still can afford to lose, to fail.",//30-40;
//     "Do things you are good at, and not do things that 'oh, that's very interesting, I want to try something new' — it's a bit dangerous.",//40-50;
//     "Spend time training and developing young people, the next generation.",//50-60;
//     "Better stay with your grandchildren."//60:
// ];

//// CALLBACK FUNCTIONS:
// function giveanAdvice(a, callback) {
//     if(typeof a !== 'number') callback("insert a number", "null");
//     else if(a <= 20) callback(null, list[0]);
//     else if(a > 20 && a <=30) callback(null, list[1]);
//     else if(a > 30 && a <=40) callback(null, list[2]);
//     else if(a > 40 && a <=50) callback(null, list[3]);
//     else if(a > 50 && a <=60) callback(null, list[4]);
//     else  {
//         setInterval(function () {
//             callback(null, list[5]);
//         }, 1000);
//     }
// }
// console.log('passed here 0');
// giveanAdvice(90, (err, data) => {
//     if(err) console.log('ERROR:', err);
//     else {
//             console.log('ANSWER:', data);
//     }
// });
// console.log('passed here 1');

////#####################

////ASYNCHRONOUS FUNCTIONS:
// async function giveanAdvice(a) {
//     if(typeof a !== 'number') throw new Error("insert a number");
//     else if(a <= 20) return(list[0]);
//     else if(a > 20 && a <=30) return(list[1]);
//     else if(a > 30 && a <=40) return(list[2]);
//     else if(a > 40 && a <=50) return(list[3]);
//     else if(a > 50 && a <=60) return(list[4]);
//     else  {
//         // setTimeout(function () {
//         //     (list[5]);
//         // }, 5000); // async functionda core modullar ishlamayfi.
//     }
// }

////########################

//// call via then/catch
// console.log('passed here 0');
// giveanAdvice(25).then((data) => {
//     console.log('answer:', data);
// }).catch((err) => {
//     console.log('ERROR:', err);
// });
// console.log('passed here 1');

/* async-function sync-functionlar toliq ishga tushib bolgach async-f natijalari bilan node.js ishlab boshlaydi. */

////################
////not a clean code // promise hell
// console.log('passed here 0');
// giveanAdvice(25)
//     .then((data) => {
//         giveanAdvice(30)
//         .then((data) => {
//             giveanAdvice(40)
//             .then((data) => {
//     console.log('answer:', data);
// }).catch((err) => {
//     console.log('ERROR:', err);
// });
// console.log('passed here 1');

////####################
//// call via async/await:
// async function run() {
//     let answer = await giveanAdvice(22);
//     console.log(answer);
//     answer = await giveanAdvice(32);
//     console.log(answer);
//     answer = await giveanAdvice(42);
//     console.log(answer);

// }
// run();

////###################
////ASYNC FUNCTION VIA PROMISE
// async function giveanAdvice(a) {
//     if(typeof a !== 'number') throw new Error("insert a number");
//     else if(a <= 20) return(list[0]);
//     else if(a > 20 && a <=30) return(list[1]);
//     else if(a > 30 && a <=40) return(list[2]);
//     else if(a > 40 && a <=50) return(list[3]);
//     else if(a > 50 && a <=60) return(list[4]);
//     else  {
//         return new Promise((resolve, reject) => {
//             //setTimeout(() => {
//             setInterval(() => {
//              resolve (list[5]);
//         }, 1000);
//     });
//    }
// }

// async function run() {
//     let answer = await giveanAdvice(67); // promisda set intervall faqat birmarta ishlay oladi callbackda esa tohtovsiz!
//     console.log(answer);
//     // answer = await giveanAdvice(62);
//     // console.log(answer);
//     // answer = await giveanAdvice(42);
//     // console.log(answer);
// }
// run() ;/* async-f await qismida toliq javob lmagunch akeyingi qismga otmaydi.*/

////#######################
// //CALLBACK CALL qismi setInterval orqali:
// console.log('passed here 0');
// giveanAdvice(70, (err, data) => {
//     if(err) console.log('ERROR:', err);
//     else {
//         console.log('ANSWER:', data);
//     }
// });
// console.log('passed here 1');
