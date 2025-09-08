// console.log('1'+ 1); //concatination
// console.log(1+1); //addition
// console.log('1'- 1); // if there is minus string will treated as number
// // console.log('1'* 10); 

// console.log('1'- 1);
// setTimeout(() => {
//     console.log(10);
    
// }, 1000);

// console.log(50);
// setTimeout(() => {
//     console.log(11);
    
// }, 900);


//hosting ==>In JavaScript, hoisting is the mechanism where variable and function declarations are moved to the top of their containing scope during the compilation phase, before the code is executed. It's important to understand that only the declaration is hoisted, not the assignment.

//1.Declaration Hoisting: The declaration var a; is hoisted to the top of the script. The JavaScript engine effectively rewrites the code to look like this:;
// var a
// a = 10;
// console.log(a);



a=10;
console.log(a);
var a;

// 2 .Assignment: The first line, a = 10;, assigns the value 10 to the variable a. At this point, the variable a has already been declared due to hoisting, so this is a valid assignment.

b=10;
console.log(b);
let b;