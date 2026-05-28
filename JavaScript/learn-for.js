//for of
// array
let arr = [1, 2, 3, 4];

for (let val of arr) {
  console.log(val);
}
// string
let str = "Bangalore";

for (let char of str) {
  console.log(char);
}

// for in

let obj = {
  Name: "David",
  age: "20",
  city: "bangalore",
};

for (let key in obj) {
  console.log(key + " " + obj[key]);
}

// program to find frequency of a character
let city = "Prashanth";
let freq = {};

for (let char of city) {
  freq[char] = (freq[char] || 0) + 1;
}
console.log(freq);
