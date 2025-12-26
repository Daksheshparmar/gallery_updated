// Cursor glow effect
document.addEventListener('mousemove', (e) => {
    document.body.style.setProperty('--cursor-x', e.clientX + 'px');
    document.body.style.setProperty('--cursor-y', e.clientY + 'px');
});

// Search functionality
const searchInput = document.getElementById('searchInput');
const resultCount = document.getElementById('resultCount');
const templateCards = document.querySelectorAll('.template-card');

function filterTemplates() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    let visibleCount = 0;

    templateCards.forEach(card => {
        const templateName = card.querySelector('.template-name').textContent.toLowerCase();
        const dataLink = card.getAttribute('data-link').toLowerCase();
        
        // Check if search term matches template name or link
        const matches = templateName.includes(searchTerm) || dataLink.includes(searchTerm);
        
        if (matches || searchTerm === '') {
            card.style.display = 'block';
            card.style.animation = 'fadeIn 0.5s forwards';
            visibleCount++;
        } else {
            card.style.display = 'none';
        }
    });

    // Update result count
    if (searchTerm === '') {
        resultCount.textContent = '';
    } else {
        resultCount.textContent = `${visibleCount} template${visibleCount !== 1 ? 's' : ''} found`;
        if (visibleCount === 0) {
            resultCount.textContent = 'No templates found. Try another search term.';
            resultCount.style.color = '#ff4444';
        } else {
            resultCount.style.color = '#28a745';
        }
    }
}

// Add event listener for real-time search
searchInput.addEventListener('input', filterTemplates);

// Clear search on Escape key
searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        searchInput.value = '';
        filterTemplates();
    }
});

// Handle image loading errors - show gradient background with icon
document.querySelectorAll('.template-image img').forEach(img => {
    img.addEventListener('error', function() {
        this.style.display = 'none';
        // Icon will be visible as fallback
    });
    
    // Also hide image if it takes too long to load
    setTimeout(() => {
        if (!img.complete) {
            img.style.display = 'none';
        }
    }, 5000);
});

// Copy link functionality
document.querySelectorAll('.copy-btn').forEach(button => {
    button.addEventListener('click', function(e) {
        e.stopPropagation();
        const card = this.closest('.template-card');
        const link = card.getAttribute('data-link');
        
        if (link && link !== '#') {
            navigator.clipboard.writeText(link).then(() => {
                const originalText = this.innerHTML;
                this.innerHTML = '<i class="fas fa-check"></i> Copied!';
                this.style.background = '#28a745';
                
                setTimeout(() => {
                    this.innerHTML = originalText;
                    this.style.background = '#006bff';
                }, 2000);
            });
        }
    });
});

// Card click to open link
document.querySelectorAll('.template-card').forEach(card => {
    card.addEventListener('click', function() {
        const link = this.getAttribute('data-link');
        if (link && link !== '#') {
            window.open(link, '_blank');
        }
    });
});

document.querySelectorAll('.template-card').forEach((card, index) => {
    card.style.animationDelay = `${index * 0.05}s`;
});

// Hamburger effect for mobile view responsiveness
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

document.addEventListener('click', (e) => {
    if (navLinks.classList.contains('active') && 
        !navLinks.contains(e.target) && 
        !hamburger.contains(e.target)) {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    }
});