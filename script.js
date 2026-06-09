// Pilot component metadata aligned with pages/components/*.html (hero + taxonomy overview)
const components = [
    {
        id: "accordions",
        name: "Accordions",
        description: "An Accordion is a container component that groups two or more vertically stacked collapsible sections (Accordion Sections). Each section has a header that users can click to expand or collapse its content.",
        taxonomyStatus: "ready-for-review",
        domain: "Core",
        category: "containers",
        categoryId: "containers",
        structure: "compound",
        frameworks: ["Lightning Web Component (GA)", "HTML Blueprint (GA)", "Figma Library (GA)"],
        agentic: true,
        related: ["Tabs", "Tree"],
        states: 10
    },
    {
        id: "avatar",
        name: "Avatar",
        description: "A visual representation of an object, such as a user or account. Avatars display an image, initials, or a fallback icon when the image is unavailable.",
        taxonomyStatus: "ready-for-review",
        domain: "Core",
        category: "Images (visual)",
        categoryId: "images-visual",
        structure: "atomic",
        frameworks: ["Lightning Web Component (GA)", "HTML Blueprint (GA)", "Figma Library (GA)"],
        agentic: true,
        related: ["Avatar Group", "Icon"],
        states: 7
    },
    {
        id: "badges",
        name: "Badges",
        description: "A label that holds a small amount of information, such as the number of unread notifications or a status. Badges can be text-only or include an icon before or after the text.",
        taxonomyStatus: "ready-for-review",
        domain: "Core",
        category: "Notifications",
        categoryId: "notifications",
        structure: "atomic",
        frameworks: ["Lightning Web Component (GA)", "HTML Blueprint (GA)", "Figma Library (GA)"],
        agentic: true,
        related: ["Pills", "Counter", "Label"],
        states: 1
    },
    {
        id: "buttons",
        name: "Buttons",
        description: "Buttons communicate actions that users can take. They are used to initialize an action, either in the background or foreground of an experience.",
        taxonomyStatus: "ready-for-review",
        domain: "Core",
        category: "Actions & menus",
        categoryId: "actions-menu",
        structure: "atomic",
        frameworks: ["Lightning Web Component (GA)", "HTML Blueprint (GA)", "Figma Library (GA)"],
        agentic: true,
        related: ["Button Icons", "Button Groups", "Split Buttons"],
        states: 8
    },
    {
        id: "text-inputs",
        name: "Text Inputs",
        description: "A compound component consisting of a Field Label, Input Field, and Support Text. The Field Label includes an optional button icon that triggers a tooltip. These field-level elements are shared across other form components (dropdowns, textareas, checkboxes, etc.).",
        taxonomyStatus: "not-started",
        domain: "Core",
        category: "input",
        categoryId: "input",
        structure: "compound",
        frameworks: ["Lightning Web Component (GA)", "HTML Blueprint (GA)", "Figma Library (GA)"],
        agentic: true,
        related: ["Textarea", "Combobox"],
        states: 13
    },
    {
        id: "toggle-switch",
        name: "Toggle Switch",
        description: "A binary control that lets users choose between two values (on/off). Unlike a checkbox, a toggle is self-contained and is designed for a single form field; when switched, the change typically saves immediately.",
        taxonomyStatus: "ready-for-review",
        domain: "Core",
        category: "Input",
        categoryId: "input",
        structure: "atomic",
        frameworks: ["Lightning Web Component (GA)", "HTML Blueprint (GA)", "Figma Library (GA)"],
        agentic: true,
        related: ["Checkbox", "Checkbox Button Group", "Radio Group"],
        states: 8
    },
    {
        id: "toast",
        name: "Toast",
        description: "Toasts provide immediate feedback to a user without disrupting their current task. The toast content is meant to be short and contextual, and provide the user with the information they need to know without getting in their way. They are positioned near the top of the screen and centered to ensure they are easily noticeable and visually balanced.",
        taxonomyStatus: "ready-for-review",
        domain: "Core",
        category: "notifications",
        categoryId: "notifications",
        structure: "recipe",
        frameworks: ["Lightning Web Component (GA)", "HTML Blueprint (GA)", "Figma Library (GA)"],
        agentic: true,
        related: ["Alert", "Prompt", "Banner", "Modal"],
        states: 5
    },
    {
        id: "popovers",
        name: "Popovers",
        description: "Popovers are contextual overlay components that display additional content, forms, or actions. They can appear as tooltips, dialogs, walkthroughs, or feature callouts triggered by user interaction or system events.",
        taxonomyStatus: "not-started",
        domain: "Core",
        category: "containers",
        categoryId: "containers",
        structure: "recipe",
        frameworks: ["HTML Blueprint (GA)", "Figma Library (GA)"],
        agentic: true,
        related: ["Tooltips", "Modals", "Prompts"],
        states: 11
    }
];

// Decision tree state
let currentDecisionStep = 0;

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    renderComponents();
    setupFilters();
    
    // Setup reset filters button
    const resetButton = document.getElementById('reset-filters');
    if (resetButton) {
        resetButton.addEventListener('click', resetFilters);
    }
});

