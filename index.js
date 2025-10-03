// Q1-Sum of array elements

function sumArray(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}

// Example usage
const number = [2,5,8,10];
console.log("Sum:", sumArray(number)); // Output: 25

// Q2-Count Odd and Even Numbers in an Array

function countOddEven(arr) {
  let oddCount = 0;
  let evenCount = 0;

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      evenCount++;
    } else {
      oddCount++;
    }
  }

  return { odd: oddCount, even: evenCount };
}

// Example usage
const numbers = [1, 2, 3, 4, 5, 6];
const result = countOddEven(numbers);

console.log("Odd numbers:", result.odd);   // Output: 3
console.log("Even numbers:", result.even); // Output: 3

// Q-3 capitalize the first letter of each word
function capitalizeWords(str) {
  let words = str.split(" ");
  let result = "";

  for (let i = 0; i < words.length; i++) {
    if (words[i].length > 0) {
      
      result += words[i][0].toUpperCase() + words[i].slice(1);
    }
    if (i < words.length - 1) {
      result += " ";
    }
  }

  return result;
}

// Example usage
const input = "hello world from javascript";
const output = capitalizeWords(input);

console.log(output); // Output: "Hello World From Javascript"
