// finding factorial of a number

// 5*4*3*2*1
s = 5;
function fact(num) {
  if (num == 0) {
    return i;
  }
  let fact = 1;

  for (let i = 1; i <= num; i++) {
    fact = fact * i;
  }
  return fact;
}
let op = fact(s);
console.log("Factorial ", op);
