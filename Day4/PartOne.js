// Solution for day 4 part 1
// Puzzle: https://adventofcode.com/2026/day/4

const fs = require('node:fs');
const data = fs.readFileSync('input.txt', 'utf8').trim().split('\n');
let result = 0;

for (let i = 0; i < data.length; i++) {
    let barcode = data[i].toString();
    for (let j = 1; j <= barcode.length; j++) {
        let instructions = [];
        for (let n = 0; n < barcode.length; n=n+j) {
            let instruction = barcode.substring(n,n+j)
            instructions.push(instruction)
        }
        let found = true;
        let first = instructions[0];
        for (let l = 0; l < first.length; l++) {
            let match = new Set();
            for (let k = 0; k < instructions.length; k++) {
                if (instructions[k][l] != '?' && instructions[k][l] != undefined)
                    match.add(instructions[k][l])
                if (match.size > 1) {
                    found = false;
                    break;                  
                }
            }
        }
        if (found) {
            result = result + first.length;
            break;
        }
    }
}

// Get puzzle result  
console.log(result);
