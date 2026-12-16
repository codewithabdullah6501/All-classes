let nums = ["Daniyal", "Parveez" , "Zeeshan", "Arif", "Zuhaib", "Abdullah"]


// console.log(nums.slice(1, 4));       // to target any specific items according to index number





// nums.splice(4, 0, "jalil");                  // used to any any item after specific number of index
// console.log(nums);                           // we write splice seprate and console log seprate to make the action perform properly
// first one shows that where you want to add new item, second one tell which  one you wanna remove and the third one is the item you want to add



// console.log(nums.concat(["waleed" , "Matiullah"]));    //used to add more items at the end



// console.log(nums.at(-3));                              // it is used to display only an specific items at a time



// console.log(nums.includes("Arif"));                   // it is used to check any item. If you write any item in it and if it was present in your content so you will see true and if it wasn't present in your content you will see false


// console.log(nums.indexOf("Abdullah"));               //it is used to get know about the index number of any item



// console.log(nums.reverse());                            //used to make the index start from the oppsite side

// console.log(nums.sort());                                 // used to sort the items according to first number or in alphabetical order... It sorts illogically


// console.log(nums.join("---"));                             // it converts array into string and join them with the sign written here




// object is represented by {} and array by []


let student = {
    name: "Abdullah",
    age: 18,
    course: "Web Development",
    city: "Karachi"
};

// console.log(Object.keys(student));
// console.log(Object.values(student));
console.log(Object.entries(student));




// dot:notation

// console.log(student.name);
// console.log(student.age);
// console.log(student.course);
// console.log(student.city);

// bracket: notation
// console.log(student["name"]);
// console.log(student["age"]);

// upgrade object values
// student.name = "Malik";
// student.age = 22;

// // add new properties
// student.email = "codewithabdullah6501@gmail.com"

// // delete properties
// delete student.email;
// console.log(student);

// let employee = {
//     name: "Zeeshan",
//     age: 25,
//     salary: 50000,
//     isActive: true,
//     skills: ["HTML", "CSS", "JAVASCRIPT"]
// };

// console.log(employee.skills);


