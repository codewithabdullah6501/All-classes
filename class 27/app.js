// let fruits = ["apple" , "banana" , "grapes" , "mango"]              // an array

// // for (let i = 0; i < fruits.length; i++) {            //difficult way for a loop
// //     console.log(fruits[i]);
// // }




// fruits.splice(2,1)         // it is to delete items from the array

// fruits.push("Kiwi")         // it is to add items in the array 


// fruits.map(function(Fruit){                     // easy way to make a loop 
//      console.log(Fruit);                     
//  })






// let tasks = [];

// // add task
// function addTask(){
//     let task = document.getElementById("task").value;
//     if (task === "") {
//     alert("Enter A Task")       
//     } else {
//         tasks.push(task);
//         showTasks();
//         document.getElementById("task").value = "";
//     }
// }

// //show task
// function showTasks(){
//     document.getElementById("taskList").innerHTML = "";
//     tasks.map(function(task , index){
//         let li = `<li> ${task} <button onclick ='deleteTask(${index})'>Delete</button></li>`
//         document.getElementById("taskList").innerHTML += li;
//     });
// }

// //delete items
// function deleteTask(index){
//     tasks.splice(index , 1);
//     showTasks();
// }







let employees = [];


//add employee
function addEmployee(){
    let name = document.getElementById("name").value;
    let position = document.getElementById("position").value; 
    let salary = document.getElementById("salary").value; 
    if (name === "" || position === "" || salary === "") {
        alert("Please Enter All Details")
    } else {
let employee = {
    name: name,
    position: position,
    salary: salary
};
employees.push(employee);
showEmployees();
document.getElementById("name").value = "";
document.getElementById("position").value = "";
document.getElementById("salary").value = "";
}
}
//show employee
function showEmployees(){
    document.getElementById("employeelist").innerHTML = "";
    employees.map(function(employee, index){
        let li = `
        <li>
        Name: $(employee.name)  |
        Position: ${employee.position}
        Salary: ${employee.salary}
        <button onclick="deleteEmployee(${index})">
        Delete
        </button>
        <button onclick=editEmployee(${index})">
        edit
        </button>        
        </li>
        `;
        document.getElementById("employeeList").innerHTML += li;
    });
}
// delete employee

function deleteEmployee(index){
    employees.splice(index, 1);
    showEmployees();
}


function editEmployee(index){
    document.getElementById("name").value = employees[index].name;
    document.getElementById("position").value = employees[index].position;
    document.getElementById("salary").value = employees[index].salary;
    employees.splice(index, 1);
    showEmployees();    
}