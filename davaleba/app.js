
// 1) შევქმნათ ცვლადი camelCase-ის გამოყენებით
let studentName = "Leyla";

// 2) დავბეჭდოთ მისი ტიპი (console.log)
console.log(typeof studentName);

// 3) შევქმნათ ცვლადი, რომელსაც შევუცვლით მნიშვნელობას
let studentAge = 23;
studentAge = 24;

// 4) შევქმნათ ცვლადი, რომელშიც სხვა ცვლადიდან გამოძახებული მონაცემი იქნება
let userName = "LeylaRustamova";

const info = `name: ${studentName}\nUsername: ${userName}`;

console.log(info);

// როგორ უნდა გამოვასწოროთ ერორი
const test = 25;
// test = 50; // შეცდომა: const ცვლადის მნიშვნელობას ვერ შევცვლით

// შეცდომის გამოსწორება let-ის გამოყენებით
let testNumber = 25;
testNumber = 50;

console.log(testNumber);