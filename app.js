// q1
let student = {
    name: "Ali",
    age: 20,
    major: "Computer Science",
    grade: "A"
};

console.log(student.name);
console.log(student.age);
console.log(student.major);
console.log(student.grade);

// q2
let car = {
    brand: "Toyota",
    model: "Corolla",
    color: "Blue",
    year: 2023
};

console.log("Brand: " + car.brand);
console.log("Model: " + car.model);

// q3
let book = {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    pages: 180,
    genre: "Fiction"
};

console.log("Title: " + book["title"]);
console.log("Author: " + book["author"]);

// q4

let student4 = {
    name: "Ali",
    age: 20,
    major: "Computer Science",
    grade: "B"
};

student.age = 21;
student.grade = "A";

console.log("Name: " + student.name);
console.log("Age: " + student.age);
console.log("Major: " + student.major);
console.log("Grade: " + student.grade);

// q5

let customer = {
    name: "Hodan",
    phone: "0612345678",
    city: "Mogadishu"
};

customer["city"] = "Hargeisa";

console.log("Name: " + customer.name);
console.log("Phone: " + customer.phone);
console.log("City: " + customer["city"]);

// q6

let student6 = {
    name: "Amina",
    major: "Data Science"
};

student6.nationality = "Somali";
student6["phoneNumber"] = "0615555555";

console.log("Name: " + student6.name);
console.log("Major: " + student6.major);
console.log("Nationality: " + student6.nationality);
console.log("Phone Number: " + student6["phoneNumber"]);

// q7

let student7 = {
    name: "Ahmed",
    age: 22,
    major: "Information Technology",

    greet: function() {
        console.log("Hello, my name is " + this.name);
    }
};

student7.greet();

// Q8

let bankAccount = {
    holderName: "Mohamed",
    balance: 2500,

    showBalance: function() {
        console.log("Holder Name: " + this.holderName);
        console.log("Balance: " + this.balance);
    }
};

bankAccount.showBalance();

// Q9

let product9 = {
    name: "Laptop",
    price: 750,
    quantity: 10,

    calculateTotal: function() {
        return this.price * this.quantity;
    }
};

console.log("Product: " + product9.name);
console.log("Total: " + product9.calculateTotal());

// Q10

let employee10 = {
    name: "Fatima",
    position: "Developer",
    department: "IT",
    salary: 900
};

for (let key in employee10) {
    console.log(key + ": " + employee10[key]);
}
// Q11

let student11 = {
    name: "Hassan",
    age: 21,
    major: "Computer Science",
    grade: "A"
};

console.log(Object.keys(student11));

// Q12

let student12 = {
    name: "Maryan",
    age: 20,
    major: "Data Science",
    grade: "B"
};

console.log(Object.values(student12));

// Q13

let product13 = {
    name: "Phone",
    price: 350,
    category: "Electronics",
    stock: 20
};

console.log(Object.entries(product13));

// Q14

let student14 = {
    name: "Ahmed",
    age: 21,
    major: "Computer Science",
    courses: ["JavaScript", "Python", "SQL"]
};

console.log("Student Name: " + student14.name);
console.log("Courses: " + student14.courses);

// Q15

let employee15 = {
    name: "Hodan",
    position: "Data Analyst",
    skills: ["Python", "SQL", "Excel", "Power BI"]
};

console.log("Employee Name: " + employee15.name);
console.log("Position: " + employee15.position);
console.log("Skills: " + employee15.skills);

// Q16

let restaurant16 = {
    name: "Hodan Restaurant",
    location: "Mogadishu",
    menu: ["Rice", "Pasta", "Chicken", "Fish"]
};

console.log("Restaurant Name: " + restaurant16.name);
console.log("First Menu Item: " + restaurant16.menu[0]);
console.log("Last Menu Item: " + restaurant16.menu[3]);

// Q17

let student17 = {
    name: "Amina",
    courses: ["Statistics", "Python", "Machine Learning", "Database"]
};

student17.courses.push("NLP");
student17.courses[3] = "SQL";

console.log("Student Name: " + student17.name);
console.log("Updated Courses: " + student17.courses);

// Q18

let student18 = {
    name: "Abdullahi",
    address: {
        city: "Mogadishu",
        district: "Hodan",
        street: "Makaar"
    }
};

console.log("Student Name: " + student18.name);
console.log("City: " + student18.address.city);

// Q19

let customer19 = {
    name: "Khadra",
    account: {
        accountNumber: "ACC5001",
        accountType: "Savings",
        balance: 3200
    }
};

console.log("Customer Name: " + customer19.name);
console.log("Account Balance: " + customer19.account.balance);

// Q20

let employee20 = {
    name: "Hassan",
    position: "IT Manager",
    contact: {
        phone: "0611122334",
        email: "hassan@company.com"
    }
};

employee20.contact.phone = "0619999999";

console.log("Employee Name: " + employee20.name);
console.log("Updated Phone: " + employee20.contact.phone);
console.log("Email: " + employee20.contact.email);

// Q21

let student21 = {
    name: "Mohamed",
    studentId: "S001",
    courses: ["JavaScript", "Database", "Networking"],
    address: {
        city: "Mogadishu",
        district: "Wadajir"
    }
};

console.log("Student Name: " + student21.name);
console.log("Second Course: " + student21.courses[1]);
console.log("City: " + student21.address.city);

// Q22

let product22 = {
    name: "Laptop",
    price: 900,
    features: ["8GB RAM", "256GB SSD", "Core i5"],
    supplier: {
        name: "SomTech",
        country: "Somalia"
    }
};

console.log("Product Name: " + product22.name);
console.log("Features: " + product22.features);
console.log("Supplier Name: " + product22.supplier.name);

// Q23

function Student(name, age, major) {
    this.name = name;
    this.age = age;
    this.major = major;
}

let student1 = new Student("Ali", 20, "Computer Science");

let student2 = new Student("Amina", 22, "Data Science");

console.log("Student 1:");
console.log("Name: " + student1.name);
console.log("Age: " + student1.age);
console.log("Major: " + student1.major);

console.log("Student 2:");
console.log("Name: " + student2.name);
console.log("Age: " + student2.age);
console.log("Major: " + student2.major);

// Q24

class Car {
    constructor(brand, year) {
        this.brand = brand;
        this.year = year;
    }

    showInfo() {
        console.log("Brand: " + this.brand);
        console.log("Year: " + this.year);
    }
}

let car1 = new Car("Toyota", 2022);
let car2 = new Car("BMW", 2024);

console.log("Car 1:");
car1.showInfo();

console.log("Car 2:");
car2.showInfo();

// Q25

let jsonData = '{"name":"Ahmed","age":21,"major":"Computer Science","courses":["JavaScript","Python","SQL"]}';

let student25 = JSON.parse(jsonData);

console.log("Student Name: " + student25.name);
console.log("Courses: " + student25.courses);

student25.university = "Jamhuriya University";

let updatedJSON = JSON.stringify(student25);

console.log("Updated JSON: " + updatedJSON);