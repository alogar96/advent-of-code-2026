// Solution for day 6 part 2
// Puzzle: https://adventofcode.com/2026/day/6

const fs = require('node:fs');
const data = fs.readFileSync('input.txt', 'utf8').trim().split('\n');

let result = 0;

// Create connections
let connections = new Map();
for (let i = 0; i < data.length; i++) {

    let d = data[i].split('-');
    let root = parseInt(d[0]);
    let nodes = d[1].split(',').map(x => parseInt(x));
    
    // Add root
    if (connections.has(root)) {
        let n = connections.get(root);
        let set = new Set(n.concat(nodes));
        connections.set(root, Array.from(set));
    } 
    else 
        connections.set(root, nodes);

    // Add nodes
    for (let j = 0; j < nodes.length; j++) {
    
        if (connections.has(nodes[j])) {
            let n = connections.get(nodes[j]);
            n.push(root)
            let set = new Set(n);
            connections.set(nodes[j], Array.from(set));
        } 
        else 
            connections.set(nodes[j], [root]);
    }
}

// Find corners
let pos = 0;
for (const [key, value] of connections.entries()) {
    if (value.length == 2) {
        pos = key; 
        break;
    }
}

// Get side len
let side = Math.sqrt(connections.size);
let lastKey = pos;

// Create an empty map with starting corner
let map = new Array(side);
for (let i = 0; i < map.length; i++) {
    map[i] = new Array(side);
}
map[0][0] = pos;

// Build map
let visited = new Set();
visited.add(pos)
for (let y = 0; y < side; y++) {
    for (let x = 0; x < side; x++) {

        if (x == 0 && y == 0)
            continue;

        // Get all connections for last key
        let conn = connections.get(lastKey);

        // We are looking for new side
        if (y == 0 || y == side-1 || x == 0 || x == side-1) {

            // Look for current position
            for (let i = 0; i < conn.length; i++) {
                let currentKey = conn[i];
                let currentNodes = connections.get(currentKey);

                let upperKeyOk = true;
                if (y > 0) {
                    let upperKey = map[y-1][x]
                    let upperKeyConnections = connections.get(upperKey);
                    upperKeyOk = upperKeyConnections.includes(currentKey);
                }

                if (currentKey != lastKey && currentNodes.length <= 3 && !visited.has(currentKey) && upperKeyOk) {
                    map[y][x] = currentKey
                    lastKey = currentKey;
                    visited.add(currentKey);
                    break;
                }
            }
        }
        // We are looking for inner part    
        else {

            // check upper connection
            let upperKey = map[y-1][x];
            let upperKeyConnections = connections.get(upperKey);
            
            // Look for current position
            for (let i = 0; i < conn.length; i++) {
                let currentKey = conn[i];
                let currentNodes = connections.get(currentKey);

                let upperKeyOk = upperKeyConnections.includes(currentKey);

                if (currentKey != lastKey && currentNodes.length == 4 && !visited.has(currentKey) && upperKeyOk) {
                    map[y][x] = currentKey
                    lastKey = currentKey;
                    visited.add(currentKey);
                    break;
                }
            }         
        }
    }
    lastKey = map[y][0];
}


let id1 = [];
let id2 = [];
let id3 = [];
let id2026 = [];

// Find coordinates of lights
for (let y = 0; y < map.length; y++) {
    for (let x = 0; x < map[y].length; x++) {
        if (map[y][x] == 1)
            id1 = [x, y];
        if (map[y][x] == 2)
            id2 = [x, y];
        if (map[y][x] == 3)
            id3 = [x, y];
        if (map[y][x] == 2026)
            id2026 = [x, y];
    }
}

// Calculate squared distance between two points
function getDistance(a, b) {
    let dx = a[0] - b[0];
    let dy = a[1] - b[1];

    return dx * dx + dy * dy;
}

let d1 = getDistance(id1, id2026);
let d2 = getDistance(id2, id2026);
let d3 = getDistance(id3, id2026);

// Search for the correct position
for (let y = 30 - side; y <= 30 + side; y++) {
    for (let x = 47 - side; x <= 47 + side; x++) {

        let current = [x, y];

        if (getDistance([47, 30], current) == d1 &&
            getDistance([29, 59], current) == d2 &&
            getDistance([56, 35], current) == d3) {
            result = x + ',' + y;
            break;
        }
    }
}

// Get puzzle result  
console.log(result);