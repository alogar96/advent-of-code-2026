// Solution for day 8 part 2
// Puzzle: https://adventofcode.com/2026/day/8

// NOT FINISHED !

const fs = require('node:fs');
const data = fs.readFileSync('input.txt', 'utf8').trim().split('\n');

let result = 0;
let seed = data[0].split(' ')[1];
let passStart = parseInt(data[1].split(' ')[2]) + 100000000000000;
let passLen = parseInt(data[2].split(' ')[2]);

let copyStart = 0;
let copyLen = 1;
while(seed.length < (passStart+passLen)) {
    let newSeed = '';
    let copySeed = seed.substring(copyStart, copyStart+copyLen);
    for (let i = copySeed.length-1; i >= 0; i--) {
        newSeed = newSeed + copySeed[i]
    }
    seed = seed + newSeed
    copyStart++;
    copyLen++;
}

result = seed.substring(passStart-1, passStart+passLen-1)

// Get puzzle result  
console.log(result);
