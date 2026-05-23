function addvalue(val) {
    document.getElementById("display").value += val;
}

function resetscreen() {
    document.getElementById("display").value = "";
}

function getresult() {

    let expression =
    document.getElementById("display").value;

    try {

        let result = Function(
            '"use strict"; return (' + expression + ')'
        )();

        // Show result
        document.getElementById("display").value =
        result;

        // Save history
        let historyList =
        document.getElementById("history-list");

        historyList.innerHTML +=
        `<p>${expression} = ${result}</p>`;

    }

    catch {

        document.getElementById("display").value =
        "Error";

    }

}

function removeLast() {
    let current = document.getElementById("display").value;
    document.getElementById("display").value = current.slice(0, -1);
}

const clickSound = new Audio("onclick.mp3");

clickSound.load();

function playSound() {
    clickSound.currentTime = 0;
    clickSound.play();
}

function clearHistory() {
    document.getElementById("history-list").innerHTML = "";
}

document.addEventListener("keydown", function(e) {

    if(!isNaN(e.key) || "+-*/.%".includes(e.key)) {
        addvalue(e.key);
    }

    else if(e.key === "Enter") {
        getresult();
    }

    else if(e.key === "Backspace") {
        removeLast();
    }

});