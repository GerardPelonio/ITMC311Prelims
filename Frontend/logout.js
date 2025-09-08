document.addEventListener('DOMContentLoaded', function () {
  const btn = document.getElementById('logoutBtn');
  const result = document.getElementById('logoutResult');

  btn.addEventListener('click', async function () {
    result.innerHTML = '';
    try {
      const response = await fetch('https://prelim-exam.onrender.com/logout', { method: 'POST' });
      const data = await response.json();
      if (response.ok && data && data.message && data.message.includes('ITMC{15.')) {
        result.innerHTML = `<div class='logout-success'>${data.message}</div>`;
      } else if (response.ok && data) {
        result.innerHTML = `<div class='logout-json'><pre>${JSON.stringify(data, null, 2)}</pre></div>`;
      } else {
        result.textContent = (data && data.message) ? data.message : 'Failed to log out.';
        result.style.color = 'red';
      }
    } catch (err) {
      result.textContent = 'Network or server error.';
      result.style.color = 'red';
    }
  });
});
