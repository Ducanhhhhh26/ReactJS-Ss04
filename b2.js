"use strict";
let scores = [8.5, 7.2, 9.0, 6.8, 7.5, 8.0, 6.9, 9.2, 7.8, 8.3];
function calculateAverage(scores) {
    let total = scores.reduce((acc, score) => acc + score, 0);
    return total / scores.length;
}
console.log(`The average score is: ${calculateAverage(scores).toFixed(2)}`);
