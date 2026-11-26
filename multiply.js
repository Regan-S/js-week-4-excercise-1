// TODO: Create a function called ‘multiply’ that will take in 3 parameter andmultiplyall 3 numbers together. Note: The argument passed must NOT be the same number.

function multiply(a , b , c){
    if (a === b && b === c) {
        throw new Error("The arguments passed must not all be the same number")
    }
    return a * b * c;
}
console.log(multiply(4,6,8)); //24