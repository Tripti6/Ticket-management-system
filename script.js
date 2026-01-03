document.addEventListener('DOMContentLoaded', () => {
    const flightForm = document.getElementById('ticket-generator-form');
    const logSection = document.getElementById('logDisplay');
    const toggleLogs = document.getElementById('viewLogsBtn');

    let tripDatabase = [];

    // Form Submission Logic
    flightForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const bookingDetails = {
            id: 'SK-' + Math.floor(Math.random() * 9000 + 1000),
            name: document.getElementById('custName').value,
            seat: document.getElementById('seatID').value,
            date: document.getElementById('journeyDate').value,
            path: `${document.getElementById('locStart').value} → ${document.getElementById('locEnd').value}`
        };

        tripDatabase.push(bookingDetails);
        updateLogTable();
        flightForm.reset();
        alert('Booking Confirmed! Your ID is: ' + bookingDetails.id);
    });

    // Toggle Visibility
    toggleLogs.addEventListener('click', () => {
        logSection.classList.toggle('hidden');
    });

    // Update Table Function
    function updateLogTable() {
        logBody.innerHTML = '';
        
        tripDatabase.forEach((entry, index) => {
            const row = `
                <tr>
                    <td style="color: #818cf8; font-weight: bold;">${entry.id}</td>
                    <td>${entry.name}</td>
                    <td><span style="background: rgba(99,102,241,0.2); padding: 4px 8px; border-radius: 6px;">${entry.seat}</span></td>
                    <td>${entry.date}</td>
                    <td>${entry.path}</td>
                    <td><button onclick="removeEntry(${index})" style="background: none; border: none; color: #ef4444; cursor: pointer;">Cancel</button></td>
                </tr>
            `;
            logBody.innerHTML += row;
        });
    }

    // Delete Function
    window.removeEntry = (index) => {
        tripDatabase.splice(index, 1);
        updateLogTable();
    };
});