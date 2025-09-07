document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('viewPetsForm');
  const result = document.getElementById('petsResult');

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    const userId = document.getElementById('userId').value.trim();
    result.innerHTML = '';

    if (!userId) {
      result.textContent = 'Please enter your User ID.';
      result.style.color = 'red';
      return;
    }

    try {
      const response = await fetch(`https://prelim-exam.onrender.com/users/${userId}/pets`);
      const data = await response.json();
      if (response.ok && Array.isArray(data.pets)) {
        result.innerHTML = `<div class='pet-success'>"ITMC{7. Wow Ang Galing!}. Now, can you try fetching all pets in /pets endpoint?"`;
        if (data.pets.length === 0) {
          result.innerHTML += '<div class="pet-success">No pets found for this user.</div>';
        } else {
          data.pets.forEach(pet => {
            result.innerHTML += `<div class="pet-item">
              <strong>Pet ID:</strong> ${pet.petId || pet._id || ''}<br>
              <strong>Name:</strong> ${pet.name || ''}<br>
              <strong>Type:</strong> ${pet.type || ''}<br>
              <strong>Raw JSON:</strong> <pre>${JSON.stringify(pet, null, 2)}</pre>
            </div>`;
          });
        }
      } else {
        result.textContent = data.message || 'Failed to fetch pets.';
        result.style.color = 'red';
      }
    } catch (err) {
      result.textContent = 'Network or server error.';
      result.style.color = 'red';
    }
  });
});
