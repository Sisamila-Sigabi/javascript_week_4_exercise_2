let globalCount = 0;

function localScopeExample() {
  let localCount = 10; // local variable
  console.log("Inside localScopeExample, localCount =", localCount);
  console.log("Inside localScopeExample, globalCount =", globalCount);
}

function modifyVariables() {
  globalCount += 1; // modifies global variable
  let localCount = 5; // local variable only exists here
  console.log("Inside modifyVariables, globalCount =", globalCount);
  console.log("Inside modifyVariables, localCount =", localCount);
}

function Student(name, age, course) {
  this.name = name;
  this.age = age;
  this.course = course;

  this.introduce = function () {
    return `Hi, I'm ${this.name}, ${this.age} years old, studying ${this.course}.`;
  };
}

let student1 = new Student("Alice", 20, "Web Development");
let student2 = new Student("Bob", 22, "Data Science");
let student3 = new Student("Charlie", 19, "Cybersecurity");

let store = {
  name: "My Store",
  location: {
    city: "Cape Town",
    country: "South Africa",
  },
  products: {
    electronics: ["Laptop", "Phone", "Tablet"],
    clothing: ["Shirt", "Jeans", "Jacket"],
  },
};

console.log("=== Scope Demo ===");
localScopeExample();
modifyVariables();

console.log("\n=== Students ===");
console.log(student1.introduce());
console.log(student2.introduce());
console.log(student3.introduce());

console.log("\n=== Store Object ===");
console.log("Store name:", store.name);
console.log("Store location:", store.location.city, store.location.country);
console.log("Electronics:", store.products.electronics);
console.log("Clothing:", store.products.clothing);
