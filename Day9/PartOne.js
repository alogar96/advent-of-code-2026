// Solution for day 9 part 1
// Puzzle: https://adventofcode.com/2026/day/9

const fs = require('node:fs');
const data = fs.readFileSync('input_test.txt', 'utf8').trim().split('\r\n');

let result = 0;

let changed = false;
while(false) {

    for (let y = 0; y < data[0].length; y++) {
        for (let x = 0; x < data.length; x++) {

            let above = (data[y-1][x] == 'F' || data[y-1][x] == '|' || data[y-1][x] == '7');
            let below = (data[y+1][x] == 'L' || data[y+1][x] == '|' || data[y+1][x] == 'J');
            let left = (data[y][x-1] == 'F' || data[y][x-1] == '-' || data[y][x-1] == 'L');
            let right = (data[y][x+1] == 'J' || data[y][x+1] == '-' || data[y][x+1] == '7');

            // more conditions


        }
    }

    if (!changed)
        break;
}

// Count microseconds to print
for (let y = 0; y < data[0].length; y++) {
    for (let x = 0; x < data.length; x++) {


    }
}

// Get puzzle result  
console.log(result);
