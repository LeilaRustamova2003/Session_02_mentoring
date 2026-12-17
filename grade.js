
// grade.js - სტუდენტის ქულის შეფასება (0-დან 100-მდე)

const score = 87;
let grade;

// ქულის მიხედვით შეფასების განსაზღვრა
if (score >= 91) {
    grade = "A";
} else if (score >= 81) {
    grade = "B";
} else if (score >= 71) {
    grade = "C";
} else if (score >= 61) {
    grade = "D";
} else if (score >= 51) {
    grade = "E";
} else {
    grade = "F";
}

// სტუდენტის ჩაბარების სტატუსის განსაზღვრა
const status = score >= 51 ? "passed" : "not passed";

// შეფასების მიხედვით მოკლე შეტყობინების გამოტანა
let message;

switch (grade) {
    case "A":
        message = "შესანიშნავი შედეგია!";
        break;
    case "B":
        message = "ძალიან კარგი შედეგია!";
        break;
    case "C":
        message = "კარგი შედეგია!";
        break;
    case "D":
        message = "დამაკმაყოფილებელი შედეგია!";
        break;
    case "E":
        message = "მინიმალური გამსვლელი შეფასებაა!";
        break;
    case "F":
        message = "სამწუხაროდ, ვერ ჩააბარე!";
        break;
    default:
        message = "უცნობი შეფასება!";
        break;
}

// შედეგების ეკრანზე გამოტანა
console.log(`ქულა: ${score}`);
console.log(`შეფასება: ${grade}`);
console.log(`სტატუსი: ${status}`);
console.log(`შეტყობინება: ${message}`);
