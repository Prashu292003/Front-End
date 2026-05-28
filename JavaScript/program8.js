// program to find frequency of a character
let city = "Prashanth";
let freq = {};

for (let char of city) {
  freq[char] = (freq[char] || 0) + 1;
}
console.log(freq);
