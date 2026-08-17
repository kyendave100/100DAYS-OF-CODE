// MODULE5 DAY 10 LOOPS
console.log("This is day 10 practice")
//exercise1
for(let i = 1; i < 6; i += 1){
    console.log(i)
}
// exercise 3
let i = 1
while (i <= 5){
    console.log(i)
    i += 1;
    
}
//exercise 3
let fruits = ["apple", "banana", "cherry", "pawpaw", "Mango"]; 
for (let i = 0; i < fruits.length; i += 1){
    console.log(fruits[i])
}
//exercise 5
let total = 0;

for (let i = 1; i <= 10; i++) {
  total = total + i
}

console.log(total)

// exercise 6
for(let x = 1; x <=20; x++){
    if(x % 2 === 0) {
       console.log(x)
    }
    
}

// exercise 7
let attempt = 0
while(attempt < 5){
    console.log(`${attempt} attempts`)
    attempt += 1
}

//exercise 8
function countEvens(arr) {
  let count = 0;
  
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      count +=1
    }
  }
  
  return count;
}
console.log(countEvens([1, 2, 3, 4, 5, 6]));

//exercise 9
function findLargest(arr) {
  let largest = arr[0];
  for( let i = 1; i < arr.length; i++){
  if (arr[i] > largest){
    largest = arr[i];
  }
  }
  return largest;
}
console.log(findLargest([5, 12, 3, 47, 8]));
console.log(findLargest([100, 2, 3, 400, 1]));

// exercise 11
for (let x = 1; x <= 100; x++) {
  if (x % 7 === 0) {
    console.log(x);
    break;
  }
}

// exercise 12
for(let i = 1; i <= 10; i++){
    if(i % 3 === 0){
        continue
    }
        console.log(i)
    
}
// exercise 13
for (let i = 1; i <= 2; i++) {
  for (let j = 1; j <= 3; j++) {
    console.log(i, j);
  }
}
// nested loops
for (let row = 1; row <= 3; row++) {
  console.log("Row:", row);
  
  for (let col = 1; col <= 3; col++) {
    console.log("  Column:", col);
  }
}
for (let row = 1; row <= 3; row++) {
  for (let col = 1; col <= 3; col++) {
    console.log(`${row} x ${col} = ${row * col}`);
  }
}

// star pattern
for (let row = 1; row <= 8; row++) {
  let line = "";
  for (let col = 1; col <= row; col++) {
    line += "*";
  }
  console.log(line);
}
// multiplication table
for(let i = 1; i <= 100; i++){
    console.log(`5 x ${i} = ${5 * i}`)
}