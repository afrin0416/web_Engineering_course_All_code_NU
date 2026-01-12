// Simple Fibonacci series in JavaScript

let n = 10;         // number of terms
let a = 0, b = 1;   // first two terms

console.log(a);     // print first term
console.log(b);     // print second term

for (let i = 3; i <= n; i++) {
  let c = a + b;
  console.log(c);   // print next term
  a = b;
  b = c;
}
