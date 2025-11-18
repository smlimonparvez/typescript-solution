"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const formatValue = (input) => {
    if (typeof input === "string") {
        return input.toUpperCase();
    }
    else if (typeof input === "number") {
        return input * 10;
    }
    else {
        return !input;
    }
};
const getLength = (input) => {
    if (typeof input === "string") {
        return input.length;
    }
    else if (Array.isArray(input)) {
        return input.length;
    }
    else {
        return 0;
    }
};
class Person {
    name;
    age;
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    getDetails() {
        const arrStr = `'Name: ${this.name}, Age: ${this.age}'`;
        return arrStr;
    }
}
const filterByRating = (items) => {
    return items.filter((element) => element.rating >= 4);
};
const filterActiveUsers = (users) => {
    return users.filter((user) => user.isActive === true);
};
const printBookDetails = (books) => {
    const { title, author, publishedYear, isAvailable } = books;
    const availabity = isAvailable ? "Yes" : "No";
    console.log(`Title: ${title}, Author: ${author}, Published: ${publishedYear}, Available: ${availabity}`);
};
const getUniqueValues = (arr1, arr2) => {
    let uniqueArr = [];
    for (let i = 0; i < arr1.length; i++) {
        const ele1 = arr1[i];
        if (!uniqueArr.includes(ele1)) {
            uniqueArr.push(ele1);
        }
    }
    for (let i = 0; i < arr2.length; i++) {
        const ele2 = arr2[i];
        if (!uniqueArr.includes(ele2)) {
            uniqueArr.push(ele2);
        }
    }
    return uniqueArr;
};
const calculateTotalPrice = (products) => {
    if (products.length === 0) {
        return 0;
    }
    const totalPrice = products.map((product) => {
        const productPrice = product.price * product.quantity;
        const discountAmount = (productPrice * (product.discount ?? 0)) / 100;
        return productPrice - discountAmount;
    });
    return totalPrice.reduce((acc, curr) => acc + curr, 0);
};
const products = [
    { name: "Pen", price: 10, quantity: 2 },
    { name: "Notebook", price: 25, quantity: 3, discount: 10 },
    { name: "Bag", price: 50, quantity: 1, discount: 20 },
];
console.log(calculateTotalPrice(products));
//# sourceMappingURL=solutionA1.js.map