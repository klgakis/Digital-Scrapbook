document.addEventListener('DOMContentLoaded', () => {
  console.log("JS loaded!");

  const container = document.querySelector('.container');
  const overlays = document.querySelectorAll('.monkey-img, .chicken-img, .swim-img, .shark-img, .bluedoor-img');

  let overlaysShown = false;

  container.addEventListener('click', () => {
    if (!overlaysShown) {
      overlays.forEach(img => {
        img.classList.remove('hidden');
      });

      overlaysShown = true;
    }
  });
});
