document.addEventListener('DOMContentLoaded', function () {
  const btn = document.getElementById('fetchAges');
  const result = document.getElementById('agesResult');

  btn.addEventListener('click', async function () {
    result.innerHTML = '';
    try {
      const response = await fetch('https://prelim-exam.onrender.com/stats/users/ages');
      const data = await response.json();
      if (response.ok && data) {
        result.innerHTML += `<div class='ages-json'><pre>${JSON.stringify(data, null, 2)}</pre></div>`;
      } else {
        result.textContent = data.message || 'Failed to fetch ages.';
        result.style.color = 'red';
      }
    } catch (err) {
      result.textContent = 'Network or server error.';
      result.style.color = 'red';
    }
  });
});
