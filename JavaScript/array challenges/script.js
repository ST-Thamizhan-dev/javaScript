// let a = [];

// while (true) {
//     let b = prompt("Enter a number to store in the array:");
//     if (!b) break;
//     a.push(Number(b));
// }

// console.log("Original array:", a);

// // Sort numerically
// a = a.sort((a, b) => b - a);

// console.log("Sorted array:", a);

// function findThirdLargest() {
//     if (a.length < 3) {
//         console.log("Array has fewer than 2 distinct numbers.");
//         return;
//     }

//     let largest = a[1];
//     for (let i = 2; i < a.length; i++) {
//         if (a[i] < largest) {
//             console.log("third largest number is:", a[i]);
//             return;
//         }
//     }
//     console.log("All numbers are the same.");
// }

// findThirdLargest();




function maxProductOfTriplet(arr) {
    arr.sort((a, b) => a - b);
    const n = arr.length;
    return Math.max(arr[n - 1] * arr[n - 2] * arr[n - 3], arr[0] * arr[1] * arr[n - 1]);
}

// Test cases
console.log(maxProductOfTriplet([10, 3, 5, 6, 20]));  // Output: 1200
console.log(maxProductOfTriplet([-10, -3, -5, -6, -20]));  // Output: -90
console.log(maxProductOfTriplet([1, -4, 3, -6, 7, 0]));  // Output: 168

console.log([-10, -3, -5, -6, -20].sort((a,b)=> a-b));
