// let str = "*";

// console.log(str.repeat(1));
// console.log(str.repeat(2));
// console.log(str.repeat(3));
// console.log(str.repeat(4));
// console.log(str.repeat(3));
// console.log(str.repeat(2));
// console.log(str.repeat(1));

let num = 4;

for (let i = 1; i <= num; i++) {
  let str = "* ";
  console.log(str.repeat(i));
}
for (let i = num - 1; i >= 1; i--) {
  let str = "* ";
  console.log(str.repeat(i));
}

//space
for (let i = 1; i <= num; i++) {
  let str = "*";
  let space = " ";
  console.log(space.repeat(num - i) + str.repeat(i));
}

//concat
let city1 = "Dharwad";
let city2 = "hubbli";
console.log(city1 + " " + city2);
console.log(city1.concat(" ", city2));

let para = "i live in bangalore";

console.log(para.includes("live"));
console.log(para.indexOf("in"));

// split
console.log(para.split("  ").join("  "));
// console.log(para.split("   "));
console.log(para.split(""));

// to check repeated char
let p = "i live in bangalore";
let newvalue = para.split("");
let count = 0;
for (let i = 0; i <= newvalue.length; i++) {
  if (newvalue[i] == "i") {
    count++;
  }
}
console.log("E occurance :", count);


