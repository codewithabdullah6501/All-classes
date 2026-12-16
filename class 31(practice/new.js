let products = []

async function FatchProduct() {
    let response = await fetch("https://fakestoreapi.noksha.dev/api/products")
    let data = await response.json();
    products = data.data
    console.log(products.data);

    showProduct();
}
FatchProduct()

function showProduct(){
    let productList = document.getElementById("productList")
    // console.log(productList);
    if (productList) {
        productList.innerHTML = "";
    products.map(function (product , index){
        let productItem = `
        <div>
        <h2>${product._id}</h2>
        <h3>${product.title}</h3>
        <p>${product.price}</p>
        <p>${product.category}</p>
        <img src="${product.image}">
        <button>Add to Cart</button>
        `;
        console.log(productItem);
        productList.innerHTML += productItem;
        
    });  
    };  
};