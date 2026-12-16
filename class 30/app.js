function calculateGrades(marks){
    if (marks >= 90) {
        return "A+"        
    } else if(marks >= 80){
        return "A"        
    }else if (marks >= 70) {
        return "B"        
    }else if (marks >= 60) {
        return "C"        
    }else if(marks >= 50){
        return "D"
    }else{
        return "Fail"
    }
};
let students = []

function addStudent() {
    let name = document.getElementById("name").value;    
    let className = document.getElementById("class").value;    
    let marks = document.getElementById("marks").value;
    if (name === "" || className === "" || marks === "") {
        alert("Please Enter All Details")        
    }else if(marks < 0 || marks > 100){
        alert("Marks Must Be Between 0 to 100")
    }else{
        let student = {
            name: name,
            class: className,
            marks: marks,
            grades: calculateGrades(marks)
        };
    students.push(student);
    showStudent();
    document.getElementById("name").value = "";
    document.getElementById("class").value = "";
    document.getElementById("marks").value = "";
    };
};
function showStudent(){
    document.getElementById("studentList").innerHTML = "";
    students.map(function (student , index){
        let li = `
        <li>
        Name: ${student.name}       |
        Class: ${student.class}     |
        Marks: ${student.marks}     |
        Grades: ${student.grades}   |
        <button onclick="deleteStudent(${index})">Delete</button>
        <button onclick="editStudent(${index})">Edit</button>
        </li>
        `;
        document.getElementById("studentList").innerHTML += li;
    });
};
function deleteStudent(index){
    students.splice(index , 1);
    showStudent();
}
function editStudent(index){
    document.getElementById("name").value = students[index].name;
    document.getElementById("class").value = students[index].class;
    document.getElementById("marks").value = students[index].marks;
    students.splice(index , 1);
    showStudent();
}







// function calculateValue(price){
//     if (price >= 10000){
//         return "Rare"
//     }else if (price >= 5000 ) {
//         return "Expensive"
//     }else if (price >= 1000){
//         return "Reasonable Price"
//     }else if(price >= 500){
//         return "Valueable"
//     }else {
//         return "Normal Book"
//     }
// };
// let books = []

// function addBook(){
//     let name = document.getElementById("name").value;
//     let category = document.getElementById("category").value;
//     let price = document.getElementById("price").value;
//     if(name === "" || category === "" || price === ""){
//         alert("Please Enter All Details")
//     }else {
//         let book = {
//             name: name,
//             category: category,
//             price: price,
//             value: calculateValue(price)
//         }
//         books.push(book);
//         showBooks();
//         document.getElementById("name").value = "";
//         document.getElementById("category").value = "";
//         document.getElementById("price").value = "";
//     };
// };
// function showBooks(){
//     document.getElementById("bookList").innerHTML = "";
//     books.map(function(book , index){
//         let li = `
//         <li>
//         Name: ${book.name}          |
//         Category: ${book.category}  |
//         Price: ${book.price}        |
//         Value: ${book.value}        |
//         <button onclick="deleteBook(${index})">Delete</button>
//         <button onclick="EditBook(${index})">Edit</button>
//         </li>
//         `;
//         document.getElementById("bookList").innerHTML += li;
//     });
// };
// function deleteBook(index){
//     books.splice(index , 1);
//     showBooks()
// };
// function EditBook(index){
//     document.getElementById("name").value = books[index].name;
//     document.getElementById("category").value = books[index].category;
//     document.getElementById("price").value = books[index].price;
//     books.splice(index , 1);
//     showBooks()
// }





// function calculatePhone(price){
//     if (price >= 200000) {
//         return "Expensive"        
//     } else if (price >= 150000){
//         return "Reasonable Price"
//     }else if (price >= 100000) {
//         return "Good Functioning Phone"
//     }else {
//         return "Affordable Phone"
//     }
// };

// let phones = []

// function addPhone(){
//     let name = document.getElementById("name").value;
//     let company = document.getElementById("company").value;
//     let price = document.getElementById("price").value;
//     if (name === "" || company === "" || price === "") {
//         alert("Please Enter All Details")        
//     }else {
//         let phone = {
//             name: name,
//             company: company,
//             price: price,
//             Category: calculatePhone(price)
//         };
//         phones.push(phone);
//         showPhone();
//         document.getElementById("name").value = "";
//         document.getElementById("company").value = "";
//         document.getElementById("company").value = "";
//     };
// };
// function showPhone(){
//     document.getElementById("phoneList").innerHTML = "";
//     phones.map(function (phone , index){
//         let li = `
//         <li>
//         Name: ${phone.name}         |
//         Company: ${phone.company}   |
//         Price: ${phone.price}       |
//         Category: ${phone.Category} |
//         <button id="deletePhone($[index])">Delete</button>
//         <button id="editPhone($[index])">Edit</button>
//         </li>
//         `;
//         document.getElementById("phoneList").innerHTML += li;
//     });
// }
// function deletePhone(index){
//     phones.splice(index , 1)
//     showPhone()
// }
// function editPhone(index){
//     document.getElementById("name").value = student[index].name;
//     document.getElementById("company").value = student[index].company;
//     document.getElementById("price").value = student[index].price;
//     phones.splice(index , 1)
//     showPhone()
// }