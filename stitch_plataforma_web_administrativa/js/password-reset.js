const form = document.getElementById('recovery-form');
    const formCard = document.getElementById('recovery-form-card');
    const sentCard = document.getElementById('recovery-sent-card');
    const resetBtn = document.getElementById('reset-state-btn');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      formCard.classList.add('hidden');
      sentCard.classList.remove('hidden');
      sentCard.classList.add('flex');
    });

    resetBtn.addEventListener('click', () => {
      sentCard.classList.add('hidden');
      sentCard.classList.remove('flex');
      formCard.classList.remove('hidden');
    });
