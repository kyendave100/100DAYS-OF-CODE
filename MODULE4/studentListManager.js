//STUDENTS LIST MANAGER MINI-PROJECT
function addStudent(students, name){
    students.push(name)
    console.log(`${name} has been added to the class`)

    return students;
}
function removeStudent(students, name){
    if (students.includes(name)){
        students.indexOf(name)
        students.splice(students.indexOf(name), 1)
        console.log(`${name} has been removed from the class`)
    } else{
        console.log(`${name} is not in the class`)
    }
    return students;
}
function checkStudent(students, name){
    return (students.includes(name))
}
function findStudentPosition(students, name){
    return (students.indexOf(name))
}
function updateStudentName(students, oldName, newName){
    let position = students.indexOf(oldName)
    students[position] = newName
    console.log(`${oldName} has been replaced with ${newName}`)

    return students
}
function countStudents(students){
    return (students.length)
}

let students = ["Musa", "Grace", "Tunde"];

console.log(addStudent(students, "Amaka"));
console.log(checkStudent(students, "Grace"));
console.log(findStudentPosition(students, "Tunde"));
console.log(updateStudentName(students, "Musa", "Musa Bello"));
console.log(removeStudent(students, "Grace"));
console.log(countStudents(students));
console.log(students);