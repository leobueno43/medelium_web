// ========================================
// MÉDÉLIUM - JavaScript Principal
// ========================================

// === HEADER SCROLL EFFECT ===
let lastScrollY = window.scrollY;
let ticking = false;

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            const header = document.getElementById('header');
            const currentScrollY = window.scrollY;
            
            // Ajouter classe scrolled pour effet visuel
            if (currentScrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
            
            // Cacher/Montrer le header selon direction du scroll
            if (currentScrollY > lastScrollY && currentScrollY > 100) {
                // Scroll vers le bas - cacher header
                header.classList.add('header-hidden');
            } else {
                // Scroll vers le haut - montrer header
                header.classList.remove('header-hidden');
            }
            
            lastScrollY = currentScrollY;
            ticking = false;
        });
        
        ticking = true;
    }
});

// === MOBILE MENU TOGGLE ===
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        
        // Animate burger icon
        const spans = menuToggle.querySelectorAll('span');
        spans[0].style.transform = navLinks.classList.contains('active') 
            ? 'rotate(45deg) translate(8px, 8px)' 
            : 'none';
        spans[1].style.opacity = navLinks.classList.contains('active') ? '0' : '1';
        spans[2].style.transform = navLinks.classList.contains('active') 
            ? 'rotate(-45deg) translate(8px, -8px)' 
            : 'none';
    });
}

// Close menu when clicking on a link
const navItems = navLinks?.querySelectorAll('a');
navItems?.forEach(item => {
    item.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const spans = menuToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// === SCROLL REVEAL ANIMATION ===
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
        }
    });
}, observerOptions);

// Observe all elements with scroll-reveal class
document.addEventListener('DOMContentLoaded', () => {
    const revealElements = document.querySelectorAll('.scroll-reveal');
    revealElements.forEach(el => observer.observe(el));
});

// === COPY IP FUNCTION ===
function copyIP() {
    const ip = 'play.medelium.fr';
    
    // Modern clipboard API
    if (navigator.clipboard) {
        navigator.clipboard.writeText(ip).then(() => {
            showNotification('IP copiée : ' + ip);
        }).catch(err => {
            console.error('Erreur lors de la copie :', err);
            fallbackCopyIP(ip);
        });
    } else {
        fallbackCopyIP(ip);
    }
}

// Fallback for older browsers
function fallbackCopyIP(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    document.body.appendChild(textArea);
    textArea.select();
    
    try {
        document.execCommand('copy');
        showNotification('IP copiée : ' + text);
    } catch (err) {
        console.error('Erreur lors de la copie :', err);
    }
    
    document.body.removeChild(textArea);
}

// === NOTIFICATION SYSTEM ===
function showNotification(message) {
    // Check if notification already exists
    let notification = document.querySelector('.notification');
    
    if (!notification) {
        notification = document.createElement('div');
        notification.className = 'notification';
        document.body.appendChild(notification);
    }
    
    notification.textContent = message;
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Add notification styles dynamically
const style = document.createElement('style');
style.textContent = `
    .notification {
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        background: linear-gradient(135deg, #1FB6E1, #1a9ec7);
        color: #E8EDF2;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        font-family: 'Inter', sans-serif;
        font-size: 0.95rem;
        font-weight: 500;
        box-shadow: 0 8px 32px rgba(31, 182, 225, 0.4);
        transform: translateY(150px);
        opacity: 0;
        transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        z-index: 10000;
        pointer-events: none;
    }
    
    .notification.show {
        transform: translateY(0);
        opacity: 1;
    }
    
    @media (max-width: 768px) {
        .notification {
            right: 1rem;
            left: 1rem;
            bottom: 1rem;
        }
    }
`;
document.head.appendChild(style);

// === SMOOTH SCROLL FOR ANCHOR LINKS ===
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href.includes('#')) {
            e.preventDefault();
            const targetId = href.split('#')[1];
            const target = document.getElementById(targetId);
            
            if (target) {
                const headerOffset = 100;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// === SERVER STATUS (Example - replace with actual API) ===
async function updateServerStatus() {
    // This is a placeholder. Replace with your actual server status API
    const statusElement = document.querySelector('.status-online, .status-offline');
    
    if (!statusElement) return;
    
    try {
        // Example API call - replace with your actual endpoint
        // const response = await fetch('https://api.mcsrvstat.us/2/play.medelium.fr');
        // const data = await response.json();
        
        // Placeholder for demonstration
        const isOnline = true; // Replace with: data.online
        const players = 24; // Replace with: data.players.online
        
        if (isOnline) {
            statusElement.textContent = 'En ligne';
            statusElement.className = 'status-value status-online';
        } else {
            statusElement.textContent = 'Hors ligne';
            statusElement.className = 'status-value status-offline';
        }
        
        const playersElement = document.querySelector('.status-item:nth-child(2) .status-value');
        if (playersElement) {
            playersElement.textContent = `${players}/100`;
        }
    } catch (error) {
        console.error('Erreur lors de la récupération du statut:', error);
    }
}

// Update status on page load and every 60 seconds
if (document.querySelector('.status-bar')) {
    updateServerStatus();
    setInterval(updateServerStatus, 60000);
}

// === ACTIVE PAGE HIGHLIGHTING ===
document.addEventListener('DOMContentLoaded', () => {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
});
