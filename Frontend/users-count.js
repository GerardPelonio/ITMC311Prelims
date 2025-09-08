document.addEventListener('DOMContentLoaded', function () {
  const btn = document.getElementById('fetchCount');
  const result = document.getElementById('countResult');

  btn.addEventListener('click', async function () {
    result.innerHTML = '';
    try {
      const response = await fetch('https://prelim-exam.onrender.com/stats/users/count');
      const data = await response.json();
      if (response.ok && data) {
        result.innerHTML += `<div class='count-json'><pre>${JSON.stringify(data, null, 2)}</pre></div>`;
      } else {
        result.textContent = data.message || 'Failed to fetch user count.';
        result.style.color = 'red';
      }
    } catch (err) {
      result.textContent = 'Network or server error.';
      result.style.color = 'red';
    }
  });
});
