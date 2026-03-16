// Array to store wishes
let wishes = [];

// Load wishes from localStorage on page load
window.addEventListener('DOMContentLoaded', () => {
    loadWishesFromStorage();
    displayWishes();
    setupFormValidation();
});

// Handle form submission
document.getElementById('wishForm').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const wish = {
        id: Date.now(),
        recipientName: document.getElementById('recipientName').value,
        birthDate: document.getElementById('birthDate').value,
        yourName: document.getElementById('yourName').value,
        wishMessage: document.getElementById('wishMessage').value,
        category: document.getElementById('category').value,
        createdAt: new Date().toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        })
    };
    
    wishes.unshift(wish);
    saveWishesToStorage();
    displayWishes();
    
    // Reset form
    document.getElementById('wishForm').reset();
    document.getElementById('charCount').textContent = '0';
    
    // Show success message
    showNotification('Wish sent successfully! 🎉');
    
    // Scroll to gallery
    setTimeout(() => {
        scrollToSection('gallery');
    }, 500);
});

// Character count functionality
document.getElementById('wishMessage').addEventListener('input', (e) => {
    const count = e.target.value.length;
    document.getElementById('charCount').textContent = count;
    
    if (count > 500) {
        e.target.value = e.target.value.substring(0, 500);
        document.getElementById('charCount').textContent = '500';
    }
});

// Display wishes in gallery
function displayWishes(filter = 'all') {
    const container = document.getElementById('wishesContainer');
    container.innerHTML = '';
    
    const filteredWishes = filter === 'all' 
        ? wishes 
        : wishes.filter(wish => wish.category === filter);
    
    if (filteredWishes.length === 0) {
        container.innerHTML = '<p class="no-wishes">No wishes yet. Be the first to send one! 🎂</p>';
        return;
    }
    
    filteredWishes.forEach((wish, index) => {
        const card = createWishCard(wish);
        container.appendChild(card);
        
        // Stagger animation
        setTimeout(() => {
            card.style.animationDelay = `${index * 0.1}s`;
        }, 0);
    });
}

// Create wish card element
function createWishCard(wish) {
    const card = document.createElement('div');
    card.className = 'wish-card';
    card.innerHTML = `
        <div class="wish-header">
            <div class="wish-recipient">
                🎁 ${escapeHtml(wish.recipientName)}
            </div>
            <span class="wish-category">${wish.category}</span>
        </div>
        <p class="wish-message">"${escapeHtml(wish.wishMessage)}"</p>
        <div class="wish-footer">
            <span>From: ${escapeHtml(wish.yourName)}</span>
            <span class="wish-date">${wish.createdAt}</span>
        </div>
    `;
    return card;
}

// Filter wishes by category
function filterWishes(category) {
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    displayWishes(category);
}

// Save wishes to localStorage
function saveWishesToStorage() {
    localStorage.setItem('birthdayWishes', JSON.stringify(wishes));
}

// Load wishes from localStorage
function loadWishesFromStorage() {
    const stored = localStorage.getItem('birthdayWishes');
    if (stored) {
        wishes = JSON.parse(stored);
    }
}

// Scroll to section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #4ECDC4, #45D9D9);
        color: #000;
        padding: 1rem 2rem;
        border-radius: 8px;
        font-weight: bold;
        z-index: 1000;
        animation: slideInRight 0.3s ease;
        box-shadow: 0 4px 15px rgba(78, 205, 196, 0.4);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Setup form validation
function setupFormValidation() {
    const form = document.getElementById('wishForm');
    
    form.addEventListener('input', (e) => {
        if (e.target.type === 'text' || e.target.type === 'date' || e.target.type === 'textarea') {
            // Remove special characters from name fields
            if (e.target.id === 'recipientName' || e.target.id === 'yourName') {
                e.target.value = e.target.value.replace(/[^a-zA-Z\s]/g, '');
            }
        }
    });
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// Add keyframe animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
    
    .no-wishes {
        text-align: center;
        color: #888;
        padding: 2rem;
        font-size: 1.1rem;
        grid-column: 1 / -1;
    }
`;
document.head.appendChild(style);
