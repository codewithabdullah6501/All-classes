// let document = {
//     html: {
//         head: {
//             meta: "Test",
//             title: "doc"
//         },
//         body: {
//             h1: "Test",
//             h2: "test 2"
//         }
//     }
// }





// first method to target any content

// document.getElementById("para").innerText = "Why Doing is better then saying ?"





// second method to target any content (recommended / mostly used)

// let paragraph = document.getElementById("para")
// paragraph.innerText = "Why Doing is better then saying ?"
// paragraph.style.color = "maroon"
// paragraph.style.backgroundColor = "blue"

// let heading = document.getElementById("head")
// heading.innerText = "Your World"
// heading.style.color = "brown"
// heading.style.backgroundColor = "green"



// let box = document.getElementById("box")
// box.innerHTML = "<p>I added it by js</p>"           //add content in html by js
// box.classList.add("big-box");           // we can add class on anything in js without adding it in html
// box.classList.remove("box")         // we can also remove any class          by this we can also remove anyother class which is written in html

// box.style.cssText = `
//     color:white;
//     background-color: blue;
//     padding: 12px;
//     border-radius: 10px;
//     text-align: center;
//     font-size: 30px;
// `;





// let para = document.getElementsByTagName('p')               //it is similar as get element by id but it is used very less and not much formal to use
// para[2].innerText = "bye bye"

// let para = document.getElementsByClassName('para')              
// para[1].innerText = "bye bye"


// function changeBg(){
//     document.getElementById("box").style.backgroundColor = "red"
//     document.getElementById("para").style.color = "white"
//     document.getElementById("para").innerText = "My Name Is Abdullah"
//     document.getElementById("para1").style.color = "white"
//     document.getElementById("para1").innerText = "I Am Learning Web Development"
//     document.getElementById("para2").style.color = "white"
//     document.getElementById("para2").innerText = "I am A Pakistani"
//     document.getElementById("para3").style.color = "white"
//     document.getElementById("para3").innerText = "I Am Happy With My life"
//     document.getElementById("button2").style.color = "white"
//     document.getElementById("button2").style.backgroundColor = "maroon"
//     document.getElementById("button1").style.color = "white"
//     document.getElementById("button1").style.backgroundColor = "maroon"

// }
// function revertBg(){
//     document.getElementById("box").style.background = "none"
//     document.getElementById("para").style.color = "black"
//     document.getElementById("para").innerText = "What's My Name ?"
//     document.getElementById("para1").style.color = "black"
//     document.getElementById("para1").innerText = "What am i doing ?"
//     document.getElementById("para2").style.color = "black"
//     document.getElementById("para2").innerText = "What is my nationality"
//     document.getElementById("para3").style.color = "black"
//     document.getElementById("para3").innerText = "How is my life Going ?"
//     document.getElementById("button2").style.color = "black"
//     document.getElementById("button2").style.backgroundColor = "white"
//     document.getElementById("button1").style.color = "black"
//     document.getElementById("button1").style.backgroundColor = "white"
// }






// function addClass(){
//     document.getElementById("box").classList.add("box")
// }

// function removeClass(){
//     document.getElementById("box").classList.remove("box")
// }
function toggleClass(){
    document.getElementById("box").classList.toggle("box")
}