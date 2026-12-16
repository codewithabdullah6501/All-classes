let students = []

function addStudent() {
    let name = document.getElementById("name").value;
    let className = document.getElementById("class").value;
    let marks = document.getElementById("marks").value;
    if (name === "" || className === "" || marks === "") {
        alert("Please Enter All Details")        
    }else if (marks < 0 || marks > 100){
        alert("Marks Must Be Between 0 to 100")
    }else{
        let student = {
            name: name,
            class: className,
            marks: marks,
        };
        students.push(student);
        showStudents()
        document.getElementById("name").value = "";
        document.getElementById("class").value = "";
        document.getElementById("marks").value = "";
        document.getElementById("studentList").innerHTML = "";
    };
};
function showStudents(){
    students.map(function (student , index){
        let li = `
        <li>
        Name: ${student.name};          |
        Class: ${student.class};    |
        marks: ${student.marks};        |
        <button onclick="deleteStudent(${index})">Delete</button>
        <button onclick="editStudent(${index})">Edit</button>
        </li>
        `;          
        document.getElementById("studentList").innerHTML += li;
    });
};
function deleteStudent(index){
    students.splice(index, 1);
    showStudents()
}
function editStudent(index){
    document.getElementById("name").value = students[index].name;
    document.getElementById("class").value = students[index].name;
    document.getElementById("marks").value = students[index].name;
    students.splice(index, 1)
    showStudents()
}