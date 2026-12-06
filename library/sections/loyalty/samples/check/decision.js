(() => {
  const choices = document.querySelectorAll('[data-points]');
  choices.forEach(button => button.addEventListener('click', () => {
    const points = Number(button.dataset.points);
    const cost = 60;
    document.querySelector('#balance').textContent = 'Ví có '+points+' điểm';
    document.querySelector('#decision').textContent = points >= cost
      ? 'Nhận phiếu, còn '+(points-cost)+' điểm'
      : 'Thiếu '+(cost-points)+' điểm, giữ nguyên số dư';
    choices.forEach(choice => choice.setAttribute('aria-pressed',String(choice === button)));
  }));
})();
