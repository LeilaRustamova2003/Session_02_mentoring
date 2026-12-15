// profile.js - ბეჭდავს მოკლე პროფილის ბარათს, ანახლებს პროგრესს და ამოწმებს ცვლადების ტიპებს

const firstName = "Leila";
const cityName = "Marneuli";
let currentAge = 22;
let sessionsDone = 2;
const isStudyingFrontend = true;

// კოდში მოგვიანებით ვცვლით let ცვლადის მნიშვნელობას
sessionsDone += 1;

console.log(`Hi, I am ${firstName} from ${cityName}.`);
console.log(`Age: ${currentAge}, Completed sessions: ${sessionsDone}, Front-End student: ${isStudyingFrontend}`);

console.log(`typeof firstName: ${typeof firstName}`);
console.log(`typeof sessionsDone: ${typeof sessionsDone}`);
console.log(`typeof isStudyingFrontend: ${typeof isStudyingFrontend}`);