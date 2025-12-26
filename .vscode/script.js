// Global variables
let allTemplates = [];

// DOM elements
const templateGrid = document.getElementById('templateGrid');
const searchInput = document.getElementById('searchInput');
const loadingDiv = document.getElementById('loading');
const errorDiv = document.getElementById('error');
const noResultsDiv = document.getElementById('noResults');

// Fetch templates from PHP API
async function fetchTemplates() {
    try {
        loadingDiv.style.display = 'block';
        errorDiv.style.display = 'none';
        
        const response = await fetch('api.php');
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (data.success) {
            allTemplates = data.templates;
            displayTemplates(allTemplates);
        } else {
            throw new Error(data.error || 'Failed to fetch templates');
        }
    } catch (error) {
        console.error('Error fetching templates:', error);
        errorDiv.textContent = `Error loading templates: ${error.message}`;
        errorDiv.style.display = 'block';
        templateGrid.innerHTML = '';
    } finally {
        loadingDiv.style.display = 'none';
    }
}

// Display templates in the grid
function displayTemplates(templates) {
    templateGrid.innerHTML = '';
    
    if (templates.length === 0) {
        noResultsDiv.style.display = 'block';
        return;
    }
    
    noResultsDiv.style.display = 'none';
    
    templates.forEach(template => {
        const card = createTemplateCard(template);
        templateGrid.appendChild(card);
    });
}

// Create a template card element
function createTemplateCard(template) {
    const card = document.createElement('div');
    card.className = 'template-card';
    
    card.innerHTML = `
        <img src="${template.image}" alt="${template.name}" class="template-image">
        <div class="template-info">
            <h3 class="template-name">${template.name}</h3>
            <a href="${template.link}" target="_blank" class="template-link">View Template</a>
        </div>
    `;
    
    return card;
}

// Search functionality
function searchTemplates(query) {
    const filtered = allTemplates.filter(template => 
        template.name.toLowerCase().includes(query.toLowerCase())
    );
    displayTemplates(filtered);
}

// Event listeners
searchInput.addEventListener('input', (e) => {
    searchTemplates(e.target.value);
});

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    fetchTemplates();
});
