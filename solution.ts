const formatValue = (
  input: string | number | boolean
): string | number | boolean => {
  if (typeof input === "string") {
    return input.toUpperCase();
  } else if (typeof input === "number") {
    return input * 10;
  } else {
    return !input;
  }
};


const getLength = (input: string | number[]): number => {
  if (typeof input === "string") {
    return input.length;
  } else if (Array.isArray(input)) {
    return input.length;
  } else {
    return 0;
  }
};


class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  getDetails() {
    const arrStr = `'Name: ${this.name}, Age: ${this.age}'`;
    return arrStr;
  }
}


type Item = {
  title: string;
  rating: number;
};

const filterByRating = (items: Item[]): Item[] => {
  return items.filter((element) => element.rating >= 4);
};


type User = {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
};

const filterActiveUsers = (users: User[]): User[] => {
  return users.filter((user) => user.isActive === true);
};


interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}

const printBookDetails = (books: Book): void => {
  const { title, author, publishedYear, isAvailable } = books;
  const availabity = isAvailable ? "Yes" : "No";
  console.log(
    `Title: ${title}, Author: ${author}, Published: ${publishedYear}, Available: ${availabity}`
  );
};


const getUniqueValues = (arr1: (string | number)[], arr2: (string | number)[]): (string | number )[] => {
  
  let uniqueArr: (string | number )[] = [];

  for (let i = 0; i < arr1.length; i++) {
    let isDuplicate = false;
    for (let j = 0; j < uniqueArr.length; j++) {
      if (uniqueArr[j] === arr1[i]) {
        isDuplicate = true;
      }
    }
    if (!isDuplicate) {
      uniqueArr[uniqueArr.length] = arr1[i]!;
    }
  }
  
  for (let i = 0; i < arr2.length; i++) {
    let isDuplicate = false;
    for (let j = 0; j < uniqueArr.length; j++) {
      if (uniqueArr[j] === arr2[i]) {
        isDuplicate = true;
      }
    }
    if (!isDuplicate) {
      uniqueArr[uniqueArr.length] = arr2[i]!;
    }
  }
  return uniqueArr;
};


interface Product {
  name: string;
  price: number;
  quantity: number;
  discount?: number;
}

const calculateTotalPrice = (products: Product[]): number => {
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
