age = 18

if(age >= 18){
    console.log("You are eligible")
}
num = 51 
if( num % 2 == 0){
    console.log("******** EVEN ******")
}else{
    console.log("======= ODD ===== ")
}

marks = -10 
// GRADE A = 75 - 100
// GRADE B = 61 - 74
// GRADE C = 51 - 60
// GRADE D = 35 - 50
// FAIL = 0 - 34

if(marks >=0 && marks <=100){
    if(marks < 35){
        console.log("FAIL")
    }else if(marks >= 35 && marks <=50){
        console.log("GRADE D")
    }else if(marks > 50 && marks <= 60){
        console.log("GRADE C")
    }else if(marks > 60 && marks <75){
        console.log("GRADE B")
    }else{
        console.log("GRADE A")
    }
}else{
    console.log("Enter valid marks")
}

today = new Date()
console.log(today)
day = today.getDay()
// day = 100
console.log(day)
// sun mon tue wed thur fri sat 
// 0.   1.  2. 3.  4.    5.  6

switch (day){
    case 1:
        console.log("Monday")
        break
    case 2:
        console.log("Tuesday")
        break
    case 3:
        console.log("Wednesday")
        break
    case 4:
        console.log("Thursday")
        break
    case 5:
        console.log("Friday")
        break
    case 6:
        console.log("HOLIDAY")
        break
    case 0:
        console.log("HOLIDAY")
        break
    default:
        console.log("Invalid value")
}

// 2 *  1 = 2
// 2 *  2 = 4
// 2 *  3 = 6
// 2 *  4 = 8
// 2 *  5 = 10
// 2 *  6 = 12
// 2 *  7 = 14
// 2 *  8 = 16
// 2 *  9 = 18
// 2 * 10 = 20
num = 17 

// for(initilization; condition; increament / Decreament ){ }

for(let i = 1 ; i<= 10 ; i++){
   console.log(num ," * ", i ," = ", num * i )
}
// console.log(i)

// initization
// while(condition){
//     increament / decreament imp
// }

i = 1
while(i <= 10){
   console.log(num ," * ", i ," = ", num * i )
   i++
}

// class 100number of students find result => can use for 1 - 100 

// university 1000000 
// MERN  200 number of students result find rollNum start 7654 + 200

// do while 

// initiaation
// do{
//     block of code
//     increament decreament
// }while(condition)

rollNum = 7654
mern = 2
check1 = rollNum+mern
while(rollNum <= check1){
    console.log("REsult")
    rollNum++
}
dotNet = 1 
rNum = 9001
check2 = rNum+dotNet
while(rNum < check2){
    console.log("clgReusult")
    rNum++
}

rNum = 8000
do{
    console.log("******clgReusult")
    rNum++
}while(rNum < 100)

while(hallTicket){
    console.log("ENTRY")
}
// question solve 

do{
    question --
}while(question == 0)

pizza 
hun = 0
do{
    console.log("Eat one Slice")
    hun--
}while(hun == 0)