let posts = []

async function fetchData() {
    let response = await fetch("https://jsonplaceholder.typicode.com/posts")
    let data = await response.json();
    posts = data
    // console.log(posts);
    showPost()   
}
fetchData()

function showPost(){
    let postList = document.getElementById("postList")
    // console.log(postList);
    if (postList) {
        postList.innerHTML = "";
        posts.map(function (post , index){
            let item = `
            <div class="post">
            <h2>${post.userId}</h2>
            <h3>${post.id}</h3>
            <p>${post.title}</p>
            <p>${post.body}</p>
            
            <button>Remove</button>
            </div>
            `;
            console.log(item);
            postList.innerHTML += item;
            
        });
    };  
};
// showPost()