// Component Explorer Functions
function renderComponents(filteredComponents = components) {
    const grid = document.getElementById('component-grid');
    grid.innerHTML = '';
    
    filteredComponents.forEach(component => {
        const card = createComponentCard(component);
        grid.appendChild(card);
    });
}

function createComponentCard(component) {
    const card = document.createElement('div');
    card.className = 'component-card';

    const implementationCount = Array.isArray(component.frameworks) ? component.frameworks.length : 0;
    const structureLabel = component.structure ? component.structure.charAt(0).toUpperCase() + component.structure.slice(1) : '—';

    card.innerHTML = `
        <div class="component-header">
            <div class="component-name">${component.name}</div>
            <div class="component-badges">
                <span class="badge badge-core">${component.domain}</span>
                <span class="badge badge-category">${component.category}</span>
            </div>
        </div>
        <div class="component-details">
            <div class="component-detail">
                <span class="detail-label">Component structure:</span>
                <span class="detail-value">${structureLabel}</span>
            </div>
            <div class="component-detail">
                <span class="detail-label">States:</span>
                <span class="detail-value">${component.states}</span>
            </div>
            <div class="component-detail">
                <span class="detail-label">Implementations:</span>
                <span class="detail-value">${implementationCount}</span>
            </div>
        </div>
        <div class="component-action">
            <button class="btn-explore" onclick="navigateToComponent('${component.id}')">
                View Component →
            </button>
        </div>
    `;

    return card;
}

// Navigation function for component details
function navigateToComponent(componentId) {
    window.location.href = `components/${componentId}.html`;
}


function setupFilters() {
    // Setup custom dropdowns
    const dropdowns = document.querySelectorAll('.custom-dropdown');
    
    dropdowns.forEach(dropdown => {
        // Initialize with empty value
        dropdown.dataset.value = '';
        
        // Mark first option as selected by default
        const firstOption = dropdown.querySelector('.dropdown-option[data-value=""]');
        if (firstOption) {
            firstOption.classList.add('selected');
        }
        const selected = dropdown.querySelector('.dropdown-selected');
        const options = dropdown.querySelectorAll('.dropdown-option');
        
        // Toggle dropdown open/close
        selected.addEventListener('click', (e) => {
            e.stopPropagation();
            // Close other dropdowns
            dropdowns.forEach(other => {
                if (other !== dropdown) {
                    other.classList.remove('open');
                }
            });
            dropdown.classList.toggle('open');
        });
        
        // Handle option selection
        options.forEach(option => {
            option.addEventListener('click', (e) => {
                e.stopPropagation();
                
                // Update selected text
                const selectedText = dropdown.querySelector('.selected-text');
                selectedText.textContent = option.textContent;
                
                // Update selected visual state
                options.forEach(opt => opt.classList.remove('selected'));
                option.classList.add('selected');
                
                // Store selected value
                dropdown.dataset.value = option.dataset.value;
                
                // Close dropdown
                dropdown.classList.remove('open');
                
                // Apply filters
                applyFilters();
            });
        });
    });
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', () => {
        dropdowns.forEach(dropdown => {
            dropdown.classList.remove('open');
        });
    });
}

function applyFilters() {
    const frameworkValue = document.getElementById('framework-filter')?.dataset.value || '';
    const categoryValue = document.getElementById('category-filter')?.dataset.value || '';
    const statusValue = document.getElementById('status-filter')?.dataset.value || '';

    const filtered = components.filter(component => {
        const frameworkMatch = !frameworkValue || (Array.isArray(component.frameworks) &&
            component.frameworks.includes(frameworkValue));
        const categoryMatch = !categoryValue || component.categoryId === categoryValue;
        const statusMatch = !statusValue || component.taxonomyStatus === statusValue;

        return frameworkMatch && categoryMatch && statusMatch;
    });

    renderComponents(filtered);
}

function resetFilters() {
    // Reset all dropdown values and visual states
    const dropdowns = document.querySelectorAll('.custom-dropdown');
    
    dropdowns.forEach(dropdown => {
        // Reset data value
        dropdown.dataset.value = '';
        
        // Reset selected text to default
        const selectedText = dropdown.querySelector('.selected-text');
        const firstOption = dropdown.querySelector('.dropdown-option[data-value=""]');
        if (selectedText && firstOption) {
            selectedText.textContent = firstOption.textContent;
        }
        
        // Reset visual selected state
        const options = dropdown.querySelectorAll('.dropdown-option');
        options.forEach(option => option.classList.remove('selected'));
        if (firstOption) {
            firstOption.classList.add('selected');
        }
        
        // Close dropdown if open
        dropdown.classList.remove('open');
    });
    
    // Re-render all components
    renderComponents(components);
}



// Smooth scrolling for navigation links (only for anchor links)
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        // Only prevent default for anchor links (starting with #)
        if (href.startsWith('#')) {
            e.preventDefault();
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
                
                // Update active nav link
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                this.classList.add('active');
            }
        }
        // For other links (external pages), let the default behavior happen
    });
});

// Add loading animation for component cards
function addLoadingAnimation() {
    const cards = document.querySelectorAll('.component-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.classList.add('fade-in-up');
    });
}

// Initialize animations on page load
window.addEventListener('load', function() {
    addLoadingAnimation();
});
