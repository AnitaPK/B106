// declare 
// name email phone , address city 

name = ''
userName = ""
user_email = ``

console.log(typeof(name))
console.log(typeof userName)

//properties 
str = "Wisdom Sprouts"
console.log(str.length)

// methods of string 

// Accessing Characters
console.log(str.charAt(0))
user_name = 'rahul'
// RAHUL 
// Rahul 
console.log(str.charAt(0))

console.log("----------Concatenation---------")
// Concatenation
fName = "Rahul"
lName = "Patil"
fullName = fName +" "+ lName
console.log(fullName)
f_name = fName.concat(" ",lName)
console.log(f_name)


msg = `${fName} Welcome to JS World`
console.log(msg)


// Case Conversion
// .toUpperCase() and .toLowerCase().

console.log(msg.toUpperCase())
console.log(msg.toLowerCase())

console.log("========Trimming Strings========")
// Trimming Strings
// .trim(), .trimStart(), .trimEnd().
phone = "       1234567899                        "
console.log(phone)
console.log(phone.length)
console.log(phone.trim())
console.log(phone.trim().length)
console.log(phone.trimStart().length)
console.log(phone.trimEnd().length)


// Replacing Substrings
// .replace() and .replaceAll().
quote = "Learning Javascript is Fun. Fun and Easy to Learn javascript"
console.log(quote)

q1 = quote.replace("Javascript", "ReactJS")
console.log(q1)

q2 = quote.replaceAll(/javascript/gi,"ReactJS")
console.log(q2)

quote.replaceAll(/javascript/gi,"ReactJS")
console.log(quote)


// Extracting Substrings
// .slice(), .substring(), .substr() 

sub_quote = quote.slice(0, 8)
console.log(sub_quote)

subSTR = quote.substring(0, 20)
console.log(subSTR)

console.log("=========Searching Strings===========")
// Searching Strings
// .indexOf(), .lastIndexOf(), .includes(), .startsWith(), .endsWith().

isAvailable = quote.includes("Funnnn")
console.log(isAvailable)

isStartWithLearn = quote.startsWith("Learn")
console.log(isStartWithLearn)

endsWithScript = quote.endsWith("script")
console.log(endsWithScript)

indexOfLearn = quote.indexOf("Learn")
console.log(indexOfLearn)

lastIndexLearn = quote.lastIndexOf("Learn")
console.log(lastIndexLearn)



// Splitting Strings
// .split() 
num = "0123456789"
numArray = num.split("")
console.log(numArray)

lists = "Apple Banana Mango"
fruitsArray = lists.split(" ")
console.log(fruitsArray)