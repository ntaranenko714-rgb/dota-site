const particles = document.getElementById("particles");

for (let i = 0; i < 35; i++) {
    const particle = document.createElement("div");

    particle.classList.add("particle");

    particle.style.left = Math.random() * 100 + "%";
    particle.style.animationDuration =
        (4 + Math.random() * 6) + "s";
    particle.style.animationDelay =
        Math.random() * 5 + "s";

    particles.appendChild(particle);
}

const playButton = document.getElementById("playButton");

playButton.addEventListener("click", () => {
    window.location.href = "steam://rungameid/570";
});
