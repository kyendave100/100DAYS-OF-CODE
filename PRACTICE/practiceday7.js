//Day 7 practice
console.log("Day 7 Module3 practice")
//Basic declaration
function sayGoodMorning(){
    console.log("Good Morning!")
}
sayGoodMorning();
//Exercise2
function introduce(name){
    console.log(`My name is ${name}`)
}
introduce("Kyenshak");
//Exercise3
function double(num){
   return num * 2;
}
console.log(double(100));
//exercise4
function multiply(a, b) {
   a * b;
}

let resultt = multiply(4, 5);
console.log(resultt); // it prints undefined unless return is added in the function
//medium exercise5
function calculateArea(a, b){
    return a * b
}
let result1 = calculateArea(23, 7)
console.log(result1)
//exercise6
const subtract = function(a, b){
    return a-b
}
let minus = subtract(9, 2)
console.log(minus)
//exercise7
const square = (num) =>{
    return num * num
} 
console.log(square(17))
// exercise8
function greetUser(userName = 'Guest'){
    console.log(`Welcome, ${userName}!`)
}
greetUser()
greetUser("Claude AI")
// predict
let count = 10;

function increase() {
  let count = 5;
  count = count + 1;
  console.log(count);
}

increase();
console.log(count);
//exercise 10
function isEven(c){
    return c % 2 === 0;
}
let result2 = isEven(15)
console.log(result2) 
if (result2){
    console.log("Even")
}
else{
    console.log("Odd")
}
// grade checker
function checkGrade(score){
    if (score >= 70){
        return "A"
    } else{
        if (score >= 60 && score < 70){
            return "B"
        } else{
            if (score >= 50 && score < 60){
                return "C"
            } else{
                if (score >= 45 && score < 50){
                    return "D"
                } else{
                    if (score >= 40 && score <45){
                        return "E"
                    }else{
                        return "F"
                    }
                }
            }
        }
    }
} 
console.log(checkGrade(50))
// Real world business shipping
function calculateShipping(weight, isExpress = false){
   let cost = weight * 2;
   if (isExpress) {
    cost += 10
    return cost
   } else{
    return cost 
   }
}
console.log(calculateShipping(5,))
console.log(calculateShipping(5, true))
console.log(calculateShipping(10, true))

console.log(10/0)