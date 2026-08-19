document.addEventListener('DOMContentLoaded', () => {
  // Lógica dos botões de curtir
  const likeButtons = document.querySelectorAll('.like-btn');

  likeButtons.forEach(button => {
    button.addEventListener('click', () => {
      const countSpan = button.querySelector('.like-count');
      let currentLikes = parseInt(countSpan.textContent);
      countSpan.textContent = currentLikes + 1;
    });
  });

  // Lógica do formulário de newsletter
  const form = document.getElementById('newsletter-form');
  const emailInput = document.getElementById('email-input');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = emailInput.value;
    
    if (email) {
      alert(`Obrigado por se inscrever! Enviaremos as novidades para: ${email}`);
      emailInput.value = '';
    }
  });
});