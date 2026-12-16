function CalculateGrade(marks){
    if (marks >= 90) {
        return "A+"        
    } else if(marks >= 80){
        return "A"        
    }else if (marks >= 70) {
        return "B"        
    }else if (marks >= 60) {
        return "C"        
    }else if (marks >= 50) {
        return "D"
    }else{
        return "Fail"
    }
}
// get students from local storage
let students = JSON.parse(localStorage.getItem("stuents")) || [];

// save students in local storage
function saveStudents(){
    localStorage.setItem("students", JSON.stringify(students));
}

function addStudent() {
    let name = document.getElementById("name").value;    
    let className = document.getElementById("class").value;    
    let marks = document.getElementById("marks").value;
    if (name === "" || className === "" || marks === "") {
        alert("Enter All Details")        
    } else if(marks <0 || marks > 100){
        alert("marks Must be Between 0 to 100")        
    }else{
        let student = {
            name: name,
            class: className,
            marks: marks,
            grade: CalculateGrade(marks)
        };
        students.push(student);
        showStudents()
        document.getElementById("name").value = "";
        document.getElementById("class").value = "";
        document.getElementById("marks").value = "";
        
    };
};
function showStudents() {
    document.getElementById("studentList").innerHTML = "";
    students.map(function(student , index){
        let li = `
        <li>
        Name: ${student.name}   |
        Class: ${student.class} |
        Marks: ${student.marks} |
        Grade: ${student.grade}  |
        <button onclick="deletestudent(${index})">Delete</button>
        <button onclick="editstudent(${index})">Edit</button>
        </li>
        `;
        document.getElementById("studentList").innerHTML =+ li; 
    });
};
function deletestudent(index){
    students.splice(index, 1);
    showStudents()
}
function editstudent(index){
    document.getElementById("name").value = students[index].name;
    document.getElementById("class").value = students[index].class;
    document.getElementById("marks").value = students[index].marks;
    students.splice(index, 1);
    showStudents();
}