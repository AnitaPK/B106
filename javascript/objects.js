const student = {
    first_name:"Amit",
    last_name:"Shah",
    age:20,
    is_student:true,
    subjects:["Math","English","Science"],
    getFullName:function (){
        // console.log("Hello")
        return this.first_name + " "+ this.last_name
    }
}
console.log(typeof student)
console.log(student)
console.log(student.first_name)
student.contact_number = "12345678990"
console.log(student)
student.age = 21
console.log(student)
// delete student.first_name

console.log(student.getFullName())

student.subjects.push("Javascript")
student.subjects.map(v=>console.log(v))

// JSON => 
// `{
//     "name":"Rahul",
//     "Email":"rahul@gmail.com"
// }`
let strStudent = JSON.stringify(student)
console.log(strStudent)
console.log(typeof strStudent)


studentReverse = JSON.parse(strStudent)
console.log(studentReverse)
console.log(typeof studentReverse)

console.log(Object.keys(student))
console.log(Object.values(student))
console.log(Object.entries(student))

for (key in student){
    console.log(key)
    console.log(student[key])
}