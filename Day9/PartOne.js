// Solution for day 9 part 1
// Puzzle: https://adventofcode.com/2026/day/9

const fs = require('node:fs');
let data = fs.readFileSync('input.txt', 'utf8').trim().split(/\r?\n/).map(row => row.split(''));
let result = 0;

let changed = false;
while (true) {
    changed = false;

    for (let y = 0; y < data.length; y++) {
        for (let x = 0; x < data[0].length; x++) {

            let current = data[y][x];
            if (current != '.')
                continue;

            let above = false;
            let below = false;
            let left = false;
            let right = false;

            // Check possible connections
            if (y > 0) above = (data[y-1][x] == 'F' || data[y-1][x] == '|' || data[y-1][x] == '7' || data[y-1][x] == '.');
            if (y < data.length-1) below = (data[y+1][x] == 'L' || data[y+1][x] == '|' || data[y+1][x] == 'J' || data[y+1][x] == '.');

            if (x > 0) left = (data[y][x-1] == 'F' || data[y][x-1] == '-' || data[y][x-1] == 'L' || data[y][x-1] == '.');
            if (x < data[0].length-1) right = (data[y][x+1] == 'J' || data[y][x+1] == '-' || data[y][x+1] == '7' || data[y][x+1] == '.');

            let aboveRequired = above && data[y-1][x] != '.';
            let belowRequired = below && data[y+1][x] != '.';
            let leftRequired = left && data[y][x-1] != '.';
            let rightRequired = right && data[y][x+1] != '.';

            let required = Number(aboveRequired) +
                           Number(belowRequired) +
                           Number(leftRequired) +
                           Number(rightRequired);

            if (required == 2) {
                above = aboveRequired;
                below = belowRequired;
                left = leftRequired;
                right = rightRequired;
            }

            // Add |
            if (above && below && !left && !right) {
                data[y][x] = '|';
                changed = true;
                continue;
            }

            // Add -
            if (!above && !below && left && right) {
                data[y][x] = '-';
                changed = true;
                continue;
            }

            // Add F
            if (!above && below && !left && right) {
                data[y][x] = 'F';
                changed = true;
                continue;
            }

            // Add J
            if (above && !below && left && !right) {
                data[y][x] = 'J';
                changed = true;
                continue;
            }

            // Add 7
            if (!above && below && left && !right) {
                data[y][x] = '7';
                changed = true;
                continue;
            }

            // Add L
            if (above && !below && !left && right) {
                data[y][x] = 'L';
                changed = true;
                continue;
            }
        }
    }

    if (!changed)
        break;
}

// Display repaired mainboard
console.log(data.map(row => row.join('')).join('\n'));

// Count microseconds to print
for (let y = 0; y < data.length; y++) {
    for (let x = 0; x < data[0].length; x++) {
        let posFactor = 0;

        switch (data[y][x]) {
            case '|': posFactor = (1 + (1000*x) + y) * 2; break;
            case '-': posFactor = (1 + (1000*x) + y) * 3; break;
            case 'F': posFactor = (1 + (1000*x) + y) * 5; break;
            case '7': posFactor = (1 + (1000*x) + y) * 7; break;
            case 'L': posFactor = (1 + (1000*x) + y) * 11; break;
            case 'J': posFactor = (1 + (1000*x) + y) * 13; break;
        }

        result = result + posFactor;
    }
}

// Get puzzle result
console.log(result);