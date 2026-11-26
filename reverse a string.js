// TODO: Create a function that takes a string as a parameter and returns thereverseof the string. ***Do not use a console.log() inside of the function ***

function reverseString(str) {
  return str.split("").reverse().join("");
}

console.log(reverseString("ahoy")); // "yoha"