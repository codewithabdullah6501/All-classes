let products = [
    {
        name: "Headphones",
        price: 4999,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        name: "SmartWatch",
        price: 6499,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        name: "Shoes",
        price: 2999,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        name: "Backpack",
        price: 3499,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
    }
]

let productss = []

async function fetchData(){
    let response = await fetch("https://jsonplaceholder.typicode.com/posts");
    let data = await response.json();
    productss = data
    console.log(productss);
}
fetchData()

function showProduct() {
    let productList = document.getElementById("productList");
    // console.log(productList);
    if (productList) {
        productList.innerHTML = "";
        products.map(function (product , index){
            let item = `
            <div class="product">
            <img src="${product.image}">
            <h3>${product.name}</h3>
            <p>Rs. ${product.price}/-</p>
            <button onclick="addToCart(${index})">Add To Cart</button>
            `;
            // console.log(item);
            productList.innerHTML += item;
        });
    };  
};
showProduct()

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(index){
    cart.push(products[index]);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Product Added To Your Cart")
    showCart();
    updateCartCount();
    
}
// addToCart()
function showCart(){
    let cartList = document.getElementById("cartList");
    // console.log(cartList);
    if (cartList) {
        cartList.innerHTML = "";
          let total = 0;
        cart.map(function (cart , index){
            total = total + products.price;
            let cartItem = `
            <div class="product">
            <img src="${cart.image}">
            <h3>${cart.name}</h3>
            <p>Rs. ${cart.price}/-</p>
            <button onclick="removeCartItem(${index})">Remove</button>
            `;
            // console.log(cartItem);
            cartList.innerHTML += cartItem;
        });
            document.getElementById("total").innerHTML = "Total: Rs. " + total;

        if (cart.length === 0) {
            cartList.innerHTML = "<p>Your cart is empty!</p>";
        }
    };
};
function updateCartCount(){
    document.getElementById("cartCount").innerHTML = cart.length;
};


function removeCartItem(index){
    cart.splice(index , 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Removed From Cart")
    showCart();
    updateCartCount();
}
updateCartCount();
showCart();
