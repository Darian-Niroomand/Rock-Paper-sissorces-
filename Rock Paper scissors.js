function play(playerchoice){
    const choices = ["rock", "paper", "scissors"];
    const computer = choices[Math.floor(Math.random() * 3)];

    const results = "";

    if (playerchoice === computer) {
        results = "Tie";
    }
    else if ((playerchoice === "rock" && computer === "paper") || 
    (playerchoice === "paper" && computer === "scissors") || 
    (playerchoice === "scissors" && computer === "rock")) {
        results = "You lost!"
    }
    else {
        results = "You win!"
    }

    console.log(results)
    Document.getElementById("result").textContent = results;
}
