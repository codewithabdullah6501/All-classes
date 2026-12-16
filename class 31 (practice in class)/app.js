// // product array
// let products = [
//     {
//         name: "headphones",
//         price: 1500,
//         image: ""
//     },
//     {
//         name: "watch",
//         price: 5000,
//         image: ""
//     },
//     {
//         name: "bag",
//         price: 8200,
//         image: ""
//     },
//     {
//         name: "shoes",
//         price: 6500,
//         image: ""
//     }
// ]
// function showProduct() {
//     let productList = document.getElementById("productList")
//     console.log(productList , "productlist");
//     if (productList) {
//     productList.innerHTML = "";
//     products.map(function (product , index){
//         let item = `
//         <div>
//         <img src="${product.image}"
//         <h3>${product.name}</h3>

//         <button onclick="addToCart(${index})">Add To Cart<button>
//         `;
//         productList.innerHTML += item
//     });
//     };
// };
// showProduct()




let products = [
    {
        name: "headphones",
        price: 4999,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        name: "headphones",
        price: 4999,
        image: ""
    },
    {
        name: "headphones",
        price: 4999,
        image: ""
    },
    {
        name: "headphones",
        price: 4999,
        image: ""
    }
]

function showProduct(){
    let productList = document.getElementById("productList")
    // console.log(productList);
    if (productList) {
        productList.innerHTML = "";
        products.map(function (product , index){
            let item = `
            <div class="product">
            <img src="${product.image}">
            <h3>${product.name}</h3>
            <h4>${product.price}</h4>
            <button>Add To Cart</button>
            `;
            // console.log(product);
            productList.innerHTML += item;
        });   
    }
}
showProduct()