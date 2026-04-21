let foodData = [];

function addFood() {
    let name = document.getElementById("foodName").value;
    let qty = document.getElementById("quantity").value;
    let loc = document.getElementById("location").value;

    foodData.push({ name, qty, loc });

    displayFood();
}

function displayFood() {
    let list = document.getElementById("foodList");
    list.innerHTML = "";

    foodData.forEach(f => {
        let li = document.createElement("li");
        li.innerText = `${f.name} - ${f.qty} units (${f.loc})`;
        list.appendChild(li);
    });
}

function matchFood() {
    let ngoLoc = document.getElementById("ngoLocation").value;

    let bestMatch = greedyMatch(foodData, ngoLoc);

    let route = shortestPath(bestMatch.loc, ngoLoc);

    document.getElementById("result").innerText =
        `Matched with ${bestMatch.name} from ${bestMatch.loc}.
         Best Route Distance: ${route} km`;
}