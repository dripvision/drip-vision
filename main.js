// Countdown Timer Logic
document.addEventListener('DOMContentLoaded', () => {
    const countdownEl = document.getElementById('countdown');
    
    // Set timer to 15 minutes (900 seconds)
    let timeInSeconds = 15 * 60;

    function updateTimer() {
        const minutes = Math.floor(timeInSeconds / 60);
        const seconds = timeInSeconds % 60;

        const minutesStr = minutes.toString().padStart(2, '0');
        const secondsStr = seconds.toString().padStart(2, '0');

        countdownEl.textContent = `00:${minutesStr}:${secondsStr}`;

        if (timeInSeconds > 0) {
            timeInSeconds--;
        }
    }

    // Initialize timer
    updateTimer();
    setInterval(updateTimer, 1000);

    // Adiciona efeito visual no botão de comprar quando o mouse passa pela imagem do produto
    const productCard = document.querySelector('.product-card');
    const buyButton = document.querySelector('.btn-glow');

    if (productCard && buyButton) {
        productCard.addEventListener('mouseenter', () => {
            buyButton.style.background = 'var(--color-neon-primary)';
            buyButton.style.color = 'var(--color-bg-main)';
            buyButton.style.boxShadow = '0 0 25px var(--color-neon-primary)';
        });

        productCard.addEventListener('mouseleave', () => {
            buyButton.style.background = 'transparent';
            buyButton.style.color = 'var(--color-neon-primary)';
            buyButton.style.boxShadow = '0 0 15px rgba(0, 255, 136, 0.2) inset, 0 0 15px rgba(0, 255, 136, 0.2)';
        });
    }
});
