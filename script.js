
// Smooth Scroll Animations

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");
                    entry.target.classList.remove("waiting");

                    observer.unobserve(entry.target);

                }

            });

        },
        { threshold: 0.1 }
    );

    document.querySelectorAll(".reveal").forEach(
        function (section) {

            section.classList.add("waiting");
            observer.observe(section);

        }
    );

}


// Falling Flower Petals

const petalContainer = document.createElement("div");

petalContainer.className = "petal-container";

petalContainer.setAttribute("aria-hidden", "true");

document.body.appendChild(petalContainer);


// Soft Petal Colours

const petalColors = [
    "#E9B4AE",
    "#E8CE88",
    "#F1D2BA",
    "#EAC5B5"
];


// Responsive Petal Quantity

const isMobile = window.innerWidth < 600;

const petalCount = isMobile ? 18 : 35;


for (let i = 0; i < petalCount; i++) {

    const petal = document.createElement("span");

    petal.className = "petal";


    // Fall across the entire screen

    petal.style.left = Math.random() * 100 + "%";


    // Random colours

    petal.style.backgroundColor =
        petalColors[
            Math.floor(Math.random() * petalColors.length)
        ];


    // Different petal sizes

    const size = isMobile
        ? 6 + Math.random() * 6
        : 8 + Math.random() * 8;

    petal.style.width = size + "px";

    petal.style.height = size * 1.5 + "px";


    // Natural falling speed

    petal.style.animationDuration =
        (8 + Math.random() * 7) + "s";


    // Continuous flower shower

    petal.style.animationDelay =
        (-Math.random() * 15) + "s";

    petalContainer.appendChild(petal);

}

// Live Wedding Countdown

const weddingDate = new Date(
    "2026-12-31T02:56:00+05:30"
).getTime();

function updateCountdown() {

    const now = new Date().getTime();

    const distance = Math.max(0, weddingDate - now);

    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (distance / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (distance / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (distance / 1000) % 60
    );

    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");

    if (distance === 0) {

        document.getElementById(
            "countdown-message"
        ).textContent =
            "And so, our beautiful forever begins!";

    }

}

updateCountdown();

setInterval(updateCountdown, 1000);

// Wedding Background Music


// Wedding Background Music

const weddingMusic = document.getElementById("weddingMusic");
const musicButton = document.getElementById("musicButton");
const musicIcon = document.getElementById("musicIcon");

weddingMusic.volume = 0.5;
weddingMusic.loop = true;
weddingMusic.muted = false;


// Automatic Music Playback

async function startMusic() {

    try {

        await weddingMusic.play();

        document.removeEventListener("click", firstInteraction);
        document.removeEventListener("touchend", firstInteraction);
        document.removeEventListener("keydown", firstInteraction);

    } catch (error) {

        console.log("Playback waiting:", error);

    }

}

function firstInteraction(event) {

    if (musicButton.contains(event.target)) {
        return;
    }

    startMusic();

}

document.addEventListener("click", firstInteraction);
document.addEventListener("touchend", firstInteraction);
document.addEventListener("keydown", firstInteraction);


// Play and Pause Button

musicButton.addEventListener("click", function () {

    if (weddingMusic.paused) {

        startMusic();

    } else {

        weddingMusic.pause();

    }

});


// Update Music Icon

weddingMusic.addEventListener("play", function () {

    musicIcon.textContent = "Ⅱ";
    musicButton.classList.add("playing");
    musicButton.setAttribute("aria-label", "Pause wedding music");

});

weddingMusic.addEventListener("pause", function () {

    musicIcon.textContent = "♫";
    musicButton.classList.remove("playing");
    musicButton.setAttribute("aria-label", "Play wedding music");

});


// Attempt playback immediately

startMusic();

