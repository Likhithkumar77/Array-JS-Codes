let students = ["Rahul", "Anil", "Kiran"];

console.log("Original Array:");
console.log(students);

students.push("ishan");
students.shift();

console.log("Updated Array:");
console.log(students);

students.forEach(student => {
    console.log("Student:", student);
});

//Find sum of all numbers
let numbers = [10, 20, 30, 40, 50];
let sum = 0;
for (let i = 0; i < numbers.length; i++) {
    sum = sum + numbers[i];
}
console.log("Sum =", sum);


//indexOf():
let fruits = ["apple", "banana", "mango", "orange"];
let results = fruits.indexOf("mango");
console.log(results);


//includes():
let studentss = ["Rio", "Anjali", "sai", "Iyan"];
let result = studentss.includes("Kiran");
console.log(result);


//splice():
//Add Elements Using splice()
let colors = ["red", "blue", "green"];
colors.splice(1, 0, "yellow");
console.log(colors);

//Replace Elements Using splice()
let animals = ["cat", "dog", "rabbit"];
animals.splice(1, 1, "lion");
console.log(animals);

//Remove Elements Using splice()
let fruitse = ["apple", "banana", "mango", "orange"];
fruits.splice(1, 1);
console.log(fruitse);


//Concatenation concat():
let array1 = [1, 2, 3];
let array2 = [4, 5, 6];
let resulted = array1.concat(array2);
console.log(resulted);