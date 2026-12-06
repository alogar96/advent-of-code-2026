// Solution for day 5 part 2
// Puzzle: https://adventofcode.com/2026/day/5

const fs = require('node:fs');
const data = fs.readFileSync('input.txt', 'utf8').trim().split(' ');

let result = 0;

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

// Search for every possible number between 0 and 9999
let search = [0];
let numbers = new Set();
numbers.add(0);

while(search.length > 0) {
    let screen = search.pop()
    for (let i = 0; i < data.length; i++) {
        let screenResult = press(screen, data[i]);
        if (screenResult <= 9999 && !numbers.has(screenResult)) {
            search.push(screenResult);
            numbers.add(screenResult);
        }
    }
}

// Get sum of all valid numbers
for (const num of numbers) {
    result += num;
}

// Get puzzle result  
console.log(result);
