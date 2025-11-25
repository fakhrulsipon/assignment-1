
function formatValue(value: string | number | boolean): string | number | boolean | undefined {
  if (typeof value === "string") {
    return value.toUpperCase();
  } else if (typeof value === "number") {
    return value * 10;
  } else if (typeof value === "boolean") {
    return !value;
  }
}

function getLength(value: string | any[]): number {
  if (typeof value === "string") {
    return value.length;
  } else if (Array.isArray(value)) {
    return value.length;
  }
  return 0;
}

class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  getDetails(): string {
    return `Name: ${this.name}, Age: ${this.age}`;
  }
}

type RatedItem = {
  title: string;
  rating: number;
};

function filterByRating(items: RatedItem[]): RatedItem[] {
  return items.filter((item) => item.rating >= 4);
}

type User = {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
};

function filterActiveUsers(users: User[]): User[] {
  return users.filter((user) => user.isActive === true);
}

interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}

function printBookDetails(book: Book): void {
  const availableBook = book.isAvailable ? "Yes" : "No";
  console.log(
    `Title: ${book.title}, Author: ${book.author}, Published: ${book.publishedYear}, Available: ${availableBook}`
  );
}

type ValueArray = (string | number)[];
function getUniqueValues(arr1: ValueArray, arr2: ValueArray): ValueArray {

  const result: ValueArray = [];

  function addValue(value: string | number) {
    for (let i = 0; i < result.length; i++) {
      if (result[i] === value) {
        return;
      }
    }
    result[result.length] = value;
  }

  for (let i = 0; i < arr1.length; i++) {
    addValue(arr1[i]);
  }

  for (let i = 0; i < arr2.length; i++) {
    addValue(arr2[i]);
  }

  return result;
}


type Product = {
  name: string;
  price: number;
  quantity: number;
  discount?: number;
};

function calculateTotalPrice(products: Product[]): number {
  if (products.length === 0) return 0;

  return products
    .map((product) => {
      const total = product.price * product.quantity;
      if (product.discount) {
        return total - total * (product.discount / 100);
      }
      return total;
    })
    .reduce((sum, val) => sum + val, 0);
    
}
