
const gridItems = document.querySelectorAll('.grid-item');

gridItems.forEach(item => {
  const rounded = item.querySelector('.rounded');

  item.addEventListener('mouseenter', () => {
    item.classList.add('hovered');
    if (rounded) {
      rounded.style.visibility = 'visible';
      rounded.style.opacity = '1';
    }
  });

  item.addEventListener('mouseleave', () => {
    item.classList.remove('hovered');
    if (rounded) {
      rounded.style.visibility = 'hidden';
      rounded.style.opacity = '0';
    }
  });
});
