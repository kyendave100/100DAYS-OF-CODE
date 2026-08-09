//This id day9 practice
console.log("Day 9")
//exercise1
let colors = ["red", "brown", "pink", "purple"];
console.log(colors);
console.log(colors[colors.length -1]);
console.log(colors[0]);
// exercise 2
let colors1 = ["red", "brown", "pink", "purple"];
console.log(JSON.stringify(colors))
colors[2] = "turquoise"
console.log(colors)
//Exercise 3
let numbers = [1, 2, 3];
console.log(numbers)
numbers.push(4)
console.log(numbers)
numbers.pop()
console.log(numbers)

//exercise 5
let queue = ["Alice", "Bob", "Charlie"];
console.log(queue)
queue.shift()
console.log(queue)
queue.unshift("Dave")
console.log(queue)
// exercise 6
let inventory = ["laptop", "mouse", "keyboard", "monitor"];
console.log(inventory.includes("mouse"))
console.log(inventory.indexOf("keyboard"))
if (inventory.indexOf("printer") == -1)
    console.log("Item not found")

// exercise 7
let months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
let q1 = months.slice(0, 3)
console.log(q1)
console.log(months)
// exercise 8
let tasks = ["Wake up", "Brush teeth", "Go to work"];
tasks.splice(2, 0, "Eat Breakfast")
console.log(tasks)

// exercise 9 FUNCTIONS + ARRAYS
function findLargest(numbers) {
  let largest = numbers[0];
  
  if (numbers[1] > largest){
    largest = numbers[1]
  } 
  if (numbers[2] > largest){
    largest = numbers[2]
  } 
  if (numbers[3] > largest){
    largest = numbers[3]
    } 
  if (numbers[4] > largest){
    largest = numbers [4]
  }
  return largest;
    }
console.log(findLargest([5, 12, 3, 47, 8]))
    
// exercise 10
let makeUp = ["cream", "blush", "concealer", "powder", "brush"]
function isInStock(makeUp, itemName){
    return makeUp.includes(itemName)
}
console.log(isInStock(makeUp, "mascara"))
console.log(isInStock(makeUp, "cream"))
console.log(isInStock(makeUp, "brush"))
console.log(isInStock(makeUp, "lipstick"))

// Real World
function addToCart(cart, item){
    if(cart.includes(item)){
        console.log(`${item} is already in your cart`)
    } else {
        cart.push(item)
        console.log(`${item}  added to cart`)
    }
    return cart;
}
let cart = ["groceries", "toiletries", "rice", "drinks"]
console.log(addToCart(cart, "Indomie"))
console.log(addToCart(cart, "drinks"))
console.log(addToCart(cart, "alcohol"))
console.log(addToCart(cart, "groceries"))
console.log(cart)
