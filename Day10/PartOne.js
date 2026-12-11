// Solution for day 10 part 1
// Puzzle: https://adventofcode.com/2026/day/10

const fs = require('node:fs');
const data = fs.readFileSync('input.txt', 'utf8').trim().split('\n');
let result = 1;

// Create an array of maps
let maps =[];
let map = [];
for (let i = 0; i < data.length; i++) {
    if (data[i].length > 0)
        map.push(data[i])
    else {
        maps.push(map)
        map = []
    }
}
maps.push(map)

for (let i = 0; i < maps.length; i++) {

    let instructions = 0;
    let m = maps[i];

    // Find start points
    let starts = [];
    for (let j = 0; j < m[1].length; j++) {
        if (m[1][j] == '@')
            starts.push([1,j, 1])
    }

    for (let k = 0; k < starts.length; k++) {
        let steps = [starts[k]];
        let visited = new Set();
        const coor = [[0,1],[1,0],[-1,0],[0,-1]];
        while (steps.length > 0) {
            let current = steps.pop();
            let x = current[1];
            let y = current[0];
            let count = current[2];

            for (let c = 0; c < coor.length; c++) {
                let xx = x+coor[c][1];
                let yy = y+coor[c][0];

                if (m[yy][xx] == 'S') {
                    console.log('found ' + count)
                    instructions = instructions + count;
                    break; 
                }

                if (m[yy][xx] == '.' && !visited.has([yy,xx].join(','))) {
                    steps.push([yy,xx,count+1])
                    visited.add([yy,xx].join(','))
                }
            }

        }

    }
    result = result * instructions;
}


// Get puzzle result  
console.log(result);
