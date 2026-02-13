let noClicks = 0;

function nextSlide(slideNumber) {
    document.querySelectorAll(".slide").forEach(slide => {
        slide.classList.remove("active");
    });
    document.getElementById("slide" + slideNumber).classList.add("active");
}

function yesChosen() {
    nextSlide(4);
    fakeError();
}

/* ---------------- NO BUTTON CHAOS ---------------- */
function moveButton() {
    const button = document.querySelector(".no");
    const yesBtn = document.querySelector(".yes");

    noClicks++;

    const x = Math.random() * (window.innerWidth - 120);
    const y = Math.random() * (window.innerHeight - 120);

    button.style.position = "absolute";
    button.style.left = x + "px";
    button.style.top = y + "px";

    button.style.transform = `scale(${1 - noClicks * 0.15})`;
    yesBtn.style.transform = `scale(${1 + noClicks * 0.2})`;

    if (noClicks === 1) button.innerText = "Are you sure? 😭";
    if (noClicks === 2) button.innerText = "Think again 🥺";
    if (noClicks === 3) button.innerText = "Last chance 😳";
    if (noClicks >= 4) button.style.display = "none";

    document.body.classList.add("shake");
    setTimeout(() => { document.body.classList.remove("shake"); }, 400);
}

/* ---------------- FAKE ERROR SLIDE ---------------- */
function fakeError() {
    const errorSlide = document.getElementById("slide4");
    errorSlide.innerHTML = `
        <h1>⚠ SYSTEM ERROR ⚠</h1>
        <p>Processing feelings...</p>
        <p>Please wait...</p>
    `;
    setTimeout(() => nextSlide(5), 2500);
}

/* ---------------- SHOW 25 REASONS ---------------- */
function showReasons() {
    const reasons = [
        "You make ordinary days feel special.",
        "Your smile hits different.",
        "You look extra pretty in pink.",
        "Your laugh is my favorite sound.",
        "You’re effortlessly kind.",
        "You inspire me.",
        "You’re genuine.",
        "You’re rare.",
        "You make me nervous (in a good way).",
        "You have soft energy.",
        "You care deeply.",
        "You’re unforgettable.",
        "You light up rooms.",
        "You make silence comfortable.",
        "You make simple talks special.",
        "You’re worth the risk.",
        "You make me want to improve.",
        "You’re my favorite thought.",
        "You’re beautiful inside and out.",
        "You’re strong.",
        "You’re unexpectedly funny.",
        "You’re different in the best way.",
        "You became important to me.",
        "You don’t know how amazing you are.",
        "And I just really like you."
    ];

    const slide = document.getElementById("slide5");
    slide.innerHTML = "<h1>25 Reasons Why I Like You 💖</h1><ul id='reasonsList'></ul>";

    const list = document.getElementById("reasonsList");
    reasons.forEach((reason, index) => {
        setTimeout(() => {
            const li = document.createElement("li");
            li.textContent = reason;
            list.appendChild(li);
        }, index * 300);
    });

    setTimeout(() => {
        slide.innerHTML += `
            <h2 style="margin-top:40px;">So… thank you for being my Valentine ❤️</h2>
            <button onclick="secretSlide()">Unlock Secret 💌</button>
        `;
    }, reasons.length * 300 + 500);

    launchConfetti();
}

/* ---------------- CONFETTI ---------------- */
function launchConfetti() {
    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement("div");
        confetti.classList.add("confetti");
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.animationDuration = Math.random() * 3 + 2 + "s";
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 5000);
    }
}

/* ---------------- SECRET SLIDE ---------------- */
function secretSlide() {
    document.querySelectorAll(".slide").forEach(slide => {
        slide.classList.remove("active");
    });

    const secret = document.createElement("div");
    secret.classList.add("slide", "active");
    secret.innerHTML = `
        <h1>Secret Message 💌</h1>
        <p>
        I didn’t just make this for Valentine’s.
        I made it because you matter to me more than I say.
        </p>
        <h2>You’re really special to me. ❤️</h2>
    `;
    document.body.appendChild(secret);
}

/* ---------------- INITIALIZE ---------------- */
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("slide5").addEventListener("click", showReasons);
});
