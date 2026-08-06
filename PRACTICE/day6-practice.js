console.log("it works!")
//exercise1
let age = 18;
let hasAdult = false;
if (age >= 17){
    console.log ("Can Watch")
} else {
    if (hasAdult) {
        console.log("Can watch")
    }
    else {
        console.log("Cannot watch")
    }
}
// Exercise2 (Tenary operators)
let score = 85;
let result = score >= 60 ? "Pass" : "Fail";
console.log(result)

//Exercise3 (switch)
let month = 7;
let monthName;

switch (month) {
  case 1:
  case 3:
  case 5:
  case 7:
  case 8:
  case 10:
  case 12:
    monthName = "31 days";
    break;
  case 4:
  case 6:
  case 9:
  case 11:
    monthName = "30 days";
    break;
  case 2:
    monthName = "28 days";
    break;
  default:
    monthName = "Invalid month";
}

console.log(monthName);
// EXERCISE (LOGIN CHECKER)
let username = "Admin"
let password = "1234"
let attemptTime = 0
if (username == ''){
    console.log("Enter a Username")
} else{ 
    if (password == '') {
        console.log("Enter a Password")
    } else {
        if (attemptTime >= 3) {
            console.log("Account Locked")
        } else {
            if (username === "Admin" && password === "1234"){
                console.log("Welcome, Admin!")
            } else{
                console.log("Invalid credentials")
            }
        }

    }
    
}


