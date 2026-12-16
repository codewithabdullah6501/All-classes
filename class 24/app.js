// // objects inside the array 


// let students = [
//     {
//         name: "Daniyal" ,
//         marks: 88 ,
//         grade: "A",
//         RollNo: 92 ,
//         city: "Quetta"
//     },
//     {
//         name: "Parveez" ,
//         marks: 74 ,
//         grade: "B",
//         RollNo: 12 ,
//         city: "Quetta"
//     },
//     {
//         name: "Waleed" ,
//         marks: 97 ,
//         grade: "A+",
//         RollNo: 33 ,
//         city: "Quetta"
//     },
//     {
//         name: "Arif" ,
//         marks: 65 ,
//         grade: "C",
//         RollNo: 12 ,
//         city: "Quetta"
//     }
// ]
// for (let i = 0; i < students.length; i++){          // this is loop
//     console.log("Name =" , students[i].name , " || " ,"Grade =" ,students[i].grade , " || " ,"Roll No =" ,students[i].RollNo , " || " ,"City =" , students[i].city);          // here instead of "i" we can write index or index number of the one object you wanna print
// }





// let cars = [
//     {
//         name: "Toyota Grande",
//         color: "Pink",
//         engine: "1800cc",
//         model: "2026"
//     },
//     {
//         name: "Toyota Mark X",
//         color: "Black",
//         engine: "3500cc",
//         model: "2008"
//     },
//     {
//         name: "Toyota Altis",
//         color: "Pearl White",
//         engine: "2000cc Deisel",
//         model: "2008"
//     },
//     {
//         name: "Toyota Land Cruiser",
//         color: "Navy Blue",
//         engine: "4700cc",
//         model: "2006"
//     }
// ]
// for (let i = 0; i < cars.length; i++){
//     console.log("Name =" , cars[i].name , " || " , "Color =" , cars[i].color, " || " , "Engine =" , cars[i].engine , " || " , "Model =" , cars[i].model);
// }



// let mobiles = [
//     {
//         name: "Samsung",
//         rating: "1st",
//         fvtClr: "Cobalt Violet"
//     },
//     {
//         name: "IPhone",
//         rating: "2nd",
//         fvtClr: "Pink"
//     },
//     {
//         name: "Xiaomi",
//         rating: "3rd",
//         fvtClr: "Mate Black"
//     },
// ]
// for (let i = 0; i < mobiles.length; i++){
//     console.log("Name =" , mobiles[i].name , " || " , "World Wide Rating =" , mobiles[i].rating , " || " , "Favourite Color =" , mobiles[i].fvtClr);
    
// }



// let materials = [
//     {
//         name: "Diamond",
//         rating: "rarest",
//         price: "highest"
//     },
//     {
//         name: "Gold",
//         rating: "rarer",
//         price: "high"
//     },
//     {
//         name: "Silver",
//         rating: "Rare",
//         price: "low"
//     }
// ]
// for (let i = 0; i < materials.length; i++){
//     console.log("Name =" , materials[i].name , " || " , "Rating = " , materials[i].rating, " || " , "Price = " , materials[i].price);
// }

// function

// function WellCome(){                            // this is first type of function 
//     console.log("Wellcome to my website");
//     console.log("We Respect Your Entry");
// }
// WellCome()              // without writing this your function won't be displayed
// WellCome()              // how many times you write this funciton name it will print or display those many times
// WellCome()

// function with inputs

// function greet(name){           // this is same like the upper function but here we can add inputs or variable
//     console.log("Hello!" , name);
// }
// greet("Sara")               // with the help of this function, whatever you may write in this bracket, it will be printed successfully with that function
// greet ("Jalil")             // by this you can add new names dynamically

// function greet(name,age,city){          // this is same function but you can add more than one inputs easily        
//         console.log("Hello!" , name , "Age:" , age , "City:" , city);
// }
// greet ("Ahmed", 25, "Karachi")          // now you can add more inputs like age city along with name
// greet ("Daniyal", 21, "Quetta")         // and you can also add more people's name, age and city dynamically and easily


// function addition(num1,num2){           // you can use the same function also for mathematical theories (+,-,*,/,%)
//     console.log(num1 + num2);    
// }
// addition(21,22)                         // now anytime in the code you want to do addition so you just write the name of function and write the number and it will be added automatically
// addition(32,1)

// function substract(num1,num2){
//     console.log(num1 - num2);
// }
// substract(21,5)
// substract(211,85)

// function multiply(num1,num2){
//     console.log(num1 * num2);
// }
// multiply(13,5)
// multiply(21,41)

// function divide(num1,num2){
//     console.log(num1 / num2);
// }
// divide(143,2)
// divide(311,8)

// function reminder(num1,num2){
//     console.log(num1 % num2);
// }
// reminder(186,9)
// reminder(451,35)


// function add(a,b,c,d,e,f,g,h){                      //this is same like above but in this we add "return" and it helps us to print that result anywhere we want
//    return a + b + c + d + e + f + g + h;
// }
// console.log(add (12,10,21,2,5,78,14,14));           // in this we printed it in console
// alert(add(12,10,21,2,5,78,14,14));                  // now in this we have printed it in the alert 
// document.write(add(12,10,21,2,5,78,14,14));         // now in this we wrote it in document.... so this means we can print it anywhere and it is possible with the help of "return"


// function mul (a,b,c,d,e,f,g,h){
//    return a * b * c * d * e * f * g * h;
// }
// console.log(mul(32,198,52,52,45,85,725,14));
// alert(mul(32,198,52,52,45,85,725,14));
// document.write(mul(32,198,52,52,45,85,725,14));

// function div (a,b,c,d,e,f,g,h){
//    return a / b / c / d / e / f / g / h;
// }
// console.log(div(32,198,52,52,45,85,725,14));
// alert(div(32,198,52,52,45,85,725,14));
// document.write(div(32,198,52,52,45,85,725,14));



// let age = prompt("Enter Your age")
// function CheckAge(age){         
//     if(age < 0){            // we write this condtion to make it possible to stop function when someone add age in negative because it is impossible
//         console.log("Invalid Input");
//         return              // by writing "return", it totally stops the invalid nagative age
//     }
//     console.log("Age is" ,  age);
// }
// CheckAge(age)


// function BuySnacks (coins){
//     if(coins ==50){
//         return "Chips";
//     }else if (coins == 40){
//         return "biscuit";
//     }else if (coins == 100){
//         return "juice";
//     }
//     return "Not enough Coins";
// }
// console.log(BuySnacks(50));
// console.log(BuySnacks(40));
// console.log(BuySnacks(100));
// console.log(BuySnacks(10));


// function Checkpass(score){
//     if (score >= 50){
//         return "passed"
//     }
//     return "Try again"
// }
// console.log(Checkpass(50));
// console.log(Checkpass(90));
// console.log(Checkpass(20));


function FinalPrice(price , discount){
    return price - discount;
}
let pay = FinalPrice(1200 , 200);
console.log(pay);
