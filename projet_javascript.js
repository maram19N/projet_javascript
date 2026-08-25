
function reverseString(str) {
    return str.split('').reverse().join('');
    }
    function countCharacters(str) {
    return str.length;
    }

    function capitalizeWords(sentence) {
    return sentence
    .toLowerCase()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
    }
    
    function findMax(arr) {
    return Math.max(...arr);
    }
    
    function findMin(arr) {
    return Math.min(...arr);
    }
    
    function sumArray(arr) {
    return arr.reduce((accumulator, current) => accumulator + current, 0);
    }
    
    function filterArray(arr, conditionFn) {
    return arr.filter(conditionFn);
    }
    
   
    function factorial(n) {
    if (n < 0) return "Error: Negative number";
    if (n === 0 || n === 1) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) {
    result *= i;
    }
    return result;
    }
    
    function isPrime(num) {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
    }
    return true;
    }
    
    function Fibonacci(n) {
    if (n <= 0) return [];
    if (n === 1) return [0];
    
    let fib = [0, 1];
    for (let i = 2; i < n; i++) {
    fib.push(fib[i - 1] + fib[i - 2]);
    }
    return fib;
    }