// 
let degree = prompt('please Enter your degree');

switch (true) {
    case (degree >= 100):
        document.writeln('ممتاز');
        break;
    case (degree >= 85):
        document.writeln('جيد جدا');
        break;
    case (degree >= 75):
        document.writeln('جيد');
        break;
    case (degree >= 65):
        document.writeln('مقبول');
        break;
    default:
        document.writeln('ضعيف');
}
// ------------------------------------ حل اخر ----------------------------------- //

// let degree = prompt('please Enter your degree');
// let appreciation;

// switch (true) {
//     case (degree >= 100):
//         appreciation = "ممتاز";
//         break;
//     case (degree >= 85):
//         appreciation = "جيد جدا";
//         break;
//     case (degree >= 75):
//         appreciation = "جيد";
//         break;
//     case (degree >= 65):
//         appreciation = "مقبول";
//         break;
//     default:
//         appreciation = "ضعيف";
// }
// console.log('your appreciation is : ' + appreciation);

// //  ----------------------------------------------- حل اخررررر  --------------------------------------//

// function getGrade(degree) {
//     degree = Number(degree);

//     if (!Number.isFinite(degree) || degree < 0 || degree > 100) {
//         return "غلط";
//     }
//     let grade;
//     switch (true) {
//         case (degree >= 95):
//             grade = "ممتاز";
//             break;
//         case (degree >= 85):
//             grade = "جيدا جدا";
//             break;
//         case (degree >= 75):
//             grade = "جيد";
//             break;
//         case (degree >= 65):
//             grade = "مقبول";
//             break;
//         default:
//             grade = "ضعيف";
//     }
//     return grade;
// }
// console.log(getGrade (80));
// console.log(getGrade (120));

