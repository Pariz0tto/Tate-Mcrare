// Ano atual no rodapé
document.querySelectorAll('.current-year').forEach((el) => {
    el.textContent = new Date().getFullYear();
});

// Se uma foto externa falhar, mostra um espaço reservado no lugar
function markImageError(img) {
    img.classList.add('image-error');
}

document.querySelectorAll('img').forEach((img) => {
    img.addEventListener('error', () => markImageError(img));
    // Cobre imagens que falharam antes de o script carregar
    if (img.complete && img.naturalWidth === 0) markImageError(img);
});
