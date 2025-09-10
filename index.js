//.................. Method 1 ..................//

let degree = prompt('please Enter your degree');
let Grade;

switch (true) {
    case (degree >= 90):
        Grade = "ممتاز";
        break;
    case (degree >= 80):
        Grade = "جيد جدا";
        break;
    case (degree >= 65):
        Grade = "جيد";
        break;
    case (degree >= 50):
        Grade = "مقبول";
        break;
    default:
        Grade = "ضعيف";
}
document.writeln('your Grade is : ' + Grade);


//.................. Method 2 ..................//

// let degree = prompt('please Enter your degree');

// switch (true) {
//     case (degree >= 90):
//         document.writeln('your Grade is : ممتاز');
//         break;
//     case (degree >= 80):
//         document.writeln('your Grade is : جيد جدا');
//         break;
//     case (degree >= 65):
//         document.writeln('your Grade is : جيد');
//         break;
//     case (degree >= 50):
//         document.writeln('your Grade is : مقبول');
//         break;
//     default:
//         document.writeln('your Grade is : ضعيف');
// }