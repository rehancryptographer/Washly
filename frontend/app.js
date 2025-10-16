const API = 'http://localhost:4000/api'; // change if backend hosted elsewhere

// Utility function for POST requests
async function postJSON(url, body) {
    const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
    });
    return res.json();
}

// Load dynamic services from backend
async function loadServices() {
    try {
        const res = await fetch(API + '/services');
        const services = await res.json();
        const serviceSelect = document.getElementById('service');
        const container = document.querySelector('.service-cards');

        container.innerHTML = '';
        serviceSelect.innerHTML = '';

        services.forEach(s => {
            // Populate dropdown
            const option = document.createElement('option');
            option.value = s.name;
            option.dataset.price = s.price;
            option.textContent = `${s.name} - $${s.price}`;
            serviceSelect.appendChild(option);

            // Populate service cards
            const card = document.createElement('div');
            card.className = 'service-card';
            card.innerHTML = `<h3>${s.name}</h3><p>Price: $${s.price}</p><p>Duration: ${s.duration} mins</p>`;
            container.appendChild(card);
        });

    } catch (err) {
        console.error('Error loading services:', err);
    }
}

// Load bookings and render dynamically
async function refreshBookings() {
    try {
        const res = await fetch(API + '/bookings');
        const list = await res.json();
        const container = document.getElementById('bookings');
        container.innerHTML = '';

        if (!Array.isArray(list) || list.length === 0) {
            container.innerHTML = '<div class="booking">No bookings yet</div>';
            return;
        }

        list.forEach(b => {
            const el = document.createElement('div');
            el.className = 'booking';
            el.innerHTML = `
        <strong>${b.service}</strong> — $${b.price || 30} <br>
        ${b.address} <br>
        Customer: ${b.customer?.name || b.customer?.name || '—'} <br>
        Tech: ${b.technician?.name || 'Not assigned yet'} <br>
        Status: ${b.status || 'pending'}
      `;
            container.appendChild(el);
        });
    } catch (err) {
        console.error('Error loading bookings:', err);
    }
}

// Handle booking submission
document.getElementById('book').addEventListener('click', async () => {
    const name = document.getElementById('name').value.trim() || 'Guest';
    const phone = document.getElementById('phone').value.trim() || '';
    const serviceSelect = document.getElementById('service');
    const service = serviceSelect.value;
    const price = Number(serviceSelect.options[serviceSelect.selectedIndex].dataset.price || 30);
    const address = document.getElementById('address').value.trim() || 'Unknown address';
    const locRaw = document.getElementById('location').value || '42.3314,-83.0458';

    // Convert frontend lat,lng to backend [lng, lat]
    const parts = locRaw.split(',').map(s => s.trim());
    let lat = parseFloat(parts[0]);
    let lng = parseFloat(parts[1]);
    if (isNaN(lat) || isNaN(lng)) {
        lat = 42.3314; // fallback to Detroit center
        lng = -83.0458;
    }
    const location = [lng, lat];

    const payload = {
        customer: { name, phone },
        service,
        price,
        address,
        location
    };

    try {
        const resp = await postJSON(API + '/bookings', payload);
        alert('Booking placed! ' + (resp.technician ? `Assigned to ${resp.technician.name}` : 'No tech nearby yet.'));
        await refreshBookings();
    } catch (err) {
        console.error('Error creating booking:', err);
        alert('Error creating booking');
    }
});

// Initial load
loadServices().then(refreshBookings);
