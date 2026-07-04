// write the progrm to check weather odd or even 


let n = 8; 
if (n % 2 == 0) {
    console.log("Even");
} else {
    console.log("Odd");
}


//find the largest among three numbers.. 

let a = 10;
let b = 20;
let c = 15;

if(a>b & a>c){
    console.log("Largest number is "+ a);

}
else if(b>c) {
    console.log("Largest number is "+ b);

}
else {
    console.log("Largest number is "+ c);
}

// Print multiplication table of 5 

for (let i = 1; i <= 10; i++) {
    console.log("5 x " + i + " = " + (5 * i));
}

// calculate the sum of all the numbrs in an array 

let arr = [1 ,2 ,3, 4, 5 ];
let sum = 0;
for(let i =0; i < arr.length; i++){
    sum += arr[i];
   
} console.log("The largest number in the array is : " +sum);


// find the largest number of the array 
let arr1 = [20,100,200,30000,34000];
let largest = arr1[0];
for(let i=1; i <arr1.length; i++){
    if( arr1[i]>largest){
        largest = arr1[i];
    }
}
console.log("The largest array number is " +largest);
// create a student Object and display its clientInformation.canShare(name,age,faculty,sememeter)
let student = {
    name: "Babin Ghimire "
    , age: 20,
    faculty: "Science and Technology",
    semester: 4
}
console.log("Name of the Student is :"+ student.name );
console.log("Age :"+student.age);
console.log("Faculty:"+student.faculty);
console.log("Semester:"+student.semester);

// create s funcation that returns the factorial of a numbers
function factorial(num) {
    if (num === 0 || num === 1) {
        return 1;
    } else {
        return num * factorial(num - 1);
    }
}
let num = 3;
console.log("The factorial of " + num + " = " + factorial(num));

// Function to count even numbers in an array
function countEvenNumbers(arr) {
    let count = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 === 0) {
            count++;
        }
    }
    return count;
}
let numbers = [1, 2, 3, 4, 5, 6, 8];
console.log("Number of even numbers = " + countEvenNumbers(numbers));