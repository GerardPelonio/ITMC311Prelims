document.addEventListener('DOMContentLoaded', function () {
  document.getElementById('loginForm').addEventListener('submit', async function (event) {
    event.preventDefault();
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    const authKeyInput = document.getElementById('authKey');
    let authKey = '';
    if (authKeyInput) {
      authKey = authKeyInput.value.trim();
    }
    const result = document.getElementById('result');
    result.textContent = '';
    result.style.color = '#333';

    if (!username || !password || !authKey) {
      result.textContent = 'Please enter username, password, and authentication key.';
      result.style.color = 'red';
      return;
    }

    try {
      const body = { username: username, password: password, authKey: authKey };
      const response = await fetch('https://prelim-exam.onrender.com/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      const data = await response.json();
      if (response.ok && data.code && data.id) {
  // Optional: save for later steps
  localStorage.setItem('itmc_code', data.code);
  localStorage.setItem('itmc_id', data.id);
      } else if (data.message) {
        let errorMsg = data.message;
        if (data.id || data.code) {
          errorMsg += '\n';
          if (data.id) errorMsg += `ID: ${data.id}\n`;
          if (data.code) errorMsg += `Code: ${data.code}`;
        }
        result.textContent = errorMsg;
        result.style.color = 'red';
      } else {
        result.textContent = 'Login failed.';
        result.style.color = 'red';
      }
    } catch (err) {
      result.textContent = 'Network or server error.';
      result.style.color = 'red';
    }
  });
});
