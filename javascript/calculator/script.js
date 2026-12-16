const num1Elmt = document.getElementById("num1")
const num2Elmt = document.getElementById("num2")
const resultElmt = document.getElementById("result")
const calculator = {
    n1:0,
    n2:0,
    addition:function(){
        console.log(this.n1, this.n2)
        return this.n1 + this.n2
    },
    subtraction:function(){
        return this.n1 - this.n2
    },
        multiplication:function(){
        return this.n1 * this.n2
    },
    division:function(){
            if(this.n2 == 0){
                return "CAN NOT DIVIDED BY ZERO"
            }
            return this.n1 / this.n2
    }
}

document.getElementById("add").addEventListener("click", ()=>{
    calculator.n1 = Number(num1Elmt.value)
    calculator.n2 = Number(num2Elmt.value)
    addOfnum = calculator.addition()
    console.log(addOfnum)
    resultElmt.textContent = addOfnum
    num1Elmt.value = ''
    num2Elmt.value = ''
})

document.getElementById("sub").addEventListener("click", ()=>{
    calculator.n1 = Number(num1Elmt.value)
    calculator.n2 = Number(num2Elmt.value)
    res = calculator.subtraction()
    // console.log(addOfnum)
    resultElmt.textContent = res
    num1Elmt.value = ''
    num2Elmt.value = ''
})

document.getElementById("mul").addEventListener("click", ()=>{
    calculator.n1 = Number(num1Elmt.value)
    calculator.n2 = Number(num2Elmt.value)
    res = calculator.multiplication()
    // console.log(addOfnum)
    resultElmt.textContent = res
    num1Elmt.value = ''
    num2Elmt.value = ''
})

document.getElementById("div").addEventListener("click", ()=>{
    calculator.n1 = Number(num1Elmt.value)
    calculator.n2 = Number(num2Elmt.value)
    res = calculator.division()
    // console.log(addOfnum)
    resultElmt.textContent = res
    num1Elmt.value = ''
    num2Elmt.value = ''
})