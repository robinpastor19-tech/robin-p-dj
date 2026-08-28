// Galerie : clic pour agrandir une photo (une seule à la fois)
const galleryTiles = document.querySelectorAll('.gallery-tile');
galleryTiles.forEach((tile) => {
  tile.addEventListener('click', () => {
    const alreadyZoomed = tile.classList.contains('zoomed');
    galleryTiles.forEach((t) => t.classList.remove('zoomed'));
    if (!alreadyZoomed) tile.classList.add('zoomed');
  });
});
