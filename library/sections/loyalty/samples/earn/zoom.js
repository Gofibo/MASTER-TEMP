(() => {
  const image = document.querySelector('.image-view img');
  const buttons = document.querySelectorAll('[data-scale]');
  function zoom(scale) {
    image.style.width = Number(scale)*100+'%';
    buttons.forEach(button => button.setAttribute('aria-pressed',String(button.dataset.scale === scale)));
  }
  buttons.forEach(button => button.addEventListener('click', () => zoom(button.dataset.scale)));
  new MutationObserver(() => {
    if (!document.documentElement.hasAttribute('data-flow-expanded')) zoom('1');
  }).observe(document.documentElement,{attributes:true,attributeFilter:['data-flow-expanded']});
})();
