const menu = document.querySelector('.menu');
document.addEventListener('click', event => {
  if (!event.target.closest('.menu summary')) menu.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});

for (const link of document.querySelectorAll('[data-service]')) {
  const dialog = document.getElementById(link.dataset.service);
  if (!dialog?.showModal) continue;
  link.addEventListener('click', event => {
    event.preventDefault();
    dialog.showModal();
  });
  dialog.addEventListener('click', event => {
    if (event.target.closest('a')) dialog.close();
    if (event.target !== dialog) return;
    const {left, right, top, bottom} = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
  });
}
