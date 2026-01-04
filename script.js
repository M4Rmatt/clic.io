let score = 0;

function scorePoint() {
    score++;
    document.getElementById('score').textContent = `Score : ${score}`;
    moveCircle();
}

function moveCircle() {
    const circle = document.getElementById('circle');
    const maxX = window.innerWidth - circle.offsetWidth;
    const maxY = window.innerHeight - circle.offsetHeight;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    circle.style.left = `${randomX}px`;
    circle.style.top = `${randomY}px`;
}
