// Solution for day 11 part 1
// Puzzle: https://adventofcode.com/2026/day/11

const fs = require('node:fs');
const data = fs.readFileSync('input.txt', 'utf8').trim().split('\n');
let result = 2026;

function calculate(a, op, b) {
    if (op == '+')
        return parseInt(a) + parseInt(b);
    else
        return parseInt(a) - parseInt(b);
}

for (let i = 0; i < data.length; i++) {

    let instruction = data[i].split(' ');

    let valid = true;
    if (instruction.includes('if')) {
        if (instruction[7] == '>') {
            valid = result > parseInt(instruction[8])
        }
        else {
            valid = result < parseInt(instruction[8])
        }
    }

    if (valid) {
        if (instruction[2] == 'acc') {
            result = calculate(result, instruction[3], instruction[4])
        }
        else {
            result = calculate(instruction[2], instruction[3], result);
        }
    }
}


// Get puzzle result  
console.log(result);
