// if and else 

// website entering eligibility check    

// let age = +prompt("Enter Your Age")
// if (age >= 18 ) {
// console.log("You Can Enter This Website");    
// }else {
//     console.log("You Are Underaged To Enter This Website");   
// }

// let marks = +prompt("Enter Your Marks")
// if (marks > 50) {
// console.log("Congratulations!! You have Passed The Exam :)");

// } else {
// console.log(" Oh no! You Have Failed The Exam :(");   
// }

// let pass = prompt("Enter Your Password")
// if (pass == "6501") {
// console.log("Correct Password");
// } else {
// console.log("Incorrect Password");
// }

// mark sheet 

// let marks = +prompt ("Enter Your Marks")
// if (marks > 100 || marks < 0){
//     console.log("Invalid Marks Entered");  
// }
// else{
//     if(marks >= 90) {
//         console.log("Your Grade:" , "A+");
//     }else if(marks >= 80){
//         console.log("Your Grade:" , "A");
//     } else if(marks >= 70){
//         console.log("Your Grade:" , "B" );
//     } else if(marks >=60){
//         console.log("Your Grade:" , "C" );
//     } else if(marks >= 50){
//         console.log("Your Grade:" , "D" );
//     } else{
//         console.log("Fail");
//     }
// }

// ATM

// let balance = 10000;
// let pass = "6501";
// let EnteredPass = prompt("Enter Password")
// if (EnteredPass == pass) {
//     let amount = +prompt("Enter Amount")
//     if (amount > balance) {
//         console.log("Insuficient Balance");
//     }else{
//         balance = balance - amount;
//         console.log("Balance:" , balance);
//         console.log("Withdrawal Amount:" , amount);
//     }
// }else {
//     console.log("Wrong Password");

// }

// calculator

let num1 = +prompt("Enter First  Number");
let sign = prompt("Enter Operator");
let num2 = +prompt("Enter Second Number");

if (sign == "+") {
    console.log(num1 + num2);
} else if (sign == "-") {
    console.log(num1 - num2);
} else if (sign == "*") {
    console.log(num1 * num2);
} else if (sign == "/") {
    console.log(num1 / num2);
} else if (sign == "%") {
    console.log(num1 % num2);
} else {
    console.log("Invalid Input");
}





let marks = +prompt("Enter Your Marks")

if (marks > 100 || marks < 0) {
console.log("Invalid Input");
    
} else {
}