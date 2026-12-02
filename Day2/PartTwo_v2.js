// Solution for day 2 part 2
// Puzzle: https://adventofcode.com/2026/day/2

const fs = require('node:fs');
let data = fs.readFileSync('input.txt', 'utf8').trim().split('');
let result = 0;

const waypoints = 'roygbv';

// Sort input
const order = 'rvbgyo';
data.sort((a, b) => order.indexOf(a) - order.indexOf(b));

// Calculate distance
let index = 0;
data.forEach(step => {
    result++;
    index++;
    while(step != waypoints[index]) {
        if (index >= waypoints.length) {
            index = 0;
        }
        else {
            result++;
            index++;
        }
    }
});


// Get puzzle result  
console.log(result);
