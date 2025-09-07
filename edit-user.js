document.addEventListener('DOMContentLoaded', function () {
  document.getElementById('editUserForm').addEventListener('submit', async function (event) {
    event.preventDefault();
    const userId = document.getElementById('userId').value.trim();
    const authKey = document.getElementById('authKey').value.trim();
    const newUsername = document.getElementById('newUsername').value.trim();
    const result = document.getElementById('result');
    result.textContent = '';
    result.style.color = '#333';

    if (!userId || !authKey || !newUsername) {
      result.textContent = 'Please enter user ID, 6 character code, and new username.';
      result.style.color = 'red';
      return;
    }

    try {
      // PATCH request to /users/{userId}
      const response = await fetch(`https://prelim-exam.onrender.com/users/${userId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: newUsername, authKey: authKey })
      });
      const data = await response.json();
      if (response.ok && data.message) {
        result.textContent = data.message;
        result.style.color = 'green';
      } else if (data.message) {
        result.textContent = data.message;
        result.style.color = 'red';
      } else {
        result.textContent = 'Update failed.';
        result.style.color = 'red';
      }
    } catch (err) {
      result.textContent = 'Network or server error.';
      result.style.color = 'red';
    }
  });
});
