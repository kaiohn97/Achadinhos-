// Abrir/fechar menu
function toggleMenu(event, btn) {
    event.preventDefault();
    event.stopPropagation();

    const panel = btn.nextElementSibling;

    // Fecha todos os outros
    document.querySelectorAll('.share-panel').forEach(p => {
        if (p !== panel) {
            p.style.display = 'none';
        }
    });

    // Alterna o atual
    if (panel) {
        panel.style.display = panel.style.display === 'flex' ? 'none' : 'flex';
    }
}

// Fechar menu ao clicar fora
document.addEventListener('click', () => {
    document.querySelectorAll('.share-panel').forEach(p => {
        p.style.display = 'none';
    });
});