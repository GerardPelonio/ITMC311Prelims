document.addEventListener('DOMContentLoaded', function () {
  document.getElementById('signupForm').addEventListener('submit', async function (event) {
    event.preventDefault();
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
  const age = parseInt(document.getElementById('age').value.trim(), 10);
    const result = document.getElementById('result');
    result.textContent = '';
    result.style.color = '#333';

    if (!username || !password || isNaN(age)) {
      result.textContent = 'Please enter username, password, and age.';
      result.style.color = 'red';
      return;
    }

    try {
      const response = await fetch('https://prelim-exam.onrender.com/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ 
  username: username, 
  password: password, 
  age: Number(age) 
})
      });
      const data = await response.json();
      if (response.ok && data.answer) {
        result.textContent = `ITMC${data.answer}`;
        result.style.color = 'green';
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
        result.textContent = 'Signup failed.';
        result.style.color = 'red';
      }
    } catch (err) {
      result.textContent = 'Network or server error.';
      result.style.color = 'red';
    }
    });
    // Redirect to login.html on signup form submit
    signupForm.addEventListener('submit', function(e) {
      e.preventDefault();
      setTimeout(function() {
        window.location.href = 'login.html';
      }, 5000);
    });
});