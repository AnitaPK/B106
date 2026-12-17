products = [
    {id:"1",title:"Mobile",price:12345,quantity:10, category:"Electronics"},
    {id:"2",title:"Headphone",price:345,quantity:15, category:"Electronics"},
    {id:"3",title:"T-Shirt",price:945,quantity:20, category:"Cloths"},
]
cart = [
    // {prod_id:1, prod_title:'Mobile',prod_price:12345, prod_quantity:1}
]
shipping_charges = 100
discount = 5

const renderProductsElmt = document.querySelector("#renderProducts")
const titleElmt = document.querySelector("#title")
const categoryElmt = document.querySelector("#category")
const priceElmt = document.querySelector("#price")
const quantityElmt = document.querySelector("#quantity")
const addUpdateBTN  = document.getElementById("add-and-update")
const cartRenderElmt = document.querySelector("#cartList")
const amtDetailsElmt = document.querySelector("#amtDetails")

function saveToLocal(prodList = products){
    localStorage.setItem("B104-6", JSON.stringify(prodList))
}
function getFromLocal(){
    return JSON.parse(localStorage.getItem("B104-6"))
}
function saveCartToLocal(cartList = cart){
    localStorage.setItem("cart_B104-6",JSON.stringify(cartList))
}
function getCArtFromLocal(){
    return JSON.parse(localStorage.getItem("cart_B104-6"))
}

function renderProducts(){
    prods = getFromLocal()
renderProductsElmt.innerHTML = prods.map((prod, index)=>`
            <div class="col-sm-12 col-md-6 col-lg-3 mb-3 mb-sm-0">
                <div class="card text-bg-secondary">
                    <div class="card-body">
                    <h5 class="card-title">${prod.title}
                        <span>(${prod.quantity})</span>
                    </h5>
                    <span class="badge text-bg-warning">${prod.category}</span>
                    <p class="card-text">Price : $ <i>${prod.price}</i></p>
                    <button class="btn btn-success" onclick="EditProduct(${prod.id})">Edit</button>
                    <button class="btn btn-danger" onclick="deleteProd(${prod.id})">Delete</button>
                    <button class="btn btn-primary" onclick="addToCart(${prod.id})">Add To Cart</button>
                </div>
            </div>
  </div>
`)
}
function EditProduct(ID){
    
        // console.log(ID)
        prods = getFromLocal()
        prodForUpdate = prods.find((p)=>p.id == ID)
        titleElmt.value = prodForUpdate.title
        categoryElmt.value = prodForUpdate.category
        priceElmt.value = prodForUpdate.price
        quantityElmt.value = prodForUpdate.quantity
    
        editID = ID;

        document.getElementById("add-and-update").textContent = "Update Product";
}
function AddAndUpdate(){
     if (editID !== null) {
        // console.log(ID)
        prods = getFromLocal()
        index = prods.findIndex((p)=>p.id == editID)
        prods[index].title = titleElmt.value
        prods[index].category = categoryElmt.value
        prods[index].price = priceElmt.value
        prods[index].quantity = quantityElmt.value
        saveToLocal(prods)
        renderProducts()
          editID = null;
             document.getElementById("add-and-update").textContent = "Add Product";
    }else{
    newProduct = {
        id:Date.now(),
        title:titleElmt.value,
        category:categoryElmt.value,
        price:priceElmt.value,
        quantity:quantityElmt.value
    }
    // console.log(newProduct)
    prods = getFromLocal()
    prods.push(newProduct)
    saveToLocal(prods)
    renderProducts()
    }
}

if(addUpdateBTN){
addUpdateBTN.addEventListener("click",AddAndUpdate)
}

function deleteProd(ID){
    prods = getFromLocal()
    index = prods.findIndex((p)=>p.id == ID)
    console.log(index)
    prods.splice(index, 1)
    saveToLocal(prods)
    renderProducts()
}

function addToCart(ID){
    prodFromLocal = getFromLocal()
    prodForCart = prodFromLocal.find((p)=>p.id == ID)
    if(!prodForCart){
        alert("Product not found")
    }
    if(prodForCart.quantity <1){
        alert("Product Not Available")
    }
    cartFrmLocal = getCArtFromLocal()
    Index = cartFrmLocal.findIndex((p)=>p.prod_id == ID)
    if(Index == -1){
         payload = {
         prod_id:prodForCart.id,
         prod_title:prodForCart.title,
         prod_price:prodForCart.price, 
         prod_quantity:1
        }
        cartFrmLocal.push(payload)
        saveCartToLocal(cartFrmLocal)
    }else{
        cartFrmLocal[Index].prod_quantity += 1 
        saveCartToLocal(cartFrmLocal)
    }
    document.querySelector("#cartLength").textContent = cartFrmLocal.length

   console.log(cartFrmLocal)
}

function renderCart(){
        cartFrmLocal = getCArtFromLocal()
        cartRenderElmt.innerHTML = cartFrmLocal.map((p,i)=>`
                    <tr>
                        <th scope="col">${i+1}</th>
                        <th scope="col">${p.prod_title}</th>
                        <th scope="col">${p.prod_price}</th>
                        <th scope="col">
                            <button>-</button>
                            ${p.prod_quantity}
                            <button>+</button>
                        </th>
                        <th scope="col">${p.prod_quantity*p.prod_price}</th>
                        <th scope="col">
                            <button>Remove</button>
                        </th>
    </tr>
        `).join("")
    
    amtOfAllProducts = cartFrmLocal.reduce((s,p)=>{
        return s = s + p.prod_price * p.prod_quantity 
    },0)
    discountedPrice = amtOfAllProducts * 5 / 100
    TotalAmount = amtOfAllProducts - discountedPrice + shipping_charges 

    amtDetailsElmt.innerHTML = `
    <div>

    <p>Amount Of All Products : &#8377; <i><del>${amtOfAllProducts}</del></i></p>
    <p>discountedPrice : &#8377; <i>${discountedPrice}</i></p>
    <p>Total Amount : &#8377; <i>${TotalAmount}</i></p>


    <p></p>
    <p></p>


    </div>
    `

}
// localStorage 
// sessionStorage 
// cookies  

// localStorage.setItem("B104-6", JSON.stringify([1,2,3,4,5,6,7,8,9]))
// dataFromLocal = JSON.parse(localStorage.getItem("B104-6"))

// console.log(typeof dataFromLocal)
// console.log(dataFromLocal)


window.addEventListener('DOMContentLoaded',()=>{
    prods = getFromLocal()
if(!prods){
    saveToLocal()
}   
    if(renderProductsElmt){
    renderProducts()
    }
    cartFrmLocal = getCArtFromLocal()
    document.querySelector("#cartLength").textContent = cartFrmLocal.length
    if(!cartFrmLocal){
        saveCartToLocal()
    }
    if(cartRenderElmt){
        renderCart()
    }
})





