const numbers = [10, 15, 19, 40];
const check =(age)=>{
    return age>20;
}
const result = numbers.filter(check); 



console.log(result);


const x = 50;
const y = "50";

console.log(x == y);  // true
console.log(x === y); // false


const a = [1, 2, 3];
a.push(4);
console.log(a); // [1, 2, 3, 4]
a.pop();
console.log(a); // [1, 2, 3]