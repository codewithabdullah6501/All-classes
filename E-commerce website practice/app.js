let products = []

async function fetchData() {
    let response = await fetch("https://fakestoreapi.noksha.dev/api/products")
    let data = await response.json();
    products = data.data
    // console.log(products);
    showData()
};
fetchData()

function showData(){
    let productList = document.getElementById("productList")
    // console.log(productList);
    if (productList) {
        productList.innerHTML = "";
        products.map(function (product , index){
            let productItem = `
            <div class="product">
            <img src="${product.image}">
            <h2>${product.title}</h2>
            <p>${product.description}</p>
            <p>${product.price}</p>
            <button onclick="addToCart(${index})">Add to Cart</button>
            </div>
            `;
            // console.log(productItem);
            productList.innerHTML += productItem
        });        
    };
};

let cart = JSON.parse(localStorage.getItem("cart")) || []
function addToCart(index){
    cart.push(products[index]);
    localStorage.setItem("cart" , JSON.stringify(cart))
    // console.log(cart);
    alert("product Added To Cart")
    updateCartCount()
    showCart()
}
// addToCart()
function updateCartCount(){
    document.getElementById("countNo").innerHTML = cart.length
};
function showCart(){
    let cartList = document.getElementById("cartList")
    // console.log(cartList);
    if (cartList) {
        cartList.innerHTML = "";
        let total = 0;
        cart.map(function (cart , index){
            total = total + cart.price;
            let cartitem = `
            <div class="cartItem">
            <img src="${cart.image}">
            <h2>${cart.title}</h2>
            <p>${cart.price}</p>
            <button onclick="removeCartItem(${index})">Remove</button>
            </div>
            `;
            // console.log(cartList);
            cartList.innerHTML += cartitem;
        });
        document.getElementById("total").innerHTML = "Total: Rs. " + total;
        if (cart.length === 0) {
            cartList.innerHTML = "<p>Your Cart is Empty!</p>"
        }
    };
};
function removeCartItem(index){
    cart.splice(index , 1);
    localStorage.setItem("cart" , JSON.stringify(cart))
    alert("Removed From Cart")
    updateCartCount()
    showCart()
};

function showCheckOut(){
    let orderList = document.getElementById("orderList")
    // console.log(orderList);
    if (orderList) {
        orderList.innerHTML = "";
        let total = 0;
        cart.map(function(cart){
            total = total + cart.price
            let checkoutItem =`
            <p>${cart.title} - ${cart.price} </p>
            `;
            // console.log(checkoutItem);
            orderList.innerHTML += checkoutItem;
            document.getElementById("checkOutTotal").innerHTML = "Total: Rs. " + total;
        });
    };
};
function placeOrder(){
    let name = document.getElementById("name").value;
    let number = document.getElementById("number").value;
    let address = document.getElementById("address").value;

    if (name === "" || number === "" || address === "") {
        alert("Please Enter All Details")
    } else {
        alert("Order Placed Successfully! Thank You " + name)
     cart = []
     localStorage.setItem("cart" , JSON.stringify(cart))
     window.location.href = "home.html";
    };
};

updateCartCount()
showCart()
showCheckOut()

