// STUDENTPROFILESYSTEM
let students = [
  {
    name: "Kyenshak Dauda",
    phone: "08012345678",
    email: "kyendave100@example.com",
    gender: "Male",
    dob: "2003-05-14",
    address: { city: "Jos", state: "Plateau" },
    academics: { level: "400", gpa: 4.2, courses: ["CYB 322", "CYB 323"] }
  },
  {
    name: "Amaka Obi",
    phone: "08098765432",
    email: "amaka@example.com",
    gender: "Female",
    dob: "2002-11-03",
    address: { city: "Enugu", state: "Enugu" },
    academics: { level: "300", gpa: 3.8, courses: ["CSC 301", "CSC 325"] }
  }
];
function addStudent(students, studentObj){
    students.push(studentObj)
    console.log(`${studentObj.name} added to the system`)
    return students;
}
function findStudentByName(students, name){
    for(let student of students){
        if(student.name === name){
            return student;
        }
    }
}
function updateGPA(students, name, newGPA) {
  let student = findStudentByName(students, name);
  
  if (student) {
    student.academics.gpa = newGPA;
    console.log(`${name}'s GPA updated to ${newGPA}`);
  } else {
    console.log(`${name} not found`);
  }
  
  return students;
}
console.log(updateGPA(students, "Kyenshak Dauda", 4.5));

function addCourse(students, name, course) {
  let student = findStudentByName(students, name);
  
  if (student) {
    if (student.academics.courses.includes(course)) {
      console.log(`${course} is already added for ${name}`);
    } else {
      student.academics.courses.push(course);
      console.log(`${course} added for ${name}`);
    }
  } else {
    console.log(`${name} not found`);
  }
  
  return students;
}
console.log(addCourse(students, "Kyenshak Dauda", "CYB 324"));

function removeCourse(students, name, course){
    let student = findStudentByName(students, name)

    if(student){
        if(student.academics.courses.includes(course)){
            student.academics.courses.splice(student.academics.courses.indexOf(course),1)
            console.log(`${course} has been removed from course for ${name}`)
        }
        else{
            console.log(`${course} not found for ${name}`)
        }
    }
    else{
        console.log(`${name} not found`)
    }
        return students;
    }
console.log(removeCourse(students, "Kyenshak Dauda", "CYB 322"));
console.log(removeCourse(students, "Kyenshak Dauda", "MTH 999")); 
console.log(removeCourse(students, "Nobody", "CYB 322")); 

function displayProfile(student) {
  console.log(`Name: ${student.name}`);
  console.log(`Level: ${student.academics.level}`);
  console.log(`GPA: ${student.academics.gpa}`);
  console.log(`Courses: ${student.academics.courses.join(", ")}`);
  console.log(`City: ${student.address.city}`);
}
displayProfile(students[0]);
displayProfile(students[1])
