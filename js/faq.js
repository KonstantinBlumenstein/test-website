document.addEventListener('DOMContentLoaded', function() {
    const createTicketBtn = document.getElementById('createTicketBtn');
    const sendTicketBtn = document.getElementById('sendTicketBtn');
    const ticketReason = document.getElementById('ticketReason');
    const ticketMessage = document.getElementById('ticketMessage');
    const ticketsList = document.getElementById('ticketsList');
    const noTicketsMsg = document.getElementById('noTicketsMsg');
    const ticketFormPanel = document.getElementById('ticketFormPanel');

    let tickets = JSON.parse(localStorage.getItem('betmane_tickets') || '[]');

    function renderTickets() {
        ticketsList.innerHTML = '';
        
        if (tickets.length === 0) {
            noTicketsMsg.style.display = 'block';
        } else {
            noTicketsMsg.style.display = 'none';
            
            tickets.forEach((ticket, index) => {
                const ticketEl = document.createElement('div');
                ticketEl.className = 'ticket-item';
                ticketEl.innerHTML = `
                    <div class="ticket-item-header">
                        <span class="ticket-id">Ticket #${ticket.id}</span>
                        <span class="ticket-status ${ticket.status}">${ticket.status}</span>
                    </div>
                    <div class="ticket-reason">${ticket.reason}</div>
                `;
                ticketEl.addEventListener('click', () => showTicketDetails(ticket));
                ticketsList.appendChild(ticketEl);
            });
        }
    }

    function showTicketDetails(ticket) {
        document.querySelectorAll('.ticket-item').forEach(el => el.classList.remove('active'));
        event.currentTarget.classList.add('active');
    }

    function generateTicketId() {
        return Math.floor(100000 + Math.random() * 900000);
    }

    function getReasonText(value) {
        const reasons = {
            'technical': 'Technical issue',
            'payment': 'Payment problem',
            'account': 'Account issue',
            'betting': 'Betting question',
            'other': 'Other'
        };
        return reasons[value] || value;
    }

    createTicketBtn.addEventListener('click', function() {
        ticketFormPanel.style.display = 'block';
        ticketReason.value = '';
        ticketMessage.value = '';
    });

    sendTicketBtn.addEventListener('click', function() {
        const reason = ticketReason.value;
        const message = ticketMessage.value.trim();

        if (!reason) {
            alert('Please choose a reason');
            return;
        }

        if (!message) {
            alert('Please describe your issue');
            return;
        }

        const newTicket = {
            id: generateTicketId(),
            reason: getReasonText(reason),
            message: message,
            status: 'open',
            createdAt: new Date().toISOString()
        };

        tickets.unshift(newTicket);
        localStorage.setItem('betmane_tickets', JSON.stringify(tickets));

        ticketReason.value = '';
        ticketMessage.value = '';

        renderTickets();

        alert('Ticket created successfully! Ticket #' + newTicket.id);
    });

    renderTickets();
});
