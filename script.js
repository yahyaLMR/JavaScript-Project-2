// This script contains various utility functions for string manipulation, array operations, and mathematical calculations.
//reverse string function
function reverseString(str) {
  return str.split("").reverse().join("");
}

// count characters function
function countCharacters(str) {
  return str.length;
}

// capitalize words function
function capitalizeWords(str) {
  return str.toUpperCase();
}

// find the min and max in an array
function minMax(arr) {
  const min = Math.min(...arr);
  const max = Math.max(...arr);
  return [min, max];
}

// add all numbers in an array
function add(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    const element = arr[i];
    sum += element;
  }
  return sum;
}

// filter numbers from an array
function filter(arr) {
  const newArr = [];
  for (let i = 0; i < arr.length; i++) {
    const element = arr[i];
    if (typeof element == "number") {
      newArr.push(element);
    }
  }
  return newArr;
}

// find the factorial of a number
function factorial(num) {
  if (num === 0) {
    return 1;
  }
  return num * factorial(num - 1);
}

// check if a number is prime
function prime(num) {
  if (num == 2) {
    return true;
  } else if (
    num / num === 1 &&
    num / 1 == num &&
    num % 2 == 1 &&
    num % 3 != 0 &&
    num % 5 != 0 &&
    num % 7 != 0 &&
    num % 9 != 0
  ) {
    return true;
  } else {
    return false;
  }
}

//the fibonacci sequence
function fibonacciSeq(num) {
  let arr = [1, 1];
  for (let i = 1; i <= num - 2; i++) {
    arr.push(arr[i] + arr[i - 1]);
  }
  return arr;
}

console.log();
