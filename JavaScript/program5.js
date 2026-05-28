function isAnagram(str1, str2) {
  let value1 = str1.split("").sort().join("");
  let value2 = str2.split("").sort().join("");

  return value1 == value2;
}
let op = isAnagram("abc", "bac");
console.log("value", op);

// removing duplicates

let arr = [1, 2, 2, 3, 4, 5, 5, 5];

let removeduplicate = [];

for (let i = 0; i < arr.length; i++) {
  if (removeduplicate.indexOf(arr[i]) == -1) {
    removeduplicate.push(arr[i]);
  }
}
console.log(removeduplicate);

// function
let ar = [1, 2, 2, 3, 4, 5, 5, 5];
function printuniq(ar) {
  let removeduplicates = [];

  for (let i = 0; i < ar.length; i++) {
    if (removeduplicates.indexOf(ar[i]) == -1) {
      removeduplicates.push(ar[i]);
    }
  }
  return removeduplicates;
}
let uniqvalue = printuniq(arr);
console.log(uniqvalue);
