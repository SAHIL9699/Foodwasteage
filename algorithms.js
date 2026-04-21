// Dummy distance map (Graph)
const graph = {
    A: { B: 5, C: 10 },
    B: { A: 5, C: 3 },
    C: { A: 10, B: 3 }
};

// Greedy Matching (Closest Food)
function greedyMatch(foodList, ngoLoc) {
    return foodList[0]; // Simplified (you can enhance)
}

// Dijkstra Algorithm
function shortestPath(start, end) {
    let distances = {};
    let visited = {};

    for (let node in graph) {
        distances[node] = Infinity;
    }
    distances[start] = 0;

    while (true) {
        let closest = null;

        for (let node in distances) {
            if (!visited[node] &&
                (closest === null || distances[node] < distances[closest])) {
                closest = node;
            }
        }

        if (closest === null) break;

        for (let neighbor in graph[closest]) {
            let newDist = distances[closest] + graph[closest][neighbor];
            if (newDist < distances[neighbor]) {
                distances[neighbor] = newDist;
            }
        }

        visited[closest] = true;
    }

    return distances[end];
}