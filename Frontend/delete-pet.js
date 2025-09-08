document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('deletePetForm');
  const result = document.getElementById('deleteResult');

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    const petId = document.getElementById('petId').value.trim();
    result.innerHTML = '';
    if (!petId) {
      result.textContent = 'Please enter the Pet ID.';
      result.style.color = 'red';
      return;
    }
    try {
      const response = await fetch(`https://prelim-exam.onrender.com/pets/${petId}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' }
      });
      const data = await response.json();
      if (response.ok) {
        result.innerHTML = `<div class='delete-success'>Pet deleted successfully!</div>`;
        result.innerHTML += `<div class='delete-json'><pre>${JSON.stringify(data, null, 2)}</pre></div>`;
      } else {
        result.textContent = data.message || 'Failed to delete pet.';
        result.style.color = 'red';
      }
    } catch (err) {
      result.textContent = 'Network or server error.';
      result.style.color = 'red';
    }
  });
});
