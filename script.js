document.addEventListener('DOMContentLoaded', function () {
  const form = document.querySelector('.contact-form');

  if (form) {
    emailjs.init({
      publicKey: 'B4GmWyWNtIYpRPZ0w'
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      const status = form.querySelector('.form-status');
      const button = form.querySelector('button[type="submit"]');

      button.disabled = true;
      button.textContent = 'Enviando...';
      status.textContent = '';

      emailjs
        .sendForm('service_b0hyccu', 'template_2px9nwi', form)
        .then(function () {
          status.textContent = 'Mensagem enviada com sucesso!';
          form.reset();
        })
        .catch(function (error) {
          console.error('ERRO EMAILJS:', error);

          status.textContent =
            'Erro: ' + (error.text || 'verifique o Console (F12).');
        })
        .finally(function () {
          button.disabled = false;
          button.textContent = 'Enviar mensagem';
        });
    });
  }
}); 
