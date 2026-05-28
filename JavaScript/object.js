// Object
let transaction = {
  upiId: " 97198726@ybl",
  mobile: 8716545678,
};

console.log(transaction.upiId);
console.log(transaction["upiId"]);

transaction["account"] = "SBI";
console.log(transaction);

// object Methods

console.log(Object.keys(transaction));
console.log(Object.values(transaction));

// assigning object or updating the object
let obj1 = {
  name: "David",
  age: 20,
};

let obj2 = {
  name: "johnson",
  city: "Bangalore",
};

Object.assign(obj1, obj2);
console.log(obj1);

// array of objects

let transactions = [
  { upi: "a", number: "123", status: "success" },
  { upi: "b", number: "456", status: "Failure" },
  { upi: "c", number: "567", status: "Failure" },
  { upi: "d", number: "987", status: "success" },
];

console.log(transactions.length);
let newArr = [];
for (let i = 0; i < transactions.length; i++) {
  console.log("value is:", transactions[i].status);
  if (transactions[i].status == "Failure") {
    newArr.push(transactions[i]);
  }
}
console.log(newArr);
