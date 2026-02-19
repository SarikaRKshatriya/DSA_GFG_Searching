/*Given an array arr[], where arr[i] represents the number of pages in the i-th book, and an integer k denoting the total number of students, allocate all books to the students such that:

Each student gets at least one book.
Books are allocated in a contiguous sequence.
The maximum number of pages assigned to any student is minimized.
If it is not possible to allocate all books among k students under these conditions, return -1.

Examples:

Input: arr[] = [12, 34, 67, 90], k = 2
Output: 113
Explanation: Books can be distributed in following ways:

[12] and [34, 67, 90] - The maximum pages assigned to a student is  34 + 67 + 90 = 191.
[12, 34] and [67, 90] - The maximum pages assigned to a student is 67 + 90 = 157.
[12, 34, 67] and [90] - The maximum pages assigned to a student is 12 + 34 + 67 = 113.
The third combination has the minimum pages assigned to a student which is 113.

Input: arr[] = [15, 17, 20], k = 5
Output: -1
Explanation: Since there are more students than total books, it's impossible to allocate a book to each student.

Input: arr[] = [22, 23, 67], k = 1
Output: 112
Explanation: Since there is only 1 student, all books are assigned to that student. So, maximum pages assigned to a student is 22 + 23 + 67 = 112.

*/
// function to check if books can be allocated to
// all k students without exceeding 'pageLimit'
function check(arr, k, pageLimit) {
    
    // starting from the first student
    let cnt = 1;
    let pageSum = 0;
    for(let i = 0; i < arr.length; i++) {
        
        // if adding the current book exceeds the page 
        // limit, assign the book to the next student
        if(pageSum + arr[i] > pageLimit) {
            cnt++;
            pageSum = arr[i];
        }
        else {
            pageSum += arr[i];
        }
    }
    
    // if books can assigned to less than k students then
    // it can be assigned to exactly k students as well
    return (cnt <= k);
}

function findPages(arr, k) {
    
    // if number of students are more than total books
    // then allocation is not possible
    if(k > arr.length)
        return -1;
    
    // search space for Binary Search
    let lo = Math.max(...arr);
    let hi = arr.reduce((a, b) => a + b, 0);
    let res = -1;
    
    while(lo <= hi) {
        let mid = lo + Math.floor((hi - lo) / 2);
        
        if(check(arr, k, mid)){
            res = mid;
            hi = mid - 1;
        }
        else {
            lo = mid + 1;
        }
    }
    
    return res;
}

// Driver Code
const arr = [12, 34, 67, 90];
const k = 2;
console.log(findPages(arr, k));