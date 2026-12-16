// Products Array
let products = [
    {
        name: "Headphones",
        price: 4999,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        name: "Smart Watch",
        price: 6999,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        name: "Shoes",
        price: 5499,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        name: "Backpack",
        price: 2999,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500"
    }
];

// cart array
let cart =  JSON.parse(localStorage.getItem("cart")) || [];

// show products
function showProducts() {
    let productList = document.getElementById("productList");
    if (productList) {
        productList.innerHTML = "";   
        products.map(function (product , index){
            let item = `
            <div class="product">
            <img src="${product.image}">
            <h3>${product.name}</h3>
            <p>Rs. ${product.price} /-</p> 
            
            <button onclick="addToCart(${index})">Add To Cart</button>
            </div>
            `;
            productList.innerHTML += item
        });   
    };    
};
showProducts();



// add to cart

function addToCart(index){
    cart.push(products[index]);
    localStorage.setItem("cart", JSON.stringify(cart));
    // console.log(cart , "cart");
    showCart();
    updateCartCount();
    alert("Product Added To Cart");
};




function updateCartCount(){
    document.getElementById("CartCount").innerHTML = cart.length
};



function showCart(){
    let cartList = document.getElementById("cartList")
    // console.log(cartList , "cartList");
    if (cartList){
        cartList.innerHTML = "";
        cart.map(function (cart, index){
            let cartitem = `
            <div class="product">
            <img src="${cart.image}">
            <h3>${cart.name}</h3>
            <p>Rs. ${cart.price}/- </p>
            <button onclick="removeCartItem(${index})">Remove</button>
            </div>
            `;
            cartList.innerHTML += cartitem
            // console.log(cartitem);
        });
        
    };
}
// delete product
function removeCartItem(index){
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount()
    showCart()
};



