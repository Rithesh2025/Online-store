const showBtn = document.getElementById('contact');
  const closeBtn = document.getElementById('close');
  const hiddenDiv = document.getElementById('hidden');

  showBtn.addEventListener('click', () => {
    hiddenDiv.classList.remove('hidden');
  });

  closeBtn.addEventListener('click', () => {
    hiddenDiv.classList.add('hidden');
  });