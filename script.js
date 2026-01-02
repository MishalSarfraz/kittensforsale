import { getKittens, seedInitialData } from './db.js';

// Initial Data (Seed if empty)
const initialKittens = [
    {
        id: 1,
        name: "Snowball",
        breed: "Persian Mix",
        age: "3 Months",
        gender: "Female",
        image: "images/white.png",
        status: "Available",
        description: "Snowball is a gentle soul who loves quiet cuddles and soft blankets. She's a bit shy at first but warms up quickly with treats. Perfect for a calm household.",
        color: "White"
    },
    {
        id: 2,
        name: "Tiger",
        breed: "Tabby Shorthair",
        age: "4 Months",
        gender: "Male",
        image: "images/tabby.png",
        status: "Available",
        description: "Tiger is full of energy! He loves chasing feather toys and climbing cat trees. He's very social and would do well in a home with other pets or kids.",
        color: "Brown Tabby"
    },
    {
        id: 3,
        name: "Luna",
        breed: "Calico",
        age: "2 Months",
        gender: "Female",
        image: "images/calico.png",
        status: "Adoption Pending",
        description: "Luna is a sleepy little angel. She spends most of her day napping in sunbeams. When she is awake, she's incredibly affectionate and purrs non-stop.",
        color: "Calico"
    }
];

document.addEventListener('DOMContentLoaded', async () => {
    // Seed data if needed
    await seedInitialData(initialKittens);

    const kittenGrid = document.querySelector('.kitten-grid');
    const modal = document.getElementById('profile-modal');
    const modalBody = document.getElementById('modal-body');
    const closeBtn = document.querySelector('.close-modal');

    // Fetch Kittens from DB (or LocalStorage)
    const kittens = await getKittens();
    renderKittens(kittens);

    function renderKittens(list) {
        kittenGrid.innerHTML = '';

        if (list.length === 0) {
            kittenGrid.innerHTML = '<p>No kittens available right now. Check back soon!</p>';
            return;
        }

        list.forEach(kitten => {
            const article = document.createElement('article');
            article.className = 'kitten-card';

            // Handle status class
            const statusClass = kitten.status === 'Available' ? 'available' : 'pending';

            article.innerHTML = `
                <div class="card-image">
                    <img src="${kitten.image}" alt="${kitten.name}" onerror="this.src='https://placehold.co/400x300?text=No+Image'">
                    <span class="status-badge ${statusClass}">${kitten.status}</span>
                </div>
                <div class="card-content">
                    <h3>${kitten.name}</h3>
                    <p class="breed">${kitten.breed}</p>
                    <div class="details">
                        <span><i class="icon">🎂</i> ${kitten.age}</span>
                        <span><i class="icon">${kitten.gender === 'Male' ? '♂' : '♀'}</i> ${kitten.gender}</span>
                    </div>
                    <button class="btn-outline view-profile" data-id="${kitten.id}">View Profile</button>
                </div>
            `;
            kittenGrid.appendChild(article);
        });

        // Re-attach listeners
        document.querySelectorAll('.view-profile').forEach(btn => {
            btn.addEventListener('click', () => {
                const kittenId = btn.getAttribute('data-id');
                // Use loose equality for ID matching (string vs number)
                const kitten = list.find(k => k.id == kittenId);
                if (kitten) openModal(kitten);
            });
        });
    }

    // Open Modal
    function openModal(kitten) {
        populateModal(kitten);
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }

    // Close Modal
    closeBtn.addEventListener('click', closeModal);
    window.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    function closeModal() {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
    }

    function populateModal(kitten) {
        modalBody.innerHTML = `
            <div class="modal-image">
                <img src="${kitten.image}" alt="${kitten.name}" onerror="this.src='https://placehold.co/400x300?text=No+Image'">
            </div>
            <div class="modal-info">
                <h2>${kitten.name}</h2>
                <p class="breed">${kitten.breed}</p>
                
                <div class="modal-stats">
                    <div class="stat-item">
                        <span class="stat-label">Age</span>
                        <span class="stat-value">${kitten.age}</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">Gender</span>
                        <span class="stat-value">${kitten.gender}</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">Color</span>
                        <span class="stat-value">${kitten.color}</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">Status</span>
                        <span class="stat-value" style="color: ${kitten.status === 'Available' ? '#10B981' : '#F59E0B'}">${kitten.status}</span>
                    </div>
                </div>

                <p class="modal-description">${kitten.description}</p>
                
                <button class="btn-primary" style="width: 100%" onclick="alert('Thank you for your interest in adopting ${kitten.name}! Please contact us to schedule a visit.')">
                    Adopt ${kitten.name}
                </button>
            </div>
        `;
    }

    // Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});
