function setDesign(level) {
    const showcase = document.getElementById('showcase');
    // Remove todas as classes de design
    showcase.classList.remove('design-basic', 'design-pro', 'design-premium');
    // Adiciona a selecionada
    showcase.classList.add('design-' + level);
}