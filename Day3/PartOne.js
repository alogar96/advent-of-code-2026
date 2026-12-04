// Solution for day 3 part 1
// Puzzle: https://adventofcode.com/2026/day/3

const fs = require('node:fs');
const data = fs.readFileSync('input.txt', 'utf8').trim().split('\n');
let result = 0;

for (let y = 0; y < data.length; y++) {
    for (let x = 0; x < data[y].length; x++) {
        if (data[y][x] == '#') {
            let i = 1;
            while(y+i < data.length && x+i < data[y].length) {
                if (data[y][x+i] == '#' && data[y+i][x] == '#' && data[y+i][x+i] == '#')
                    result++; 
                i++;
            }
        }
    }
}

// Get puzzle result  
console.log(result);
