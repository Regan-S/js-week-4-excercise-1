// TODO: Create a “isPrime” function that takes a number as a parameter andreturnstrue if the number is prime, and false otherwise. Make sure to test your codewith4numbers

function isPrime(num) {
  if (num <= 1 || !Number.isInteger(num)) {
    return false;
  }
  if (num === 2) {
    return true;
  }
  if (num % 2 === 0) {
    return false;
  }

  const limit = Math.sqrt(num);
  for (let i = 3; i <= limit; i += 2) {
    if (num % i === 0) {
      return false;
    }
  }
  return true;
}

console.log(isPrime(2));  // true
console.log(isPrime(9));  // false
console.log(isPrime(17)); // true
console.log(isPrime(1));  // false