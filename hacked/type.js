// Optional: Add interactivity or animations
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', () => {
      alert(`You clicked on: ${card.querySelector('h3').textContent}`);
    });
  });
  