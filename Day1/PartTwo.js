// Solution for day 1 part 2
// Puzzle: https://adventofcode.com/2026/day/1

const fs = require('node:fs');
let data = fs.readFileSync('input.txt', 'utf8').trim().split('\n');

let result = 0;
let listId = [];

// Create new list with [id, count]
data.forEach(id => {
    let inserted = false;
    listId.forEach(obj => {
        if (obj[0] == id) {
            obj[1]++;
            inserted = true;
        }          
    });
    if (!inserted)
        listId.push([id, 1]);
});

// Sort list - least common
listId.sort((a, b) => (a[1]-b[1]));

result = listId[0][0] * listId[1][0] * listId[2][0];

// Get puzzle result  
console.log(result);
