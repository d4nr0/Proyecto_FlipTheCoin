function flipCoin() {
    const coin = document.getElementById('coin');
    const resultText = document.getElementById('result');

    // Agregar clase de animación
    coin.classList.add('flip');

    // Resultado aleatorio
    const result = Math.random() < 0.5 ? 'Heads' : 'Tails';

    // Después de la animación, mostrar el resultado y quitar la clase
    setTimeout(() => {
        resultText.textContent = result;
        coin.classList.remove('flip');
    }, 1500); // Tiempo igual a la duración de la transición CSS
}