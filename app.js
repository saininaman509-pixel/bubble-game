let hitNumber = 0;
let score = 0;
let time = 60;
let timerInterval = null;

function generateHit() {
    hitNumber = Math.floor(Math.random() * 10);
    document.querySelector("#hitval").textContent = hitNumber;
}

function generateBubbles() {
    let clutter = "";

    for (let i = 0; i < 160; i++) {
        let randomNum = Math.floor(Math.random() * 10);

        clutter += `
        <div class="bubble">${randomNum}</div>
        `;
    }

    document.querySelector("#btp").innerHTML = clutter;
}

function increaseScore() {
    score += 10;
    document.querySelector("#scoreval").textContent = score;
}

function startTimer() {
    timerInterval = setInterval(function () {

        if (time > 0) {
            time--;
            document.querySelector("#timer").textContent = time;
        } else {
            clearInterval(timerInterval);

            document.querySelector("#btp").innerHTML = `
                <h1 style="width:100%;text-align:center;margin-top:120px;color:#198754;">
                    🎉 Game Over! <br><br>
                    Final Score : ${score}
                </h1>
            `;
        }

    }, 1000);
}

document.querySelector("#btp").addEventListener("click", function (e) {

    if (!e.target.classList.contains("bubble")) return;

    let clickedNumber = Number(e.target.textContent);

    if (clickedNumber === hitNumber) {
        increaseScore();
        generateHit();
        generateBubbles();
    }

});

generateHit();
generateBubbles();
startTimer();