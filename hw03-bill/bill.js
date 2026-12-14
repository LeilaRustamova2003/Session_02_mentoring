
 // bill.js - split the bill between friends

// რესტორნის ანგარიშის მონაცემები
const billText = "87";
const friends = 4;
const wallet = 25;

// ტექსტური ანგარიშის რიცხვად გადაქცევა
const bill = Number(billText);

// ანგარიშის გაყოფისას დარჩენილი ნაშთი
const leftover = bill % friends;

// თითოეული მეგობრის გადასახდელი თანხა
const share = (bill - leftover) / friends;

// მეგობრების რაოდენობა ლუწია თუ კენტი
const isEven = friends % 2 === 0;

// შემოწმება: აქვს თუ არა მეგობარს საკმარისი თანხა
const canPay = share <= wallet && bill > 0;

// ტექსტის რიცხვად გადაქცევის შემოწმება
const invalidNumber = Number("ten");

// შედეგების დაბეჭდვა
console.log("Bill:", bill);
console.log("Friends:", friends);
console.log("Each friend pays:", share);
console.log("Leftover:", leftover);
console.log("Friends count is even:", isEven);
console.log("Can pay:", canPay);
console.log('Number("ten"):', invalidNumber);

// NaN ნიშნავს, რომ მნიშვნელობა რიცხვად ვერ გარდაიქმნა.
