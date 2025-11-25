document.write("hello world!")
console.log("this is a statemnt")
console.warn("Warning")
console.error("Error")
let name1="jayce"
console.log(name1)
let salary = 34000
console.log(salary)
console.log(typeof(salary))
salary = 90000
console.log(salary)
const pi=3.14
var isvalid = false
console.log(isvalid)
isvalid=true
console.log(isvalid)
let myAge
console.log(myAge)
console.log(100+200)
console.log(100-200)
console.log(100*200)
console.log(100/200)
console.log(10%5) //modulus operator
console.log(5**2)  // exponent
let a=10
let b=20
let c
c = a+b
console.log(`sum of ${a} and ${b} is ${c}`)
c= a++
console.log(c)
let d = a++
console.log(d)
let x=5
// x=x+5
x+=5
console.log(x)
let y =6
// y=y/2
y/=2
console.log(y)
// logical operator
// AND ||
//OR &&
//NOT !
let flag1=true
let flag2=false
// comparison operator
console.log(flag1==flag2) // value comparison
console.log(flag1===flag2) // value and type comparison
console.log((flag1!=flag2) || (2<3))
console.log((flag1!=flag2) && (2<3))
// conditional statements

if (5>3){
    console.log("5 is greater than 3")
}
else  if(5==3){
    console.log("5 is equal to 3")
}
else{
    console.log("5 is lesser than 3")
}
let time = new Date().getHours()
console.log(time)
if (time<12){
    console.log("Good morning")
}
else if(time<=6){
    console.log("Good Evening")
}
else{
    console.log("Good night")
}
// loops
let sum = 0
for(let i=0;i<=10;i++){
    sum+=i
}
    console.log(sum)
    let m=1
    for(let i=1;i<=10;i++){
        m*=i
    }
    console.log(m)
    // reference types
    // objects
    let student={
        name:"Kesiya",
        age:20,
        hobby:"Music"
    }
    console.log(student)
    console.log(student.age)
    const dog={
        name:"pikku",
       age:1,
    } 
    console.log(dog)
    console.log(dog.age)
    function add(){
    let a = 10
    let b=20
    let c
    c = a+b
    console.log(`sum of ${a} and ${b} is ${c}`)
    }
add()
 function addnumbers(num1,num2){
    return num1+num2
 }
 let result = addnumbers(34,56)
 console.log(result)
 let seasons=["winter","rainy"]
 console.log(seasons)
console.log(seasons[1])git