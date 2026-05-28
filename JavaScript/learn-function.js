// Normal function
// function sayHello() {
//   console.log("say Hi");
// }
// sayHello();

// function with an argument

function sum(a, b) {
  console.log("sum is:", a + b);
}
sum(5, 10);

// function with return value
function summ(a, b) {
  return a + b;
}
let sumvalue = summ(5, 10);
console.log("result:", sumvalue);

// function Expression
let sayHello = function () {
  console.log("say hi");
};
sayHello();

// function Expression with argument
let add = function (a, b) {
  console.log("sum is:", a + b);
};
add(5, 12);

//function Expression with retern value

let addvalue = function (a, b) {
  return a + b;
};
let addition = addvalue(5, 12);
console.log("added value is:", addition);



