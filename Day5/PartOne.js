// Solution for day 5 part 1
// Puzzle: https://adventofcode.com/2026/day/5

const fs = require('node:fs');
const data = fs.readFileSync('input.txt', 'utf8').trim().split(' ');

let result = 0;
let numbers = new Set();

// Converts decimal to octal 
function decToOct(dec) {
    let oct = 0;
    let c = 0;
    while (dec > 0) {
        let r = dec % 8;
        oct = oct + (r * Math.pow(10, c++));
        dec = Math.floor(dec / 8);
    }
    return oct;
}

// Executes button press on current screen value
function press(screen, button) {

    if (button.includes('*'))
        return screen * parseInt(button[2]);
    
    if (button.includes('/'))
        return Math.floor(screen / parseInt(button[2]));

    if (button.includes('->'))
        if (screen == 0)
            return parseInt(button[4]);
        else {
            screen = screen.toString();
            screen = screen.replaceAll(button[1], button[4]);
            return parseInt(screen);
        }

    if (button.includes('oct'))
        return decToOct(screen);

    if (button.includes('bksp')) {
        screen = screen.toString();
        if (screen.length == 1)
            return 0;
        else
            return parseInt(screen.substring(0, screen.length-1));
    }

    if (screen == 0)
        return parseInt(button[1])
    else
        return parseInt(screen.toString() + button[1]);
        
}

// Look for every number that they can reach with at most three button presses
for (let i = 0; i < data.length; i++) {
    let screen = 0;
    screen = press(screen, data[i]);
    numbers.add(screen);
    for (let j = 0; j < data.length; j++) {
        let screen2 = press(screen, data[j]);
        numbers.add(screen2);        
        for (let k = 0; k < data.length; k++) {
            let screen3 = press(screen2, data[k]);
            numbers.add(screen3);  
        }
    }
}

// Get sum of all valid numbers
for (const num of numbers) {
    result += num;
}

// Get puzzle result  
console.log(result);
