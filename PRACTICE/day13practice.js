// DAY 13 is on OBJECTS
// exercise 1 & 2 & 3
let car = {brand: "BMW", 
    model: "3series",
    year: "2030" }
console.log(JSON.stringify(car))
car.color = "White"
car.year = "2026"
delete car.model
console.log(car.brand)
console.log(car["model"])
console.log(car)

// Methods exercise
let person = {firstName : "Kyenshak", 
    lastName : "Dauda",
    fullName: function(){
        return `${this.firstName} ${this.lastName}`
    }}
    console.log(person.fullName())

// Nested object
let company = {name : "KyenDave Tech", 
    address:{city: "Abuja", 
        country : "Nigeria"}
    }
    console.log(company.address.city)

//Bracket with variables
let user = {
  username: "kyendave100",
  role: "student"
};
let field = "role"
console.log(user[field])

//Hard
let students = [
  { name: "Musa", score: 85 },
  { name: "Grace", score: 92 },
  { name: "Tunde", score: 67 }
];
for(let student of students){
    console.log(`${student.name} scored ${student.score}`)
}

// exercise 9
function getAverageScore(students) {
  let total = 0;
  for(let student of students){
    total += student.score
  }
  
  let average = total / students.length;
  return average;
}
console.log(getAverageScore(students))

// Exercise 10
function findStudentByName(students, name) {
  for (let student of students) {
    if(student.name === name){
        return student;
    }
  }
}
console.log(JSON.stringify(findStudentByName(students, "Grace")));
console.log(findStudentByName(students, "Musa"));

//Exercise 13
function addStudent(students, name, score){
  let newStudent = {name, score}
  students.push(newStudent)
  console.log(`${name} added with score ${score}`)
  return students;
}
console.log(addStudent(students, "Ibrahim", 78));
console.log(students);