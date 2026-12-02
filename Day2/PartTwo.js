// Solution for day 2 part 2
// Puzzle: https://adventofcode.com/2026/day/2

const fs = require('node:fs');
let data = fs.readFileSync('input.txt', 'utf8').trim().split('');
let result = 0;

const colors = new Map();
const waypoints = 'roygbv';
let programOptimized = '';

// Get number of available commands
function getColors() {
    data.forEach(color => {
        if (colors.has(color)) {
            let count = colors.get(color) +1;
            colors.set(color, count);
        }
        else {
            colors.set(color, 1);
        }
    });
}

// Find the best next program command
function findBest(programCmd) {
    let currentIndex = waypoints.indexOf(programCmd);
    while (true) {
        let currentColor = waypoints[currentIndex];
        if (colors.has(currentColor) && colors.get(currentColor) > 0) {
            let count = colors.get(currentColor) -1;
            colors.set(currentColor, count);
            return currentColor;       
        }
        else {
            if (currentIndex > 0)
                currentIndex--;
            else
                currentIndex = waypoints.length -1;
        }
    }
}

// Optimize program commands
getColors();

let programCmd = 'r';
for (let i = 0; i < data.length; i++) {
    programCmd = findBest(programCmd);
    programOptimized = programOptimized + programCmd;
}

// Calculate distance
let index = 0;
programOptimized.split('').forEach(step => {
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
