// simple function 

function greet(){
    console.log("Welcome to JS")
}
greet()

function greetWithPara(user, sName){
    console.log(user," ",sName, ",  Welcome to JS")
}
greetWithPara("Rahul", "Sharma")
// if function as a parameter  callback function 

function addition (x,y){
    return x + y
}
add_2_4 = addition(2,4)
console.log(add_2_4)

const add = (a,b) => a+b 
add_10_20 = add(10,20)

const addTwo = (a,b) =>{
    return a+b
}
add_5_10 = addTwo(5,10)
console.log(add_5_10)
console.log(typeof addition)
console.log(typeof add)


// Self invoked anounymous function 
// function(){}
(()=>console.log("Self invoked anounymous function"))()
// practice + interviews