// array 

// list 
// first In last out 
// last in first out LIFO

// queue 
// first In first Put FIFO 

student1 = "Rahul"
student2 = "Abhishek"
student3 = "Pooja"
students = ["Rahul", "Abhishek","Pooja"]
studentArray = new Array()
console.log(typeof students)
console.log(typeof studentArray)

// push(), Unshift()
console.log(students)
students.push("Virat")
console.log(students)
students.unshift("Mahendra")
console.log(students)

// pop(), shift()
// students.pop()
// console.log(students)
// students.shift()
// console.log(students)

// slice(), 
// splice() add new elements and to remove elements
subArray = students.slice(0, 3)
console.log(subArray)

students.splice(2, 0, "Rohit", "Abhijeet")
console.log(students)
students.splice(5, 2)
console.log(students)

lenArray = students.length
console.log(lenArray)

for(let i = 0; i < lenArray; i++){
    console.log(i, "Index number")
    console.log(students[i])
}

// for in.  for of 
for (index in students){
    console.log(index)
    console.log(students[index])
}
for (value of students){
    console.log(value)
}

// indexOf(), includes(), 
indexOfPooja = students.indexOf("Pooja")
console.log(indexOfPooja)
indexOfRahul = students.indexOf("Rahul")
console.log(indexOfRahul)

isPooja = students.includes("Pooja")
console.log(isPooja)
isMahendra = students.includes("Mahendra")
console.log(isMahendra)

// forEach(), map(),

students.forEach((Value, Index)=>{
    console.log(Value)
})

students.map((v,i)=>{
    // console.log(v,i)
    console.log(v.toUpperCase())
})
// sort(), concat(),
sortedStudents = students.sort()
console.log(sortedStudents)
numArray = [1,5,4,6,9,3,8,2]
console.log(numArray.sort())

numArray2 = [4,7,10]
console.log(numArray.concat(numArray2, 11,12).sort()) // correct it


// find(), 
mahen = students.find((v,i)=> v == "Mahendra")
console.log(mahen)

// filter(),
evenArray = [] 
for(let i =0; i<numArray.length; i++){
    if(numArray[i] % 2 ==0){
        evenArray.push(numArray[i])
    }
}
console.log(evenArray)
oddArray = []
for(i=0; i<numArray.length; i++){
    if(numArray[i] % 2 != 0){
        oddArray.push(numArray[i])
    }
}
console.log(oddArray)
evenNumArr = numArray.filter((v)=> v % 2 == 0)
console.log(evenNumArr)

nArray = [12,15,43,25,27,65,60,75,54]
divisibleBy5 = nArray.filter((v)=> v % 5 == 0) 
console.log(divisibleBy5)

// some(), every(), 
isSomeNumbersEven = numArray.some((v,i)=> v % 2 == 0)
console.log(isSomeNumbersEven)
isAllEven = numArray.every((v,i)=> v % 2 == 0)
console.log(isAllEven)

// reduce(), 
sumNum = 0
for(i=0; i<numArray.length;i++){
    sumNum += numArray[i]
}
console.log(sumNum)

sNum = numArray.reduce((s,v,i)=>{
    s += v
    return s
},0)
console.log(sNum)
