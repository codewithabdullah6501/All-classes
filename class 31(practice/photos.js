let photos = []

async function fatchPhotos() {
    let response = await fetch("https://jsonplaceholder.typicode.com/photos")
    let data = await response.json();
    photos = data
    // console.log(photos);
    showPhotos()
}
fatchPhotos()
function showPhotos(){
    let photoList = document.getElementById("photoList")
    // console.log(photoList);
    if (photoList) {
    photoList.innerHTML = "";
    photos.map(function (photo , index){
        let photoItem = `
        <div class="photo"> 
        <h2>${photo.albumId}</h2>
        <h3>${photo.id}</h3>
        <p>${photo.title}</p>
        <img src="${photo.url}">
        <img src="${photo.thumbnailUrl}">
        <button>Remove</button>
        `;
        // console.log(photoItem);
        // photoList.innerHTML += photoItem;
        
        
    })        
    }
    
}