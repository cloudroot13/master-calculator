// aguarda DOM para garantir que todos os elementos existam
document.addEventListener('DOMContentLoaded', function () {

  // elementos (verifica se existem antes de usar)
  const loginForm = document.getElementById('login-form');
  const authSection = document.getElementById('auth-section');
  const calculatorSection = document.getElementById('calculator-section');
  const gradeForm = document.getElementById('grade-form');
  const resultBox = document.getElementById('result');
  const btnLogout = document.getElementById('btn-logout');
  const siteTitle = document.getElementById('site-title');

  // função para mostrar calculadora
  function showCalculator() {
    if (authSection) authSection.classList.add('hidden');
    if (calculatorSection) calculatorSection.classList.remove('hidden');
    if (btnLogout) btnLogout.classList.remove('hidden');
    if (siteTitle) siteTitle.textContent = 'Bem-vindo!';
  }

  // função para voltar ao login
  function showLogin() {
    if (authSection) authSection.classList.remove('hidden');
    if (calculatorSection) calculatorSection.classList.add('hidden');
    if (btnLogout) btnLogout.classList.add('hidden');
    if (siteTitle) siteTitle.textContent = 'Calculadora de Notas';
    if (resultBox) { resultBox.classList.add('hidden'); resultBox.innerHTML = ''; }
  }

  // login (dados fixos)
  if (loginForm) {
    loginForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const email = (document.getElementById('login-email') || {}).value || '';
      const senha = (document.getElementById('login-pass') || {}).value || '';

      const emailCorreto = 'melhorprofessor@teste.com';
      const senhaCorreta = 'alunonota10';

      if (email.trim().toLowerCase() === emailCorreto && senha === senhaCorreta) {
        showCalculator();
      } else {
        alert('E-mail ou senha incorretos!');
      }
    });
  }

  // cálculo de média
  if (gradeForm) {
    gradeForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const n1 = Number(document.getElementById('n1').value) || 0;
      const n2 = Number(document.getElementById('n2').value) || 0;
      const n3 = Number(document.getElementById('n3').value) || 0;

      // validação básica
      if (n1 < 0 || n1 > 10 || n2 < 0 || n2 > 10 || n3 < 0 || n3 > 10) {
        alert('Insira notas entre 0 e 10.');
        return;
      }

      const media = ((n1 + n2 + n3) / 3).toFixed(2);
      if (resultBox) {
        resultBox.classList.remove('hidden');
        resultBox.innerHTML = `<p>Sua média é: <strong>${media}</strong></p>`;
      }
    });
  }

  // logout
  if (btnLogout) {
    btnLogout.addEventListener('click', function () {
      showLogin();
    });
  }

});
