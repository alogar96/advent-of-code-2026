// Solution for day 3 part 2
// Puzzle: https://adventofcode.com/2026/day/3

const fs = require('node:fs');
const data = fs.readFileSync('input.txt', 'utf8').trim().split('\n');
let result = 0;

function cornerValid(y, x) {
    return data[y]?.[x] === '#';
}

let map = [];
for (let y = 0; y < data.length; y++) {
    for (let x = 0; x < data[y].length; x++) {
        if (data[y][x] == '#')
            map.push([y, x]);
    }        
}

for (let i = 0; i < map.length; i++) {
    let x1 = map[i][1];
    let y1 = map[i][0];
    for (let j = i+1; j < map.length; j++) {
        let x2 = map[j][1];
        let y2 = map[j][0];

        let dx = x2-x1;
        let dy = y2-y1;
        
        let x3 = x2 - dy;
        let y3 = y2 + dx;
        
        let x4 = x3 - dx;
        let y4 = y3 - dy;

        if (cornerValid(y3, x3) && cornerValid(y4, x4))
            result++;
    }
}

// Get puzzle result  
console.log(result / 2);
