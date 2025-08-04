// Add student to the table
document.querySelector('.add-btn').addEventListener('click', () => {
    const studentName = document.getElementById('student-name').value.trim();
    const rollNumber = document.getElementById('roll-number').value.trim();
  
    if (studentName && rollNumber) {
      const tableBody = document.querySelector('#attendance-table tbody');
      const newRow = document.createElement('tr');
  
      newRow.innerHTML = `
        <td>${rollNumber}</td>
        <td>${studentName}</td>
        <td>
          <button class="present">Present</button>
          <button class="absent">Absent</button>
        </td>
      `;
  
      tableBody.appendChild(newRow);
  
      // Clear inputs
      document.getElementById('student-name').value = '';
      document.getElementById('roll-number').value = '';
    } else {
      alert('Please enter both name and roll number');
    }
  });
  
  // Add present/absent functionality
  document.querySelector('#attendance-table').addEventListener('click', (event) => {
    if (event.target.classList.contains('present')) {
      alert('Marked as Present');
    } else if (event.target.classList.contains('absent')) {
      alert('Marked as Absent');
    }
  });
  
  // Redirect to Admin Page
  document.querySelector('.admin-page').addEventListener('click', () => {
    window.location.href = 'admin.html'; // Update the path to your admin page
  });