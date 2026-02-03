// QUIZ FUNCTION
function checkAnswer(answer) {
    let result = document.getElementById("result");

    if (answer === "correct") {
        result.innerText = "Correct Answer! 🎉";
        result.style.color = "green";
    } else {
        result.innerText = "Wrong Answer ❌";
        result.style.color = "red";
    }
}

// API FUNCTION
function getJoke() {
    fetch("https://official-joke-api.appspot.com/random_joke")
        .then(response => response.json())
        .then(data => {
            document.getElementById("joke").innerText =
                data.setup + " - " + data.punchline;
        });
}
