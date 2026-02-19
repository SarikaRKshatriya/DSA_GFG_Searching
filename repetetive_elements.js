/*Given an array arr[] of N+2 elements. All elements of the array are in the range of 1 to N. And all elements occur once except two numbers which occur twice. Find the two repeating numbers. 

Examples:

Input: arr = [4, 2, 4, 5, 2, 3, 1], N = 5
Output: 4 2
Explanation: The above array has n + 2 = 7 elements with all elements occurring once except 2 and 4 which occur twice. So the output should be 4 2.*/
function findRepeating(arr, N) {
    let repeating = []; 
    for (let i = 0; i < arr.length; i++) {
        let index = Math.abs(arr[i]) - 1;
        if (arr[index] < 0) {
            repeating.push(Math.abs(arr[i]));
        } else {
            arr[index] = -arr[index];
        }   
    }
    return repeating;
}   

// Driver code
let arr = [4, 2, 4, 5, 2, 3, 1];
let N = 5;
let result = findRepeating(arr, N);
console.log(result.join(" "));

function twoRepeated(arr)
{
    let size = arr.length;
    var S = 0;
    var P = 1;
    var x, y;
    var D;
    var n = size - 2, i;

    for (i = 0; i < size; i++) {
        S = S + arr[i];
        P = P * arr[i];
    }

    S = S - n * parseInt((n + 1) / 2);

    P = parseInt(P / fact(n));

    D = parseInt(Math.sqrt(S * S - 4 * P));

    x = parseInt((D + S) / 2);
    y = parseInt((S - D) / 2);

    return [x,y];
}

function fact(n)
{
    var ans = false;
    if (n == 0)
        return 1;
    else
        return (n * fact(n - 1));
}

// var arr = [ 4, 2, 4, 5, 2, 3, 1 ];
// let ans = twoRepeated(arr);
// console.log(arr[0] + " "+ arr[1]);

function twoRepeated(arr) {
    let size = arr.length;
    let count = new Array(size).fill(0);
    let x = -1, y = -1;

    for (let i = 0; i < size; i++) {
        if (count[arr[i]] === 1) {
            if (x === -1) 
                x = arr[i];
            else 
                y = arr[i];
        } else {
            count[arr[i]]++;
        }
    }

    return [x, y];
}

