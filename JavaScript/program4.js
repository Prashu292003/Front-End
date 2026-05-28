// check for palindrome
// please write a function
let word = "pip";

function isPalindrome(str) {
  let rev = str.split("").reverse().join("");
  console.log("rev value", rev);
  return rev == word;
}
console.log("output", isPalindrome(word));

//
let words = "12321";
function isPalindrome(str) {
  let words = "12321";
  let rev = str.split("").reverse().join("");
  console.log("rev value", rev);
  return rev == words;
}
console.log("output", isPalindrome(words));
