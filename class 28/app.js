function CalculateGrades(){
    if (marks >= 90) {
        return "A+"            
    } else if (marks >= 80){
        return "A"            
    }else if(marks >= 70){
        return "B"
    }else if(marks >= 60){
        return "C"
    }else if(marks >=50){
        return "D"
    }else {
        return "Fail";
    }
}

let students = [];

function addStudent() {
    let name = document.getElementById("name").value;
    let className = document.getElementById("class").value;
    let marks = document.getElementById("marks").value;
    if (name === "" || className === "" || marks === "") {
        alert("Enter All Details")       
    }else if (marks < 0 || marks > 100){
        alert("Marks Should Be Between 0 to 100")
    }else{
        let student = {
            name: name ,
            class: className ,
            marks: marks ,
            Grade: CalculateGrades(marks)
        };
        students.push(student);
        showstudents();
        document.getElementById("name").value ="";
        document.getElementById("class").value ="";
        document.getElementById("marks").value ="";
        document.getElementById("studentlist").innerHTML = "";
    };
};
function showstudents(){
    students.map (function(student , index){
        let li = `
        <li>
        Name: ${student.name}   |
        Class: ${student.class}   |
        Marks: ${student.marks}   |
        Grade: ${student.Grade}   |
        <button onclick="deleteStudent(${index})">
        Delete
        </button>
        <button onclick="editStudent(${index})">
        edit
        </button>
        </li>
        `;
        document.getElementById("studentList").innerHTML += li;
    })
}
function deleteStudent(index){
    students.splice(index, 1);
    showstudents();
}
function editStudent(index){
    document.getElementById("name").value = students[index].name;
    document.getElementById("class").value = students[index].class;
    document.getElementById("marks").value = students[index].marks;
    students.splice(index, 1);
    showstudents();
}
