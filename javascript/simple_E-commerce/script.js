products = [
    {id:"1",title:"Mobile",price:12345,quantity:10, category:"Electronics"},
    {id:"2",title:"Headphone",price:345,quantity:15, category:"Electronics"},
    {id:"3",title:"T-Shirt",price:945,quantity:20, category:"Cloths"},
]

const renderProductsElmt = document.querySelector("#renderProducts")
const titleElmt = document.querySelector("#title")
const categoryElmt = document.querySelector("#category")
const priceElmt = document.querySelector("#price")
const quantityElmt = document.querySelector("#quantity")

function saveToLocal(prodList = products){
    localStorage.setItem("B104-6", JSON.stringify(prodList))
}
function getFromLocal(){
    return JSON.parse(localStorage.getItem("B104-6"))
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
                    <a href="#" class="btn btn-primary">Go somewhere</a>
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

document.getElementById("add-and-update").addEventListener("click",AddAndUpdate)

function deleteProd(ID){
    prods = getFromLocal()
    index = prods.findIndex((p)=>p.id == ID)
    console.log(index)
    prods.splice(index, 1)
    saveToLocal(prods)
    renderProducts()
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
})





