let products = []

async function fetchData() {
    let response = await fetch("https://fakestoreapi.noksha.dev/api/products")
    let data = await response.json()
    products = data.data
    // console.log(products);
    showProducts()
}
fetchData()

function showProducts(){
    let productList = document.getElementById("productList")
    // console.log(productList);
    if (productList) {
        productList.innerHTML = "";
        products.map(function (product , index){
            let productItem = `
            <div class="product">
            <img src="${product.image}">
            <h2>${product.title}</h2>
            <p>Rs. ${product.price}/-</p>
            <p>${product.description}</p>
            <button onclick="AddToCart(${index})">Add To Cart</button>
            `;
            // console.log(productItem);
            productList.innerHTML += productItem;
        });
    };
};

let cart = JSON.parse(localStorage.getItem("cart")) || []

// let cart = []
function AddToCart(index){
    cart.push(products[index])
    localStorage.setItem("cart" , JSON.stringify(cart))
    alert("Product Added To Cart")
    updateCartCount()
    showCart()
}
function updateCartCount(){
    document.getElementById("cartCount").innerHTML = cart.length;
};
function showCart(){
    let cartList = document.getElementById("cartList")
    // console.log(cartList);
    if (cartList) {
        cartList.innerHTML = "";
        let total = 0
        cart.map(function (cart , index){
            total = total + cart.price;
            let cartItem = `
            <div class="cartItem">
            <img src="${cart.image}">
            <h2>${cart.title}</h2>
            <p>Rs. ${cart.price}/-</p>
            <button onclick="removeCartItem(${index})">Remove</button>
            </div>
            `;
            // console.log(cartItem);
            cartList.innerHTML += cartItem
        });
        document.getElementById("total").innerHTML = "Total: Rs." + total;
        if (cart.length === 0) {
            cartList.innerHTML = "<p>Your Cart is Empty!</p>"
        };
    };
};

function removeCartItem(index){
    cart.splice(index , 1);
    localStorage.setItem("cart" , JSON.stringify(cart))
    alert("Product Removed From Cart")
    updateCartCount()
    showCart()
};
function showCheckoutSummary(){
    let orderList = document.getElementById("orderList")
    // console.log(orderList);
    if (orderList) {
        let total = 0;
        cart.map(function(cart){
            total = total + cart.price;
            let checkoutItem = `
            <p>${cart.title} - Rs. ${cart.price}/-</p>
            `;
            // console.log(checkoutItem);
            orderList.innerHTML += checkoutItem;
            document.getElementById("total").innerHTML = "Total: Rs." + total;
        });
    };
};


function placeOrder(){
    let name = document.getElementById("name").value;
    let number = document.getElementById("number").value;
    let address = document.getElementById("address").value;
    if (name === "" || number === "" || address === "") {
        alert("Please Enter All Details")
    } else if(cart.length === 0){
        alert("Your Cart is Empty")
        window.location.href = "home.html"
    }else{
        alert("Order Placed Successfully! Thank You " + name)
        cart =[]
        localStorage.setItem("cart" , JSON.stringify(cart))
        window.location.href = "home.html"
    };
};

showCheckoutSummary()
showCart()
updateCartCount()