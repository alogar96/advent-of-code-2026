// Solution for day 7 part 1
// Puzzle: https://adventofcode.com/2026/day/7

const fs = require('node:fs');
const data = fs.readFileSync('input.txt', 'utf8').trim().split('\n');

let result = 0;

// String to coordinates [x,y]
function strToCoor(str) {
    let coor = str.split(',').map(x => parseInt(x));
    return coor;
}

let map = new Map();
while(!map.has('SHOVEL')) {

    for (let i = 0; i < data.length; i++) {

        let coor = [];
        let location = data[i].split(' ');
        let key = location[0];

        if (!map.has(key)) {

            // Process AT 
            if (data[i].includes('at')) {
                coor = strToCoor(location[3]);
                map.set(key, coor) ;
            }

            // Process FROM 
            if (data[i].includes('from')) {
                if (map.has(location[4])) {
                    coorFrom = map.get(location[4]);
                    coorDis = strToCoor(location[2]);
                    coorKey = [coorFrom[0]+coorDis[0], coorFrom[1]+coorDis[1]]
                    map.set(key, coorKey) ;
                }
            }

            // Process BETWEEN 
            if (data[i].includes('between')) {
                if (map.has(location[3]) && map.has(location[5])) {

                    let coor1 = map.get(location[3]);
                    let coor2 = map.get(location[5]);
                    
                    let dx = Math.abs(coor1[0] - coor2[0])/2;
                    let dy = Math.abs(coor1[1] - coor2[1])/2;

                    let x =  dx + Math.min(coor1[0], coor2[0]);
                    let y =  dy + Math.min(coor1[1], coor2[1]);

                    map.set(key, [x,y]) ;
                }
            }
        }
    }

}

result = map.get('SHOVEL')

// Get puzzle result  
console.log(result);
