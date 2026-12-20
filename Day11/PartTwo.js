// Solution for day 11 part 2
// Puzzle: https://adventofcode.com/2026/day/11

const fs = require('node:fs');
const data = fs.readFileSync('input.txt', 'utf8').trim().split('\r\n');
let result = 0;

function calculate(a, op, b) {
    if (op == '+')
        return parseInt(a) + parseInt(b);
    else
        return parseInt(a) - parseInt(b);
}

for (let n = -19585151170838; n < 19585151170838; n++) {

    let acc = n;

    for (let i = 0; i < data.length; i++) {

        let instruction = data[i].split(' ');

        let valid = true;
        if (instruction.includes('if')) {
            if (instruction[7] == '>') {
                valid = acc > parseInt(instruction[8])
            }
            else {
                valid = acc < parseInt(instruction[8])
            }
        }

        if (valid) {
            if (instruction[2] == 'acc') {
                acc = calculate(acc, instruction[3], instruction[4])
            }
            else {
                acc = calculate(instruction[2], instruction[3], acc);
            }
        }
    }

    if (acc == 2026)
        result++;   
}

// Get puzzle result  
console.log(result);
