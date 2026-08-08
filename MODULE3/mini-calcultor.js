//THIS IS MODULE3 MINI_CALCULATOR PROJECT BUILT USING FUNCTIONS 
function add(a, b){
    return a + b
}
function subtract(a, b){
    return a - b
}
function multiply(a, b){
    return a * b
} 
function divide(a, b){
    if (b === 0){
        return "Cannot divide by zero"
    } else{
        return a / b
    }
}
//SWITCH OPERATION To collect and add numbers
function calculate(a, b, operation){
    switch(operation){
        case "add":
            return add(a, b)
        case "subtract":
            return subtract(a, b)
        case "multiply":
            return multiply(a, b)
        case "divide":
            return divide(a, b)
        default:
            return "Invalid operator"
    }
}
console.log(calculate(2, 4, "square"))
console.log(calculate(10, 5, "add"));
console.log(calculate(10, 5, "subtract"));
console.log(calculate(10, 5, "multiply"));
console.log(calculate(10, 5, "divide"));
console.log(calculate(10, 0, "divide"));
console.log(calculate(10, 5, "modulus"));
