const $ = selector => document.querySelector(selector);

$('#toggle-password').addEventListener('click', event => {
  const button = event.currentTarget;
  const input = $('#login-password');
  const isVisible = input.type === 'text';

  input.type = isVisible ? 'password' : 'text';
  button.setAttribute('aria-pressed', String(!isVisible));
  button.setAttribute('aria-label', isVisible ? 'Show password' : 'Hide password');
});

$('#login-form').addEventListener('submit', event => {
  event.preventDefault();
  const name = $('#login-name').value.trim().toLowerCase();
  const password = $('#login-password').value;
  const allowedNames = ['amaya', 'chiranjit'];

  if (!allowedNames.includes(name) || password !== 'amayacdas43') {
    alert('Unauthorised Acces! Unknown Persons Cannot Get Into This Site. This is Only For Some Specials. You can get the password only from Rahul.');
    return;
  }

  try {
    sessionStorage.setItem('valentine-authenticated', 'true');
    sessionStorage.setItem('valentine-user', name);
  } catch (error) {
    console.error('Unable to save the login session.', error);
    alert('Unable to complete login in this browser session.');
    return;
  }

  window.location.replace('../Main/index.html');
});
