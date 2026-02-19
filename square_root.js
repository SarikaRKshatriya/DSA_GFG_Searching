/*Given a positive integer n, find its square root. If n is not a perfect square, then return floor of √n.
use binary search to find the square root of n.
Examples : 

Input: n = 4
Output: 2
Explanation: The square root of 4 is 2.*/
function squareRoot(n) {
    if (n < 2) {
        return n; // Square root of 0 is 0 and square root of 1 is 1
    }
    let left = 1;
    let right = Math.floor(n / 2);
    let result = 1; // Initialize result to 1
    while (left <= right) {
        let mid = Math.floor(left + (right - left) / 2);
        if (mid * mid === n) {
            return mid; // Found exact square root
        } else if (mid * mid < n) {
            result = mid; // Update result to the largest mid found so far
            left = mid + 1; // Search in the right half
        } else {
            right = mid - 1; // Search in the left half
        }   
    }
    return result; // Return the floor of the square root
}           
// Driver Code
let n = 4;
let result = squareRoot(n);
console.log("Square root of", n, "is:", result);
    