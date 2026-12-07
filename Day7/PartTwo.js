// Solution for day 7 part 2
// Puzzle: https://adventofcode.com/2026/day/7


// SOLUTION WAS NOT FOUND  !!


const fs = require('node:fs');
const data = fs.readFileSync('input.txt', 'utf8').trim().split('\n');

let result = 0;

// String to coordinates [x,y]
function strToCoor(str) {
    let coor = str.split(',').map(x => parseInt(x));
    return coor;
}

let map = new Map();

while(true) {

    let mapSize = map.size;
    for (let i = 0; i < data.length; i++) {

        let coor = [];
        let location = data[i].trim().split(' ');
        let key = location[0];

        // Process AT 
        if (data[i].includes('at')) {
            coor = strToCoor(location[3]);
            map.set(key, coor) ;
        }

        // Process FROM 
        if (data[i].includes('from')) {

            // C is -91,+60 from D
            // D is -91,+60 from C
            if (map.has(location[4])) {
                coorFrom = map.get(location[4]);
                coorDis = strToCoor(location[2]);
                coorKey = [coorFrom[0]+coorDis[0], coorFrom[1]+coorDis[1]];
                map.set(key, coorKey);
            }
            else if (map.has(key)) {
                coorFrom = map.get(key);
                coorDis = strToCoor(location[2]);
                coorKey = [coorFrom[0]-coorDis[0], coorFrom[1]-coorDis[1]];
                map.set(location[4], coorKey);       
            }
        }

        // Process BETWEEN 
        // Z is between X and Y
        if (data[i].includes('between')) {

            // X and Y are known -> calculate Z
            if (map.has(location[3]) && map.has(location[5])) {
                let coor1 = map.get(location[3]);
                let coor2 = map.get(location[5]);

                let x = (coor1[0] + coor2[0]) / 2;
                let y = (coor1[1] + coor2[1]) / 2;

                map.set(key, [x, y]);
            }
            // Z and X are known -> calculate Y
            else if (map.has(key) && map.has(location[3])) {
                let coor1 = map.get(key);
                let coor2 = map.get(location[3]);

                let x = 2 * coor1[0] - coor2[0];
                let y = 2 * coor1[1] - coor2[1];

                map.set(location[5], [x, y]);
            }
            // Z and Y are known -> calculate X
            else if (map.has(key) && map.has(location[5])) {
                let coor1 = map.get(key);
                let coor2 = map.get(location[5]);

                let x = 2 * coor1[0] - coor2[0];
                let y = 2 * coor1[1] - coor2[1];

                map.set(location[3], [x, y]);
            }
        }
    }
    // Exit loop when map size is unchnaged
    if (mapSize == map.size) {
        console.log(map.size);
        break;
    }
}

result = map.get('X')


// Get puzzle result  
console.log(result);


for (let i = 0; i < data.length; i++) {
    if (data[i].trim().split(/\s+/).includes('X')) {
        console.log(data[i]);
    }
}
