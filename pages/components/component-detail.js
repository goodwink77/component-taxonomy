// Component Detail Page JavaScript

// Prefer data-component-id on body; otherwise derive from h1/title
function getComponentType() {
    const dataId = document.body.getAttribute('data-component-id');
    if (dataId) return dataId;
    const h1 = document.querySelector('h1')?.textContent || '';
    const title = document.querySelector('title')?.textContent || '';
    const componentName = h1 || title.split(' - ')[0] || '';
    return componentName.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
}

// Component JSON data embedded for fallback (file:// or fetch failure). Structure matches schema: design.states is { core, functional, systemDriven }.
const componentJSONData = {
    "accordions": {
        "component": { "id": "accordions", "name": "Accordions", "description": "A container component consisting of a wrapper (Accordion) and child sections (Accordion Section). The wrapper orchestrates 2+ vertically stacked collapsible sections. Accordion Section is bundled with Accordion—not available standalone.", "version": "1.0", "related": ["Tabs", "Tree", "Expanable Section", "Summary Detail"] },
        "taxonomy": {
            "core": { "universal": "standard", "functionalGroup": "containers", "structure": "compound" },
            "design": { "variants": ["single-expand", "multi-expand"], "styles": ["standard"], "sizes": ["medium"], "content": { "label": { "required": true }, "icon": { "supported": true, "positions": ["leading"] }, "overflowMenu": { "supported": true, "optional": true }, "nested": { "supported": true, "optional": true } }, "states": { "core": ["enabled", "hover", "focus", "focusVisible", "focusWithin", "disabled"], "functional": ["expandedCollapsed"], "systemDriven": ["loading", "hidden"] } },
            "context": { "themes": ["default", "legacy"], "modes": ["light", "dark"], "implementations": { "blueprints": { "ga": true }, "webComponent": { "ga": true, "int": false }, "figma": { "ga": true }, "platformApi": { "supported": false } } }
        }
    },
    "avatar": {
        "component": { "id": "avatar", "name": "Avatar", "description": "A visual representation of an object, such as a user or account. Avatars display an image, initials, or a fallback icon when the image is unavailable.", "version": "1.0", "related": ["Avatar Group", "Icon"] },
        "taxonomy": {
            "core": { "universal": "standard", "functionalGroup": "images (visual)", "structure": "atomic" },
            "design": { "variants": ["single", "group"], "styles": ["square", "round"], "sizes": ["x-small", "small", "medium", "large"], "content": { "imageAvatar": { "supported": true }, "initialsAvatar": { "supported": true }, "iconAvatar": { "supported": true } }, "states": { "core": ["enabled", "hover", "focus", "focusVisible", "pressed", "active", "disabled"], "functional": [], "systemDriven": [] } },
            "context": { "themes": ["default", "legacy"], "modes": ["light", "dark"], "implementations": { "blueprints": { "ga": true }, "webComponent": { "ga": true }, "figma": { "ga": true }, "platformApi": { "supported": false } } }
        }
    },
    "buttons": {
        "component": { "id": "buttons", "name": "Buttons", "description": "An interactive element that triggers an action or event when activated.", "version": "1.0", "related": ["Button Icons", "Button Groups", "Split Buttons"] },
        "taxonomy": {
            "core": { "universal": "standard", "functionalGroup": "actions & menus", "structure": "atomic" },
            "design": { "variants": ["primary (filled)", "secondary (outlined)", "tertiary (plain)"], "styles": ["brand", "neutral", "destructive", "success", "inverse"], "sizes": ["x-small", "small", "medium", "large"], "content": { "label": { "required": false }, "icon": { "supported": true, "positions": ["leading", "trailing", "only"] } }, "states": { "core": ["enabled", "hover", "focus", "focusVisible", "pressed", "active", "disabled"], "functional": [], "systemDriven": ["loading"] } },
            "context": { "themes": ["default", "legacy"], "modes": ["light", "dark"], "implementations": { "blueprints": { "ga": true }, "webComponent": { "ga": true }, "figma": { "ga": true }, "platformApi": { "supported": false } } }
        }
    },
    "text-inputs": {
        "component": { "id": "text-inputs", "name": "Text Inputs", "description": "A recipe form component consisting of a Field Label and an Input Field.", "version": "1.0" },
        "taxonomy": {
            "core": { "universal": "standard", "functionalGroup": "input", "structure": "compound" },
            "design": {
                "variants": ["single"],
                "styles": ["standard"],
                "sizes": ["medium"],
                "content": {
                    "label": { "required": false },
                    "icon": { "supported": true, "positions": ["leading", "trailing"] },
                    "supportText": { "supported": true, "leadingIcon": { "optional": true, "requiredOnErrorOrWarning": true } },
                    "inputType": { "supported": true, "types": ["text", "email", "password", "number", "search", "tel", "url"] },
                    "spinner": { "supported": true, "position": "trailing", "description": "Loading indicator shown just left of the clear button when in loading state" }
                },
                "states": { "core": ["enabled", "hover", "focus", "focusVisible", "disabled"], "functional": ["readOnly", "viewOnly", "unsavedDirty"], "systemDriven": ["loading", "required", "errorFailure"] }
            },
            "context": { "themes": ["default", "legacy"], "modes": ["light", "dark"], "implementations": { "blueprints": { "ga": true }, "webComponent": { "ga": true }, "figma": { "ga": true }, "platformApi": { "supported": false } } }
        }
    },
    "toast": {
        "component": { "id": "toast", "name": "Toast", "description": "A non-blocking notification that provides brief feedback about an operation or system event. Toasts appear temporarily and can auto-dismiss or persist until user action.", "version": "1.0" },
        "taxonomy": {
            "core": { "universal": "standard", "functionalGroup": "notifications", "structure": "compound" },
            "design": { "variants": ["standard", "small column"], "styles": ["error", "success", "info", "warning"], "sizes": ["medium", "large"], "content": { "icon": { "supported": true, "positions": ["leading"], "optional": false }, "extensions": { "title": { "required": true }, "detailText": { "optional": true }, "leadingIconRequiredOnSizes": ["large"], "leadingIconOptionalOnSizes": ["medium"] } }, "states": { "core": [], "functional": [], "systemDriven": ["visible", "hidden", "autoDismiss", "persistent", "triggered", "info", "success", "errorFailure", "warning"] } },
            "context": { "themes": ["default", "legacy"], "modes": ["light", "dark"], "implementations": { "blueprints": { "ga": true }, "figma": { "ga": true }, "platformApi": { "supported": true } } }
        }
    },
    "popovers": {
        "component": { "id": "popovers", "name": "Popovers", "description": "A contextual overlay that displays additional content, actions, or information relative to a trigger element. Popovers can contain rich content including text, forms, and interactive elements.", "version": "1.0", "related": ["Tooltip", "Prompt", "Modal"] },
        "taxonomy": {
            "core": { "universal": "standard", "functionalGroup": "containers", "structure": "recipe" },
            "design": { "variants": ["standard", "prompt"], "styles": ["neutral", "brand", "error", "warning", "dark", "feature"], "sizes": ["small", "medium", "large"], "content": { "header": { "optional": true }, "icon": { "supported": true, "positions": ["leading"], "optional": true }, "body": { "required": true }, "footer": { "optional": true }, "footerButtons": { "optional": true }, "nubbin": { "required": true, "variants": ["standard"] }, "closeButton": { "required": true }, "badge": { "optional": true }, "gripper": { "optional": true } }, "states": { "core": [], "functional": [], "systemDriven": ["visible", "hidden", "triggered", "persistent"] } },
            "context": { "themes": ["default", "legacy"], "modes": ["light", "dark"], "implementations": { "blueprints": { "ga": true }, "webComponent": { "ga": false, "int": false }, "figma": { "ga": true }, "platformApi": { "supported": false } } }
        }
    },
    "badges": {
        "component": { "id": "badges", "name": "Badges", "description": "A label that holds a small amount of information, such as the number of unread notifications or a status. Badges can be text-only or include an icon before or after the text. They do not support navigation or nested elements; use Pills for labels that contain links.", "version": "1.0", "related": ["Pills", "Counter", "Label"] },
        "taxonomy": {
            "core": { "universal": "standard", "functionalGroup": "notifications", "structure": "atomic" },
            "design": { "variants": ["text-only", "numeric"], "styles": ["default", "dark/inverse", "light", "success", "warning", "error"], "sizes": ["standard"], "content": { "label": { "required": true }, "icon": { "supported": true, "positions": ["leading", "trailing"], "optional": true } }, "states": { "core": [], "functional": ["viewOnly"], "systemDriven": [] } },
            "context": { "themes": ["default", "legacy"], "modes": ["light", "dark"], "implementations": { "blueprints": { "ga": true }, "webComponent": { "ga": true }, "platformApi": { "supported": false }, "figma": { "ga": true } } }
        }
    },
    "toggle-switch": {
        "component": { "id": "toggle-switch", "name": "Toggle Switch", "description": "A binary control that lets users choose between two values (on/off). Unlike a checkbox, a toggle is self-contained and is designed for a single form field; when switched, the change typically saves immediately. Implements a standard Checkbox Toggle blueprint pattern; commonly available as a native toggle input component.", "version": "1.0", "related": ["Checkbox", "Checkbox Button Group", "Radio Group"] },
        "taxonomy": {
            "core": { "universal": "standard", "functionalGroup": "input", "structure": "atomic" },
            "design": { "variants": ["standard", "label-hidden"], "styles": ["standard"], "sizes": ["medium"], "content": { "label": { "required": true }, "messageToggleActive": { "optional": true, "defaultLabel": "Enabled" }, "messageToggleInactive": { "optional": true, "defaultLabel": "Disabled" } }, "states": { "core": ["enabled", "hover", "focus", "focusVisible", "pressed", "disabled"], "functional": ["checked", "unchecked"], "systemDriven": [] } },
            "context": { "themes": ["default", "legacy"], "modes": ["light", "dark"], "implementations": { "blueprints": { "ga": true }, "webComponent": { "ga": true }, "platformApi": { "supported": false }, "figma": { "ga": true } } }
        }
    }
};

function getImplementationsList(impl) {
    if (!impl) return [];
    const parts = [];
    if (impl.blueprints && impl.blueprints.ga === true) parts.push('Blueprints (GA)');
    if (impl.webComponent && impl.webComponent.ga === true) parts.push('Web Component (GA)');
    if (impl.webComponent && impl.webComponent.int === true) parts.push('Web Component (INT)');
    if (impl.figma && impl.figma.ga === true) parts.push('Figma Library (GA)');
    if (impl.platformApi && impl.platformApi.supported === true) parts.push('Platform API');
    return parts;
}

function toTitleCase(str) {
    if (!str || typeof str !== 'string') return str;
    return str.split(/\s+/).map(function (word) {
        return word.split('-').map(function (part) {
            return part.charAt(0).toUpperCase() + part.slice(1).toLowerCase();
        }).join('-');
    }).join(' ');
}

function getContentSummaryParts(content) {
    if (!content) return [];
    const parts = [];
    const ext = content.extensions || {};
    if (content.label) parts.push('Label (' + (content.label.required ? 'required' : 'optional') + ')');
    if (content.icon) {
        if (content.icon.supported) {
            if (ext.leadingIconOptionalOnSizes && ext.leadingIconOptionalOnSizes.length) {
                parts.push('Leading icon required (optional on size: ' + ext.leadingIconOptionalOnSizes.join(', ') + ')');
            } else {
                const pos = content.icon.positions && content.icon.positions.length ? content.icon.positions.join('/') : '';
                const opt = content.icon.optional ? 'optional' : '';
                parts.push('Icon' + (opt || pos ? ' (' + [opt, pos].filter(Boolean).join(', ') + ')' : ''));
            }
        } else parts.push('No icon');
    }
    if (ext.title) parts.push('Title (' + (ext.title.required ? 'required' : 'optional') + ')');
    if (ext.detailText) parts.push('Detail text (' + (ext.detailText.optional ? 'optional' : 'required') + ')');
    if (ext.leadingIconRequiredOnSizes && ext.leadingIconRequiredOnSizes.length && !(ext.leadingIconOptionalOnSizes && ext.leadingIconOptionalOnSizes.length)) parts.push('Leading icon required on size: ' + ext.leadingIconRequiredOnSizes.join(', '));
    if (content.supportText) {
        if (!content.supportText.supported) parts.push('No support text');
        else if (ext.supportTextLeadingIcon && ext.supportTextLeadingIcon.requiredOnErrorOrWarning) parts.push('Support text (leading icon optional, required on error/warning)');
        else parts.push('Support text');
    }
    const inputType = ext.inputType || content.inputType;
    if (inputType && inputType.supported && inputType.types && inputType.types.length) {
        parts.push('Input type (' + inputType.types.join(', ') + ')');
    }
    const spinner = ext.spinner || content.spinner;
    if (spinner) parts.push(spinner.supported ? 'Spinner (trailing, left of clear when loading)' : 'No spinner');
    const overflowMenu = ext.overflowMenu || content.overflowMenu;
    if (overflowMenu) parts.push(overflowMenu.supported ? 'Overflow menu (' + (overflowMenu.optional ? 'optional' : 'required') + ')' : 'No overflow menu');
    const nested = ext.nested || content.nested;
    if (nested) parts.push(nested.supported ? 'Nested (' + (nested.optional ? 'optional' : 'required') + ')' : 'No nested');
    if (content.header) parts.push('Header (' + (content.header.optional ? 'optional' : 'required') + ')');
    if (content.body) parts.push('Body (' + (content.body.required ? 'required' : 'optional') + ')');
    if (content.footer) parts.push('Footer (' + (content.footer.optional ? 'optional' : 'required') + ')');
    const footerButtons = ext.footerButtons || content.footerButtons;
    if (footerButtons) parts.push('Footer buttons (' + (footerButtons.optional ? 'optional' : 'required') + ')');
    const nubbin = ext.nubbin || content.nubbin;
    if (nubbin) {
        const nubbinReq = nubbin.required ? 'required' : 'optional';
        const nubbinVariants = nubbin.variants && nubbin.variants.length ? '; ' + nubbin.variants.join(', ') + ' variant only' : '';
        parts.push('Nubbin (' + nubbinReq + nubbinVariants + ')');
    }
    if (content.closeButton) parts.push('Close button (' + (content.closeButton.required ? 'required' : 'optional') + ')');
    if (content.badge) parts.push('Badge (' + (content.badge.optional ? 'optional' : 'required') + ')');
    const gripper = ext.gripper || content.gripper;
    if (gripper) parts.push('Gripper (' + (gripper.optional ? 'optional' : 'required') + ')');
    if (content.imageAvatar && content.imageAvatar.supported) parts.push('imageAvatar');
    if (content.initialsAvatar && content.initialsAvatar.supported) parts.push('initialsAvatar');
    if (content.iconAvatar && content.iconAvatar.supported) parts.push('iconAvatar');
    if (content.messageToggleActive || content.messageToggleInactive) parts.push('Message (enabled/disabled, optional)');
    return parts;
}

function populateHero(data) {
    if (!data || !data.component) return;
    const comp = data.component;
    const breadcrumbCurrent = document.getElementById('breadcrumb-current');
    if (breadcrumbCurrent) breadcrumbCurrent.textContent = comp.name;
    const heroTitle = document.getElementById('hero-title');
    if (heroTitle) heroTitle.textContent = comp.name;
    const heroDescription = document.getElementById('hero-description');
    if (heroDescription) heroDescription.textContent = comp.description;
}

function populateTaxonomyGrid(data) {
    if (!data || !data.taxonomy) return;
    const t = data.taxonomy;
    const set = (id, text) => { const el = document.getElementById(id); if (el) el.textContent = text; };
    const setHtml = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };

    if (t.core) {
        set('taxonomy-universal', toTitleCase(t.core.universal) || '—');
        set('taxonomy-functional-group', toTitleCase(t.core.functionalGroup) || '—');
        set('taxonomy-structure', toTitleCase(t.core.structure) || '—');
    }
    if (t.design) {
        function formatListOrSingle(arr) {
            if (!Array.isArray(arr) || !arr.length) return '—';
            const items = arr.map(x => toTitleCase(x));
            if (items.length === 1) return items[0];
            return '<ul class="taxonomy-value-list">' + items.map(x => '<li>' + x + '</li>').join('') + '</ul>';
        }
        setHtml('taxonomy-variants', formatListOrSingle(t.design.variants));
        setHtml('taxonomy-styles', formatListOrSingle(t.design.styles));
        setHtml('taxonomy-sizes', formatListOrSingle(t.design.sizes));
        const contentParts = getContentSummaryParts(t.design.content);
        if (contentParts.length === 0) set('taxonomy-content', '—');
        else if (contentParts.length === 1) set('taxonomy-content', contentParts[0]);
        else setHtml('taxonomy-content', '<ul class="taxonomy-value-list">' + contentParts.map(x => '<li>' + x + '</li>').join('') + '</ul>');
    }
    if (t.context) {
        const themeLabel = (th) => th === 'legacy' ? 'Legacy' : toTitleCase(th);
        function formatListOrSingleThemes(arr) {
            if (!Array.isArray(arr) || !arr.length) return '—';
            const items = arr.map(themeLabel);
            if (items.length === 1) return items[0];
            return '<ul class="taxonomy-value-list">' + items.map(x => '<li>' + x + '</li>').join('') + '</ul>';
        }
        function formatListOrSingleModes(arr) {
            if (!Array.isArray(arr) || !arr.length) return '—';
            const items = arr.map(m => toTitleCase(m));
            if (items.length === 1) return items[0];
            return '<ul class="taxonomy-value-list">' + items.map(x => '<li>' + x + '</li>').join('') + '</ul>';
        }
        setHtml('taxonomy-themes', formatListOrSingleThemes(t.context.themes));
        setHtml('taxonomy-modes', formatListOrSingleModes(t.context.modes));
        const implList = getImplementationsList(t.context.implementations);
        if (implList.length === 0) set('taxonomy-implementations', '—');
        else setHtml('taxonomy-implementations', '<ul class="taxonomy-value-list">' + implList.map(x => '<li>' + x + '</li>').join('') + '</ul>');
    }
}

// Load component data: try fetch first, then fallback to embedded. Populate hero, taxonomy grid, and JSON preview.
function loadComponentData() {
    const componentId = getComponentType();
    if (!componentId) {
        console.error('Could not determine component id');
        return null;
    }

    function useData(data) {
        if (!data) return;
        populateHero(data);
        populateTaxonomyGrid(data);
        const jsonCodeElement = document.querySelector('.json-code');
        if (jsonCodeElement) jsonCodeElement.textContent = JSON.stringify(data, null, 2);
    }

    // Path from page (e.g. pages/components/accordions.html) to components/*.json
    const jsonUrl = '../../components/' + componentId + '.json';
    const fullUrl = new URL(jsonUrl, window.location.href).href;

    fetch(fullUrl)
        .then(res => { if (res.ok) return res.json(); throw new Error('Not ok'); })
        .then(data => useData(data))
        .catch(() => {
            const data = componentJSONData[componentId];
            if (data) useData(data);
            else {
                const jsonCodeElement = document.querySelector('.json-code');
                if (jsonCodeElement) jsonCodeElement.textContent = '// Error: No data for component "' + componentId + '"';
            }
        });
}

// Legacy name for callers that expect loadComponentJSON
function loadComponentJSON() {
    loadComponentData();
}

// Copy JSON to clipboard
function copyToClipboard() {
    const jsonCode = document.querySelector('.json-code').textContent;
    
    if (navigator.clipboard) {
        navigator.clipboard.writeText(jsonCode).then(() => {
            showCopyFeedback();
        }).catch(err => {
            console.error('Failed to copy: ', err);
            fallbackCopyToClipboard(jsonCode);
        });
    } else {
        fallbackCopyToClipboard(jsonCode);
    }
}

// Fallback copy method for older browsers
function fallbackCopyToClipboard(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.top = '0';
    textArea.style.left = '0';
    textArea.style.width = '2em';
    textArea.style.height = '2em';
    textArea.style.padding = '0';
    textArea.style.border = 'none';
    textArea.style.outline = 'none';
    textArea.style.boxShadow = 'none';
    textArea.style.background = 'transparent';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
        document.execCommand('copy');
        showCopyFeedback();
    } catch (err) {
        console.error('Fallback copy failed: ', err);
    }
    
    document.body.removeChild(textArea);
}

// Show copy feedback
function showCopyFeedback() {
    const copyBtn = document.querySelector('.btn-copy');
    const originalText = copyBtn.textContent;
    
    copyBtn.textContent = 'Copied! ✓';
    copyBtn.style.background = '#38a169';
    
    setTimeout(() => {
        copyBtn.textContent = originalText;
        copyBtn.style.background = '#c4633a';
    }, 2000);
}

// Smooth scroll for anchor links
document.addEventListener('DOMContentLoaded', function() {
    // Load component JSON dynamically
    loadComponentJSON();
    // Add smooth scrolling to internal links
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Load interactive states and add tooltips to state items
    function addTooltipsToStates(data) {
        const stateItems = document.querySelectorAll('.state-item');
        console.log('Adding tooltips to', stateItems.length, 'state items');
        
        stateItems.forEach(item => {
            // Skip items with "no-states" class or "No states defined" text
            if (item.classList.contains('no-states') || item.textContent.trim() === 'No states defined') {
                return;
            }
            
            const stateName = item.textContent.trim();
            let stateData = null;
            
            // Search for the state in core, functional, or systemDriven
            if (data.core && data.core[stateName]) {
                stateData = data.core[stateName];
            } else if (data.functional && data.functional[stateName]) {
                stateData = data.functional[stateName];
            } else if (data.systemDriven && data.systemDriven[stateName]) {
                stateData = data.systemDriven[stateName];
            }
            
            if (stateData && stateData.description) {
                item.setAttribute('data-tooltip', stateData.description);
            } else {
                console.warn('No data found for', stateName);
            }
            
            // Add persistence icon (Lucide) only when not already using schema-guide badge style (badge-with-icon has icon in HTML)
            const persistence = item.getAttribute('data-persistence');
            const hasBadgeWithIcon = item.classList.contains('badge-with-icon') && item.querySelector('[data-lucide]');
            if (persistence && !item.querySelector('.persistence-emoji') && !hasBadgeWithIcon) {
                const iconSpan = document.createElement('span');
                iconSpan.className = 'persistence-emoji';
                iconSpan.innerHTML = persistence === 'persistent' ? ' <i data-lucide="lock"></i>' : ' <i data-lucide="clock"></i>';
                item.appendChild(iconSpan);
                if (typeof lucide !== 'undefined') lucide.createIcons();
            }
        });
    }
    
    // Embedded interactive states data to avoid CORS issues with file:// protocol
    const interactiveStatesData = {
        "core": {
            "about": "Core states are foundational interactive behaviors that every interactive component must support, regardless of complexity, context, or use case. They aren't optional and establish the baseline for usability, accessibility, and consistency across the design system.",
            "enabled": {
                "description": "The default interactive state: ready for user input or action.",
                "appliesTo": "All interactive UI elements.",
                "examples": ["Button", "Input", "Checkbox"]
            },
            "hover": {
                "description": "The mouse pointer is resting over the component.",
                "appliesTo": "Pointer-based components.",
                "examples": ["Button", "Menu Item", "Link"]
            },
            "focus": {
                "description": "The component is currently receiving keyboard or screen reader input.",
                "appliesTo": "Inputs, links, and other focusable elements.",
                "examples": ["Input", "Button", "Textarea"]
            },
            "focusVisible": {
                "description": "A keyboard- or assistive-tech-specific version of focus that only displays when triggered by non-mouse input.",
                "appliesTo": "Inputs, links, and other focusable elements.",
                "examples": ["Input", "Button", "Textarea"]
            },
            "focusWithin": {
                "description": "Applies to a parent element when any of its child elements has focus. Useful for styling containers or groups.",
                "appliesTo": "Components with hidden content or interactive containers.",
                "examples": ["Accordion", "Combobox", "Dropdown"]
            },
            "pressed": {
                "description": "The component is actively being triggered via mouse or keyboard input.",
                "appliesTo": "Buttons, toggles, and other actionable components.",
                "examples": ["Button", "Split Menu", "Icon Button"]
            },
            "active": {
                "description": "The component is currently in an engaged or selected state.",
                "appliesTo": "Tabs, toggles, and selected items.",
                "examples": ["Tab", "Toggle", "Pill", "List Item"]
            },
            "disabled": {
                "description": "Not interactive. Visually and programmatically inactive.",
                "whenToUse": "Use disabled states to block all interactivity when an action is temporarily or conditionally unavailable. Disabled elements do not need to meet accessibility contrast requirements.",
                "appliesTo": "All interactive UI elements.",
                "examples": ["Button", "Input", "Checkbox"]
            }
        },
        "functional": {
            "about": "Functional states are contextual and component-specific. They reflect the role or status of a component during an interaction. These states are often tied to user intent and go beyond basic interactivity.",
            "selected": {
                "description": "Indicates the component is chosen or highlighted within a group or set.",
                "appliesTo": "Tabs, options, lists, and checkboxes.",
                "examples": ["Radio Button", "Tab", "List Option"]
            },
            "toggled": {
                "description": "Indicates the component is in an on/off or selected state.",
                "appliesTo": "Switches, checkboxes, and toggle buttons.",
                "examples": ["Toggle", "Checkbox", "Icon Button"]
            },
            "expandedCollapsed": {
                "description": "Indicates whether a component is showing or hiding additional content.",
                "appliesTo": "Components with expandable containers, lists, or menus.",
                "examples": ["Accordion", "Dropdown", "Tree Item", "Docked Component"]
            },
            "readOnly": {
                "description": "Displays data without allowing edits, but may be switched into an enabled state.",
                "whenToUse": "Use when data is normally editable but should temporarily be view-only.",
                "appliesTo": "Inputs, tables.",
                "examples": ["Read-Only Input", "Data Cell"]
            },
            "viewOnly": {
                "description": "Non-editable and not interactive. For display purposes only.",
                "whenToUse": "Use when the entire experience is locked down, such as in review steps, restricted roles, or demo views.",
                "appliesTo": "Complex forms and display-only states.",
                "examples": ["Form Summary", "Disabled Card"],
                "accessibility": "Use viewOnly instead of disabled when content needs to be readable. Disabled elements often have reduced contrast that doesn't meet WCAG requirements. ViewOnly maintains proper contrast ratios while clearly indicating the content is not editable."
            },
            "unsavedDirty": {
                "description": "Indicates that the user has made changes that haven't been committed or saved.",
                "appliesTo": "Editable forms and inputs.",
                "examples": ["Textarea", "Editable Field"]
            },
            "paused": {
                "description": "The component has temporarily halted its process.",
                "appliesTo": "Media or data-processing components.",
                "examples": ["Progress Bar with pause/resume"]
            }
        },
        "systemDriven": {
            "about": "System-driven states are triggered by the application or underlying system, often without direct user interaction. They reflect system status or feedback, such as loading, success, or error conditions.",
            "loading": {
                "description": "Indicates a determinate or indeterminate operation is in progress.",
                "appliesTo": "Asynchronous actions or data loads.",
                "examples": ["Button", "Data Table", "Spinner"]
            },
            "visible": {
                "description": "The component is currently displayed due to an external trigger or system condition.",
                "appliesTo": "System-triggered components.",
                "examples": ["Toast", "Modal", "Banner", "Tooltip"]
            },
            "hidden": {
                "description": "The component exists in the DOM but is not visible or accessible due to dismissal, timeout, or condition.",
                "appliesTo": "System-triggered components.",
                "examples": ["Dismissed Toast", "Closed Modal", "Collapsed Combobox List"]
            },
            "autoDismiss": {
                "description": "The component appears briefly and then dismisses automatically, without user input.",
                "appliesTo": "Notification and alert components.",
                "examples": ["Toast"]
            },
            "triggered": {
                "description": "The component initiates or reflects a change in another component's state, such as toggling visibility or interactivity.",
                "appliesTo": "Event-driven components.",
                "examples": ["Tooltip (hover-triggered)", "Popover"]
            },
            "persistent": {
                "description": "Remains visible until the user explicitly dismisses or resolves it. May reappear after a delay if the underlying condition persists.",
                "appliesTo": "Persistent notifications or overlays.",
                "examples": ["Error Toast (dismissible, returns after 5s)", "Tooltip", "Popover"]
            },
            "completed": {
                "description": "Indicates that a process has finished.",
                "appliesTo": "Progress indicators or async feedback components.",
                "examples": ["Progress Bar", "Upload Indicator", "Progress Ring"]
            },
            "inProgress": {
                "description": "Indicates ongoing progress through a process or flow.",
                "appliesTo": "Step-based components or async flows.",
                "examples": ["File Upload", "Path", "Activity Timeline"]
            },
            "info": {
                "description": "Displays general or neutral information.",
                "appliesTo": "Feedback and notification components.",
                "examples": ["Alert Banner", "Toast", "Alert", "Prompt"]
            },
            "errorFailure": {
                "description": "Indicates that a process has failed or cannot proceed.",
                "appliesTo": "Form submissions and API-based components.",
                "examples": ["File Upload (disconnected from server)", "Progress Bar", "Form Submission"]
            },
            "success": {
                "description": "Confirms that an action was completed successfully.",
                "appliesTo": "Form submissions and validation feedback.",
                "examples": ["Success Toast (persistent)", "Alert", "Prompt"]
            },
            "warning": {
                "description": "Provides cautionary messages about possible issues.",
                "appliesTo": "Feedback components or limit-based flows.",
                "examples": ["Warning Toast (persistent)", "Alert", "Prompt"]
            },
            "empty": {
                "description": "Displays messaging when no data or content is available.",
                "appliesTo": "New workflows or empty states.",
                "examples": ["Empty State Illustration", "Placeholder Text"]
            },
            "required": {
                "description": "Indicates that input is needed before the user can proceed.",
                "appliesTo": "Form and input components.",
                "examples": ["Text Input", "Dropdown", "Checkbox Group"]
            }
        }
    };
    
    // Initialize with embedded data - add tooltips only
    addTooltipsToStates(interactiveStatesData);
    
    // Guidance Rules Engine (for buttons component)
    if (getComponentType() === 'buttons') {
        initializeGuidanceRules();
    }
    
    // Preview Generator functionality (for all component pages)
    const generateCodeBtn = document.getElementById('generate-code-btn');
    const codeBlockSection = document.getElementById('code-block-section');
    
    if (generateCodeBtn && codeBlockSection) {
        // Generate preview function
        function generatePreview() {
            const componentType = getComponentType();
            
            // Get selected values
            const variant = document.querySelector('input[name="variant"]:checked')?.value || '';
            const style = document.querySelector('input[name="style"]:checked')?.value || '';
            const size = document.querySelector('input[name="size"]:checked')?.value || '';
            const content = document.querySelector('input[name="content"]:checked')?.value || '';
            
            // Generate and update preview only
            const previewGenerator = previewGenerators[componentType] || previewGenerators.default;
            previewGenerator(variant, style, size, content);
            
            // Show preview section
            codeBlockSection.style.display = 'block';
            
            // Scroll to preview section
            codeBlockSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        
        
        // Preview generators for different component types
        const previewGenerators = {
            'badges': function(variant, style, size, content) {
                const previewContainer = document.getElementById('component-preview');
                if (!previewContainer) return;
                const styleColors = {
                    'default': { bg: '#e0d8cc', text: '#181818' },
                    'dark-inverse': { bg: '#181818', text: '#ffffff' },
                    'light': { bg: '#f3f3f3', text: '#444444' },
                    'success': { bg: '#0d9488', text: '#ffffff' },
                    'warning': { bg: '#facc15', text: '#181818' },
                    'error': { bg: '#db2777', text: '#ffffff' }
                };
                const c = styleColors[style] || styleColors['default'];
                const fontSize = '0.8125rem';
                const padding = '0.25rem 0.75rem';
                const iconSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>';
                const isNumeric = (variant || 'text-only') === 'numeric';
                const labelText = isNumeric ? '3' : 'Badge Label';
                const badge = document.createElement('span');
                badge.setAttribute('role', 'status');
                badge.style.cssText = 'display: inline-flex; align-items: center; gap: 0.375rem; padding: ' + padding + '; border-radius: 4px; font-size: ' + fontSize + '; font-weight: 700; line-height: 1.25; background: ' + c.bg + '; color: ' + c.text + ';';
                if ((content || 'textOnly') === 'iconLeading') {
                    badge.innerHTML = iconSvg + ' <span>' + labelText + '</span>';
                } else if (content === 'iconTrailing') {
                    badge.innerHTML = '<span>' + labelText + '</span> ' + iconSvg;
                } else {
                    badge.textContent = labelText;
                }
                previewContainer.innerHTML = '';
                previewContainer.style.display = 'flex';
                previewContainer.style.flexWrap = 'wrap';
                previewContainer.style.gap = '0.5rem';
                previewContainer.style.alignItems = 'center';
                previewContainer.appendChild(badge);
            },
            'toggle-switch': function(variant, style, size, content) {
                const previewContainer = document.getElementById('component-preview');
                if (!previewContainer) return;
                const contentVal = content || 'default';
                const activeLabel = contentVal === 'no-labels' ? '' : 'Enabled';
                const inactiveLabel = contentVal === 'no-labels' ? '' : 'Disabled';
                const trackWidth = 44;
                const trackHeight = 22;
                const thumbSize = 18;
                let isChecked = false;
                const track = document.createElement('div');
                track.setAttribute('role', 'switch');
                track.setAttribute('aria-checked', 'false');
                track.setAttribute('tabindex', '0');
                track.setAttribute('aria-label', 'Toggle switch');
                track.style.cssText = 'width:' + trackWidth + 'px;height:' + trackHeight + 'px;border-radius:999px;background:#c7bdae;position:relative;cursor:pointer;transition:background 0.2s;flex-shrink:0;';
                const thumb = document.createElement('div');
                thumb.style.cssText = 'width:' + thumbSize + 'px;height:' + thumbSize + 'px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,0.2);position:absolute;top:2px;left:2px;transition:left 0.2s;pointer-events:none;';
                track.appendChild(thumb);
                const msg = document.createElement('div');
                msg.style.cssText = 'font-size:0.75rem;color:#666666;margin-top:0.25rem;text-align:right;width:100%;box-sizing:border-box;';
                msg.textContent = inactiveLabel;
                const switchColumn = document.createElement('div');
                switchColumn.style.cssText = 'display:flex;flex-direction:column;align-items:flex-end;width:' + trackWidth + 'px;';
                switchColumn.appendChild(track);
                if (activeLabel || inactiveLabel) switchColumn.appendChild(msg);
                function updateState() {
                    track.style.background = isChecked ? '#c4633a' : '#c7bdae';
                    thumb.style.left = isChecked ? (trackWidth - thumbSize - 2) + 'px' : '2px';
                    track.setAttribute('aria-checked', isChecked ? 'true' : 'false');
                    if (activeLabel || inactiveLabel) msg.textContent = isChecked ? activeLabel : inactiveLabel;
                }
                track.addEventListener('click', function() {
                    isChecked = !isChecked;
                    updateState();
                });
                track.addEventListener('keydown', function(e) {
                    if (e.key === ' ' || e.key === 'Enter') {
                        e.preventDefault();
                        isChecked = !isChecked;
                        updateState();
                    }
                });
                const wrap = document.createElement('div');
                wrap.style.cssText = 'display:flex;align-items:flex-start;gap:0.75rem;flex-wrap:wrap;';
                const labelSpan = document.createElement('span');
                labelSpan.style.cssText = 'font-size:0.875rem;font-weight:500;color:#181818;';
                labelSpan.textContent = (variant === 'label-hidden') ? '' : 'Toggle label';
                if (labelSpan.textContent) wrap.appendChild(labelSpan);
                wrap.appendChild(switchColumn);
                previewContainer.innerHTML = '';
                previewContainer.style.display = 'flex';
                previewContainer.style.alignItems = 'center';
                previewContainer.appendChild(wrap);
            },
            'buttons': function(variant, style, size, content) {
                const previewContainer = document.getElementById('component-preview');
                if (!previewContainer) return;
                
                // Get toggle states
                const isDisabled = document.getElementById('toggle-disabled')?.checked || false;
                const isAgentic = document.getElementById('toggle-agentic')?.checked || false;
                
                const button = document.createElement('button');
                button.className = 'preview-button';
                
                // Extract size name from format like "med 32px (default)" -> "med"
                const sizeName = size ? size.split(' ')[0] : 'med';
                
                // Extract variant name from format like "primary (filled)" -> "primary"
                const variantName = variant ? variant.split(' ')[0] : 'primary';
                
                // Base button styles
                let buttonStyles = {
                    padding: '0.5rem 1rem',
                    borderRadius: '4px',
                    border: 'none',
                    cursor: 'pointer',
                    fontWeight: '600',
                    fontSize: '14px',
                    transition: 'all 0.2s ease',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                };
                
                // Size styles
                const sizeStyles = {
                    'xxsm': { padding: '0.25rem 0.5rem', fontSize: '12px', minHeight: '16px' },
                    'xsm': { padding: '0.375rem 0.75rem', fontSize: '12px', minHeight: '20px' },
                    'sm': { padding: '0.5rem 0.875rem', fontSize: '13px', minHeight: '24px' },
                    'med': { padding: '0.5rem 1rem', fontSize: '14px', minHeight: '32px' },
                    'lrg': { padding: '0.75rem 1.25rem', fontSize: '15px', minHeight: '40px' },
                    'xlrg': { padding: '0.875rem 1.5rem', fontSize: '16px', minHeight: '44px' }
                };
                Object.assign(buttonStyles, sizeStyles[sizeName] || sizeStyles['med']);
                
                // Apply agentic styling if enabled (overrides other styles)
                if (isAgentic) {
                    button.classList.add('agentic');
                } else {
                    // Style colors (only apply if not agentic)
                    const styleColors = {
                        'brand': { bg: '#c4633a', text: '#ffffff', border: '#c4633a' },
                        'neutral': { bg: '#666666', text: '#ffffff', border: '#666666' },
                        'destructive': { bg: '#ba0517', text: '#ffffff', border: '#ba0517' },
                        'success': { bg: '#2e844a', text: '#ffffff', border: '#2e844a' },
                        'inverse': { bg: '#ffffff', text: '#181818', border: '#ffffff' }
                    };
                    const colors = styleColors[style] || styleColors['brand'];
                    
                    // Apply variant-specific styling
                    if (variantName === 'secondary') {
                        // Secondary: outlined with border, no fill
                        buttonStyles.background = 'transparent';
                        buttonStyles.border = `2px solid ${colors.border}`;
                        buttonStyles.color = colors.border;
                    } else if (variantName === 'tertiary') {
                        // Tertiary: no background, no border (plain)
                        buttonStyles.background = 'transparent';
                        buttonStyles.border = 'none';
                        buttonStyles.color = colors.border;
                    } else {
                        // Primary: filled with background
                        buttonStyles.background = colors.bg;
                        buttonStyles.border = `1px solid ${colors.border}`;
                        buttonStyles.color = colors.text;
                    }
                }
                
                // Apply disabled state
                if (isDisabled) {
                    button.disabled = true;
                    button.classList.add('disabled');
                } else {
                    button.disabled = false;
                    button.classList.remove('disabled');
                }
                
                // Special handling for inverse style: change preview container background
                if (style === 'inverse' && !isAgentic) {
                    previewContainer.style.backgroundColor = '#111111';
                    previewContainer.style.padding = '1rem';
                    previewContainer.style.borderRadius = '8px';
                } else {
                    previewContainer.style.backgroundColor = '';
                    previewContainer.style.padding = '';
                    previewContainer.style.borderRadius = '';
                }
                
                // Apply all styles
                Object.assign(button.style, buttonStyles);
                
                if (content === 'icon-only') {
                    button.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>';
                } else if (content === 'left-to-right') {
                    button.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg> Button Label';
                } else if (content === 'right-to-left') {
                    button.innerHTML = 'Button Label <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>';
                } else {
                    button.textContent = 'Button Label';
                }
                
                previewContainer.innerHTML = '';
                previewContainer.appendChild(button);
            },
            'avatar': function(variant, style, size, content) {
                const previewContainer = document.getElementById('component-preview');
                if (!previewContainer) return;

                const isDisabled = document.getElementById('toggle-disabled')?.checked || false;
                const contentType = content || 'imageAvatar';
                const sizePx = { 'x-small': 24, 'small': 32, 'medium': 40, 'large': 56 }[size] || 40;
                const isRound = (style || 'round') === 'round';
                const borderRadius = isRound ? '50%' : '6px';
                const imageSrc = '../../images/avatar-example.png';
                var userRoundSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/></svg>';

                var styleEl = document.createElement('style');
                styleEl.textContent = [
                    '.preview-avatar { transition: box-shadow 0.15s ease, transform 0.15s ease, filter 0.15s ease; cursor: pointer; border: none; padding: 0; font: inherit; overflow: hidden; }',
                    '.preview-avatar:hover { box-shadow: 0 0 0 2px #c4633a; transform: scale(1.05); }',
                    '.preview-avatar:focus { outline: none; }',
                    '.preview-avatar:focus-visible { box-shadow: 0 0 0 2px #c4633a, 0 0 0 4px rgba(196, 99, 58, 0.3); }',
                    '.preview-avatar:active { transform: scale(0.98); filter: brightness(0.95); }',
                    '.preview-avatar.avatar-disabled { opacity: 0.5; cursor: not-allowed; pointer-events: none; }',
                    '.preview-avatar .preview-avatar-img { width: 100%; height: 100%; object-fit: cover; border-radius: inherit; }',
                    '.preview-avatar .preview-avatar-icon { width: 55%; height: 55%; color: #fff; }',
                    '.preview-avatar .preview-avatar-icon svg { width: 100%; height: 100%; }'
                ].join('\n');

                previewContainer.innerHTML = '';
                previewContainer.appendChild(styleEl);
                previewContainer.style.display = 'flex';
                previewContainer.style.flexWrap = 'wrap';
                previewContainer.style.gap = '0.5rem';
                previewContainer.style.alignItems = 'center';

                var baseStyle = 'width:' + sizePx + 'px;height:' + sizePx + 'px;border-radius:' + borderRadius + ';background:#c4633a;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:' + (sizePx * 0.4) + 'px;font-weight:600;box-sizing:border-box;';

                function fillAvatarContent(el, type, index) {
                    if (type === 'imageAvatar') {
                        el.style.background = 'transparent';
                        var img = document.createElement('img');
                        img.src = imageSrc;
                        img.alt = '';
                        img.className = 'preview-avatar-img';
                        el.appendChild(img);
                    } else if (type === 'initialsAvatar') {
                        el.textContent = 'LD';
                    } else {
                        var iconWrap = document.createElement('span');
                        iconWrap.className = 'preview-avatar-icon';
                        iconWrap.innerHTML = userRoundSvg;
                        el.appendChild(iconWrap);
                    }
                }

                if ((variant || 'single') === 'group') {
                    [0, 1, 2].forEach(function (i) {
                        var el = document.createElement('button');
                        el.type = 'button';
                        el.className = 'preview-avatar' + (isDisabled ? ' avatar-disabled' : '');
                        el.setAttribute('aria-label', 'Avatar ' + (i + 1));
                        el.style.cssText = baseStyle + (i > 0 ? 'margin-left:' + -(sizePx * 0.25) + 'px;border:2px solid #fff;' : '');
                        fillAvatarContent(el, contentType, i);
                        if (isDisabled) el.setAttribute('aria-disabled', 'true');
                        previewContainer.appendChild(el);
                    });
                } else {
                    var el = document.createElement('button');
                    el.type = 'button';
                    el.className = 'preview-avatar' + (isDisabled ? ' avatar-disabled' : '');
                    el.setAttribute('aria-label', 'Avatar');
                    el.style.cssText = baseStyle;
                    fillAvatarContent(el, contentType, 0);
                    if (isDisabled) el.setAttribute('aria-disabled', 'true');
                    previewContainer.appendChild(el);
                }
            },
            'toast': function(variant, style, size, content) {
                const previewContainer = document.getElementById('component-preview');
                if (!previewContainer) return;
                
                // Get toggle states
                const isAutoDismiss = document.getElementById('toggle-autoDismiss')?.checked || false;
                const isAgentic = document.getElementById('toggle-agentic')?.checked || false;
                
                // Style colors and icons based on semantic meaning
                const styleConfig = {
                    'error': { bg: '#ba0517', icon: '✕', textColor: 'white', title: 'Error' },
                    'success': { bg: '#2e844a', icon: '✓', textColor: 'white', title: 'Success' },
                    'info': { bg: '#c4633a', icon: 'i', textColor: 'white', title: 'Information' },
                    'warning': { bg: '#f9d71c', icon: '!', textColor: '#111111', title: 'Warning' }
                };
                const config = styleConfig[style] || styleConfig['info'];
                
                // Size handling
                const toastWidth = size === '50% screen width' ? '50%' : '420px';
                
                // Create toast container
                const toast = document.createElement('div');
                toast.className = 'preview-toast';
                toast.style.cssText = `
                    display: flex;
                    align-items: flex-start;
                    gap: 0.75rem;
                    padding: 1rem 1.25rem;
                    border-radius: 6px;
                    background: ${isAgentic ? 'linear-gradient(135deg, #8a4527 0%, #111111 100%)' : config.bg};
                    color: ${isAgentic ? 'white' : config.textColor};
                    min-width: 420px;
                    width: ${toastWidth};
                    max-width: 100%;
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
                    ${isAgentic ? 'box-shadow: 0 4px 20px rgba(147, 51, 234, 0.4);' : ''}
                `;
                
                // Content container
                const contentContainer = document.createElement('div');
                contentContainer.style.cssText = 'flex: 1; min-width: 0;';
                
                // Title with preceding icon
                const title = document.createElement('div');
                title.style.cssText = `
                    font-weight: 600; 
                    font-size: 0.9375rem; 
                    display: flex; 
                    align-items: center; 
                    gap: 0.5rem;
                    ${content === 'title + detailed text' ? 'margin-bottom: 0.25rem;' : ''}
                `;
                
                // Icon span
                const iconSpan = document.createElement('span');
                iconSpan.style.cssText = 'font-weight: 700; font-size: 1rem;';
                iconSpan.textContent = isAgentic ? '✦' : config.icon;
                
                // Title text span
                const titleText = document.createElement('span');
                titleText.textContent = config.title;
                
                title.appendChild(iconSpan);
                title.appendChild(titleText);
                contentContainer.appendChild(title);
                
                // Detailed text (only if "title + detailed text" is selected)
                if (content === 'title + detailed text') {
                    const detail = document.createElement('div');
                    detail.style.cssText = 'font-size: 0.875rem; opacity: 0.9; line-height: 1.4;';
                    detail.textContent = style === 'error' 
                        ? 'Something went wrong. Please try again or contact support.'
                        : style === 'success' 
                        ? 'Your changes have been saved successfully.'
                        : style === 'warning'
                        ? 'Please review your input before proceeding.'
                        : 'Here is some additional information for you.';
                    contentContainer.appendChild(detail);
                }
                
                // Close button
                const closeBtn = document.createElement('button');
                const closeBtnColor = isAgentic ? 'white' : config.textColor;
                closeBtn.style.cssText = `
                    background: none;
                    border: none;
                    color: ${closeBtnColor};
                    opacity: 0.7;
                    cursor: pointer;
                    font-size: 1.25rem;
                    line-height: 1;
                    padding: 0;
                    margin-left: 0.5rem;
                    flex-shrink: 0;
                    transition: opacity 0.2s ease;
                `;
                closeBtn.innerHTML = '×';
                closeBtn.onmouseenter = () => closeBtn.style.opacity = '1';
                closeBtn.onmouseleave = () => closeBtn.style.opacity = '0.7';
                closeBtn.onclick = () => {
                    toast.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                    toast.style.opacity = '0';
                    toast.style.transform = 'translateY(-10px)';
                    setTimeout(() => {
                        toast.style.display = 'none';
                    }, 300);
                };
                
                // Assemble toast
                toast.appendChild(contentContainer);
                toast.appendChild(closeBtn);
                
                // Auto-dismiss indicator
                const indicator = document.createElement('div');
                indicator.style.cssText = `
                    margin-top: 1rem;
                    font-size: 0.75rem;
                    color: #666666;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                `;
                
                // Create behavior text
                const behaviorText = document.createElement('span');
                behaviorText.style.cssText = 'display: inline-flex; align-items: center; gap: 0.25rem;';
                
                if (isAutoDismiss) {
                    behaviorText.innerHTML = '<strong>Behavior:</strong> Auto-dismiss in <span class="countdown">4.8</span>s';
                } else {
                    behaviorText.innerHTML = '<strong>Behavior:</strong> Persistent until dismissed';
                }
                indicator.appendChild(behaviorText);
                
                // Agentic badge
                if (isAgentic) {
                    const agenticBadge = document.createElement('span');
                    agenticBadge.style.cssText = 'background: #111111; color: white; padding: 0.125rem 0.5rem; border-radius: 4px; font-size: 0.625rem; font-weight: 600; margin-left: auto;';
                    agenticBadge.textContent = 'AGENTIC';
                    indicator.appendChild(agenticBadge);
                }
                
                previewContainer.innerHTML = '';
                previewContainer.style.cssText = 'display: flex; flex-direction: column; align-items: center; padding: 2rem; background: #ede6da; border-radius: 8px;';
                previewContainer.appendChild(toast);
                previewContainer.appendChild(indicator);
                
                // Auto-dismiss timer functionality
                if (isAutoDismiss && toast.style.display !== 'none') {
                    let timeLeft = 4.8;
                    const countdownEl = indicator.querySelector('.countdown');
                    
                    const timerInterval = setInterval(() => {
                        timeLeft -= 0.1;
                        if (countdownEl) {
                            countdownEl.textContent = timeLeft.toFixed(1);
                        }
                        
                        if (timeLeft <= 0) {
                            clearInterval(timerInterval);
                            // Dismiss the toast
                            toast.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                            toast.style.opacity = '0';
                            toast.style.transform = 'translateY(-10px)';
                            setTimeout(() => {
                                toast.style.display = 'none';
                                if (countdownEl) {
                                    countdownEl.parentElement.innerHTML = '<strong>Behavior:</strong> Dismissed';
                                }
                            }, 300);
                        }
                    }, 100);
                    
                    // Store interval ID on toast so it can be cleared if manually dismissed
                    toast.dataset.timerId = timerInterval;
                    
                    // Update close button to clear timer when manually dismissed
                    const originalOnClick = closeBtn.onclick;
                    closeBtn.onclick = () => {
                        clearInterval(parseInt(toast.dataset.timerId));
                        if (countdownEl) {
                            countdownEl.parentElement.innerHTML = '<strong>Behavior:</strong> Dismissed';
                        }
                        originalOnClick();
                    };
                }
            },
            'avatars': function(variant, style, size, content) {
                const previewContainer = document.getElementById('component-preview');
                if (!previewContainer) return;
                
                const avatar = document.createElement('div');
                const sizeValue = size === 'xsm' ? '32px' : size === 'sm' ? '40px' : size === 'med' ? '48px' : size === 'lrg' ? '64px' : '80px';
                avatar.style.cssText = `width: ${sizeValue}; height: ${sizeValue}; border-radius: ${style === 'square' ? '4px' : style === 'rounded' ? '8px' : '50%'}; background: #c4633a; color: white; display: flex; align-items: center; justify-content: center; font-weight: 600;`;
                avatar.textContent = content === 'initials' ? 'AB' : content === 'icon' ? '👤' : 'IMG';
                
                previewContainer.innerHTML = '';
                previewContainer.appendChild(avatar);
            },
            'checkboxes': function(variant, style, size, content) {
                const previewContainer = document.getElementById('component-preview');
                if (!previewContainer) return;
                
                // Get toggle states
                const isDisabled = document.getElementById('toggle-disabled')?.checked || false;
                const isAgentic = document.getElementById('toggle-agentic')?.checked || false;
                const isSelected = document.getElementById('toggle-selected')?.checked || false;
                const isRequired = document.getElementById('toggle-required')?.checked || false;
                
                // Tooltip is now a content option (radio button), not a toggle
                const hasTooltip = content === 'tooltip';
                
                // Create container for checkbox(es)
                const container = document.createElement('div');
                container.style.cssText = 'display: flex; flex-direction: column; gap: 1rem; width: 100%;';
                
                // Handle different variants
                if (variant === 'group') {
                    // Add group label with tooltip and/or required if enabled
                    const groupLabelContainer = document.createElement('div');
                    groupLabelContainer.style.cssText = 'display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;';
                    
                    // Add required indicator to group label if enabled
                    if (isRequired) {
                        const requiredIndicator = document.createElement('span');
                        requiredIndicator.textContent = '*';
                        requiredIndicator.style.cssText = 'color: #ba0517; font-weight: 600; margin-right: 4px;';
                        groupLabelContainer.appendChild(requiredIndicator);
                    }
                    
                    const groupLabel = document.createElement('div');
                    groupLabel.textContent = 'Group Label';
                    groupLabel.style.cssText = 'font-size: 1rem; font-weight: 600; color: #111111;';
                    groupLabelContainer.appendChild(groupLabel);
                    
                    // Add tooltip to group label if enabled (content === 'tooltip')
                    if (hasTooltip) {
                        const tooltipIcon = document.createElement('span');
                        tooltipIcon.textContent = 'ℹ️';
                        tooltipIcon.title = 'Additional information about this group';
                        tooltipIcon.style.cssText = 'font-size: 0.875rem; opacity: 0.6; cursor: help;';
                        groupLabelContainer.appendChild(tooltipIcon);
                    }
                    
                    container.appendChild(groupLabelContainer);
                    
                    // Create multiple checkboxes for group (no tooltip or required on individual checkboxes)
                    const labels = ['Option 1', 'Option 2', 'Option 3'];
                    labels.forEach((labelText, index) => {
                        // For group, use left-to-right if content is tooltip (since tooltip goes on group label)
                        const checkboxContent = hasTooltip ? 'left-to-right (checkbox first)' : content;
                        const checkboxWrapper = createCheckboxElement(
                            labelText,
                            checkboxContent,
                            isDisabled,
                            isAgentic,
                            isSelected && index === 0, // Select first if selected toggle is on
                            false, // No tooltip on individual checkboxes when group variant
                            false  // No required on individual checkboxes when group variant
                        );
                        container.appendChild(checkboxWrapper);
                    });
                } else {
                    // Single checkbox
                    const checkboxWrapper = createCheckboxElement(
                        'Checkbox Label',
                        content,
                        isDisabled,
                        isAgentic,
                        isSelected,
                        hasTooltip,
                        isRequired
                    );
                    container.appendChild(checkboxWrapper);
                }
                
                previewContainer.innerHTML = '';
                previewContainer.appendChild(container);
                
                function createCheckboxElement(labelText, content, disabled, agentic, checked, tooltip, required) {
                    const wrapper = document.createElement('label');
                    wrapper.style.cssText = 'display: flex; align-items: center; cursor: pointer; user-select: none; gap: 0.75rem;';
                    
                    // Create checkbox input (size is always med)
                    const checkbox = document.createElement('input');
                    checkbox.type = 'checkbox';
                    checkbox.checked = checked;
                    checkbox.disabled = disabled;
                    checkbox.style.cssText = `
                        width: 20px;
                        height: 20px;
                        cursor: ${disabled ? 'not-allowed' : 'pointer'};
                        accent-color: ${agentic ? '#111111' : '#c4633a'};
                        opacity: ${disabled ? '0.5' : '1'};
                    `;
                    
                    // Create label text container
                    const labelContainer = document.createElement('div');
                    labelContainer.style.cssText = 'display: flex; align-items: center; gap: 0.5rem;';
                    
                    // Handle required indicator - place to the left of label
                    if (required) {
                        const requiredIndicator = document.createElement('span');
                        requiredIndicator.textContent = '*';
                        requiredIndicator.style.cssText = 'color: #ba0517; font-weight: 600; margin-right: 4px;';
                        labelContainer.appendChild(requiredIndicator);
                    }
                    
                    // Create label text
                    const label = document.createElement('span');
                    label.textContent = labelText;
                    label.style.cssText = `
                        font-size: 1rem;
                        color: ${disabled ? '#9c9284' : '#111111'};
                    `;
                    labelContainer.appendChild(label);
                    
                    // Handle tooltip - add to the right of label (when content === 'tooltip')
                    if (tooltip) {
                        const tooltipIcon = document.createElement('span');
                        tooltipIcon.textContent = 'ℹ️';
                        tooltipIcon.title = 'Additional information about this option';
                        tooltipIcon.style.cssText = 'font-size: 0.875rem; opacity: 0.6; cursor: help;';
                        labelContainer.appendChild(tooltipIcon);
                    }
                    
                    // Apply content positioning
                    if (content === 'right-to-left (label first)') {
                        wrapper.appendChild(labelContainer);
                        wrapper.appendChild(checkbox);
                    } else {
                        // left-to-right (checkbox first) (default) or tooltip
                        wrapper.appendChild(checkbox);
                        wrapper.appendChild(labelContainer);
                    }
                    
                    // Apply agentic styling
                    if (agentic) {
                        checkbox.style.accentColor = '#111111';
                        checkbox.style.filter = 'drop-shadow(0 0 4px rgba(147, 51, 234, 0.5))';
                    }
                    
                    return wrapper;
                }
            },
            'accordions': function(variant, style, size, content) {
                const previewContainer = document.getElementById('component-preview');
                if (!previewContainer) return;
                
                // Get toggle states
                const hasIcon = document.getElementById('toggle-icon')?.checked || false;
                const hasOverflowMenu = document.getElementById('toggle-overflow-menu')?.checked || false;
                const isNested = document.getElementById('toggle-nested')?.checked || false;
                const isDisabled = document.getElementById('toggle-disabled')?.checked || false;
                const isAgentic = document.getElementById('toggle-agentic')?.checked || false;
                
                // Create accordion container
                const accordion = document.createElement('div');
                accordion.className = 'preview-accordion';
                accordion.setAttribute('role', 'presentation');
                accordion.style.cssText = `
                    width: 100%;
                    max-width: 600px;
                    border: 1px solid #d9d0c2;
                    border-radius: 8px;
                    overflow: hidden;
                    background: white;
                    ${isAgentic ? 'box-shadow: 0 0 20px rgba(147, 51, 234, 0.3); border-color: #111111;' : ''}
                `;
                
                // Section data (Lucide icon names)
                const sections = [
                    { 
                        id: 'section-1',
                        title: 'Accordion Section A', 
                        icon: 'globe',
                        content: 'This is the content for Section A. It can contain any type of content including text, images, forms, or other components.',
                        expanded: true 
                    },
                    { 
                        id: 'section-2',
                        title: 'Accordion Section B', 
                        icon: 'globe',
                        content: 'This is the content for Section B. Multiple sections help organize related content into manageable chunks.',
                        expanded: false 
                    },
                    { 
                        id: 'section-3',
                        title: 'Accordion Section C', 
                        icon: 'globe',
                        content: 'This is the content for Section C. Users can expand sections to reveal more information.',
                        expanded: false 
                    }
                ];
                
                // Track expanded sections for single-expand behavior
                let expandedSections = new Set(['section-1']);
                
                // Create sections
                sections.forEach((sectionData, index) => {
                    const section = document.createElement('div');
                    section.className = 'accordion-section';
                    section.setAttribute('data-section-id', sectionData.id);
                    section.style.cssText = `
                        border-bottom: ${index < sections.length - 1 ? '1px solid #d9d0c2' : 'none'};
                    `;
                    
                    // Header
                    const header = document.createElement('button');
                    header.className = 'accordion-header';
                    header.setAttribute('aria-expanded', sectionData.expanded);
                    header.setAttribute('aria-controls', `content-${sectionData.id}`);
                    header.disabled = isDisabled;
                    header.style.cssText = `
                        width: 100%;
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                        padding: 1rem 1.25rem;
                        background: ${sectionData.expanded ? '#ede6da' : 'white'};
                        border: none;
                        cursor: ${isDisabled ? 'not-allowed' : 'pointer'};
                        text-align: left;
                        font-size: 0.9375rem;
                        font-weight: 600;
                        color: ${isDisabled ? '#9c9284' : '#111111'};
                        transition: background 0.2s ease;
                        opacity: ${isDisabled ? '0.6' : '1'};
                        ${isAgentic ? 'color: #8a4527;' : ''}
                    `;
                    
                    // Header left content (chevron + icon + title)
                    const headerLeft = document.createElement('div');
                    headerLeft.style.cssText = 'display: flex; align-items: center; gap: 0.75rem;';
                    
                    // Chevron (now on the left)
                    const chevron = document.createElement('span');
                    chevron.className = 'accordion-chevron';
                    chevron.innerHTML = sectionData.expanded ? '▼' : '▶';
                    chevron.style.cssText = `
                        font-size: 0.625rem;
                        color: #666666;
                        transition: transform 0.2s ease;
                        ${isAgentic ? 'color: #111111;' : ''}
                    `;
                    headerLeft.appendChild(chevron);
                    
                    // Add icon if Icon (leading) toggle is on (between chevron and label)
                    if (hasIcon) {
                        const iconWrap = document.createElement('span');
                        iconWrap.setAttribute('aria-hidden', 'true');
                        iconWrap.innerHTML = `<i data-lucide="${sectionData.icon}"></i>`;
                        iconWrap.style.cssText = 'font-size: 1.125rem; width: 1.125rem; height: 1.125rem; display: inline-flex; align-items: center; justify-content: center; color: #666666;';
                        headerLeft.appendChild(iconWrap);
                    }
                    
                    const title = document.createElement('span');
                    title.textContent = sectionData.title;
                    headerLeft.appendChild(title);
                    
                    header.appendChild(headerLeft);
                    
                    // Header right content (overflow menu only)
                    const headerRight = document.createElement('div');
                    headerRight.style.cssText = 'display: flex; align-items: center; gap: 0.5rem; position: relative;';
                    
                    // Overflow menu
                    if (hasOverflowMenu) {
                        const overflowContainer = document.createElement('div');
                        overflowContainer.style.cssText = 'position: relative;';
                        
                        const overflowBtn = document.createElement('button');
                        overflowBtn.innerHTML = '▾';
                        overflowBtn.style.cssText = `
                            background: none;
                            border: 1px solid #d9d0c2;
                            font-size: 0.875rem;
                            color: #666666;
                            cursor: pointer;
                            padding: 0.25rem 0.5rem;
                            border-radius: 4px;
                            line-height: 1;
                            display: flex;
                            align-items: center;
                            gap: 0.25rem;
                        `;
                        
                        // Dropdown menu
                        const dropdownMenu = document.createElement('div');
                        dropdownMenu.style.cssText = `
                            display: none;
                            position: absolute;
                            top: 100%;
                            right: 0;
                            margin-top: 0.25rem;
                            background: white;
                            border: 1px solid #d9d0c2;
                            border-radius: 6px;
                            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                            min-width: 120px;
                            z-index: 100;
                            overflow: hidden;
                        `;
                        
                        // Menu options
                        ['Option 1', 'Option 2', 'Option 3'].forEach((option, optIndex) => {
                            const menuItem = document.createElement('button');
                            menuItem.textContent = option;
                            menuItem.style.cssText = `
                                display: block;
                                width: 100%;
                                padding: 0.625rem 1rem;
                                background: white;
                                border: none;
                                text-align: left;
                                font-size: 0.8125rem;
                                color: #111111;
                                cursor: pointer;
                                border-bottom: ${optIndex < 2 ? '1px solid #ede6da' : 'none'};
                            `;
                            menuItem.onmouseenter = () => menuItem.style.background = '#ede6da';
                            menuItem.onmouseleave = () => menuItem.style.background = 'white';
                            menuItem.onclick = (e) => {
                                e.stopPropagation();
                                dropdownMenu.style.display = 'none';
                                console.log(`${option} selected for: ${sectionData.title}`);
                            };
                            dropdownMenu.appendChild(menuItem);
                        });
                        
                        overflowBtn.onclick = (e) => {
                            e.stopPropagation();
                            // Close all other dropdowns first
                            accordion.querySelectorAll('.overflow-dropdown').forEach(d => d.style.display = 'none');
                            // Toggle this dropdown
                            const isOpen = dropdownMenu.style.display === 'block';
                            dropdownMenu.style.display = isOpen ? 'none' : 'block';
                        };
                        
                        // Close dropdown when clicking outside
                        document.addEventListener('click', () => {
                            dropdownMenu.style.display = 'none';
                        });
                        
                        dropdownMenu.className = 'overflow-dropdown';
                        overflowContainer.appendChild(overflowBtn);
                        overflowContainer.appendChild(dropdownMenu);
                        headerRight.appendChild(overflowContainer);
                    }
                    
                    header.appendChild(headerRight);
                    
                    // Content panel
                    const contentPanel = document.createElement('div');
                    contentPanel.id = `content-${sectionData.id}`;
                    contentPanel.className = 'accordion-content';
                    contentPanel.setAttribute('role', 'region');
                    contentPanel.setAttribute('aria-labelledby', `header-${sectionData.id}`);
                    contentPanel.style.cssText = `
                        display: ${sectionData.expanded ? 'block' : 'none'};
                        padding: 1rem 1.25rem;
                        background: white;
                        color: #666666;
                        font-size: 0.875rem;
                        line-height: 1.6;
                        border-top: 1px solid #d9d0c2;
                    `;
                    
                    // Add content text
                    const contentText = document.createElement('p');
                    contentText.style.margin = '0';
                    contentText.textContent = sectionData.content;
                    contentPanel.appendChild(contentText);
                    
                    // Add nested accordion if toggle is on
                    if (isNested && index === 0) {
                        const nestedContainer = document.createElement('div');
                        nestedContainer.style.cssText = 'margin-top: 1rem; padding-top: 1rem; border-top: 1px dashed #d9d0c2;';
                        
                        const nestedLabel = document.createElement('div');
                        nestedLabel.style.cssText = 'font-size: 0.75rem; color: #9c9284; margin-bottom: 0.5rem; text-transform: uppercase; letter-spacing: 0.05em;';
                        nestedLabel.textContent = 'Nested Accordion';
                        nestedContainer.appendChild(nestedLabel);
                        
                        const nestedAccordion = document.createElement('div');
                        nestedAccordion.style.cssText = `
                            border: 1px solid #d9d0c2;
                            border-radius: 6px;
                            overflow: hidden;
                            ${isAgentic ? 'border-color: #d9a98a;' : ''}
                        `;
                        
                        // Nested sections
                        const nestedSections = [
                            { title: 'Nested Item 1', content: 'Nested content 1', expanded: false },
                            { title: 'Nested Item 2', content: 'Nested content 2', expanded: false }
                        ];
                        
                        nestedSections.forEach((nested, nIndex) => {
                            const nestedSection = document.createElement('div');
                            nestedSection.style.cssText = `border-bottom: ${nIndex < nestedSections.length - 1 ? '1px solid #d9d0c2' : 'none'};`;
                            
                            const nestedHeader = document.createElement('button');
                            nestedHeader.style.cssText = `
                                width: 100%;
                                display: flex;
                                align-items: center;
                                justify-content: space-between;
                                padding: 0.75rem 1rem;
                                background: #ede6da;
                                border: none;
                                cursor: pointer;
                                font-size: 0.8125rem;
                                font-weight: 500;
                                color: #111111;
                            `;
                            const nestedChevron = document.createElement('span');
                            nestedChevron.className = 'nested-accordion-chevron';
                            nestedChevron.style.cssText = 'font-size: 0.625rem; color: #666666; margin-right: 0.5rem; flex-shrink: 0;';
                            nestedChevron.textContent = nested.expanded ? '▼' : '▶';
                            const nestedTitle = document.createElement('span');
                            nestedTitle.textContent = nested.title;
                            nestedHeader.appendChild(nestedChevron);
                            nestedHeader.appendChild(nestedTitle);
                            
                            const nestedContent = document.createElement('div');
                            nestedContent.style.cssText = 'display: none; padding: 0.75rem 1rem; font-size: 0.8125rem; color: #666666;';
                            nestedContent.textContent = nested.content;
                            
                            nestedHeader.onclick = (e) => {
                                e.stopPropagation();
                                const isOpen = nestedContent.style.display === 'block';
                                nestedContent.style.display = isOpen ? 'none' : 'block';
                                nestedChevron.textContent = isOpen ? '▶' : '▼';
                            };
                            
                            nestedSection.appendChild(nestedHeader);
                            nestedSection.appendChild(nestedContent);
                            nestedAccordion.appendChild(nestedSection);
                        });
                        
                        nestedContainer.appendChild(nestedAccordion);
                        contentPanel.appendChild(nestedContainer);
                    }
                    
                    // Click handler for header
                    if (!isDisabled) {
                        header.onclick = (e) => {
                            // Don't toggle if clicking on overflow menu
                            if (e.target.closest('.overflow-dropdown') || e.target.closest('button:not(.accordion-header)')) {
                                return;
                            }
                            
                            const isExpanded = contentPanel.style.display === 'block';
                            
                            if (variant === 'single-expand') {
                                // Close all other sections
                                accordion.querySelectorAll('.accordion-content').forEach(panel => {
                                    panel.style.display = 'none';
                                });
                                accordion.querySelectorAll('.accordion-header').forEach(h => {
                                    h.setAttribute('aria-expanded', 'false');
                                    h.style.background = 'white';
                                    h.querySelector('.accordion-chevron').innerHTML = '▶';
                                });
                            }
                            
                            // Toggle current section
                            contentPanel.style.display = isExpanded ? 'none' : 'block';
                            header.setAttribute('aria-expanded', !isExpanded);
                            header.style.background = isExpanded ? 'white' : '#ede6da';
                            chevron.innerHTML = isExpanded ? '▶' : '▼';
                        };
                        
                        // Hover effect
                        header.onmouseenter = () => {
                            if (!isDisabled) {
                                header.style.background = '#ede6da';
                            }
                        };
                        header.onmouseleave = () => {
                            if (!isDisabled) {
                                const isExpanded = header.getAttribute('aria-expanded') === 'true';
                                header.style.background = isExpanded ? '#ede6da' : 'white';
                            }
                        };
                    }
                    
                    section.appendChild(header);
                    section.appendChild(contentPanel);
                    accordion.appendChild(section);
                });
                
                // Add variant indicator
                const variantIndicator = document.createElement('div');
                variantIndicator.style.cssText = `
                    margin-top: 1rem;
                    padding: 0.75rem 1rem;
                    background: ${isAgentic ? 'linear-gradient(135deg, #f1e2d4 0%, #f1e2d4 100%)' : '#ede6da'};
                    border-radius: 6px;
                    font-size: 0.8125rem;
                    color: ${isAgentic ? '#8a4527' : '#666666'};
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                `;
                variantIndicator.innerHTML = `
                    <strong>Behavior:</strong> ${variant === 'single-expand' ? 'Single-expand (one section at a time)' : 'Multi-expand (multiple sections can be open)'}
                    ${isAgentic ? '<span style="margin-left: auto; background: #111111; color: white; padding: 0.125rem 0.5rem; border-radius: 4px; font-size: 0.6875rem; font-weight: 600;">AGENTIC</span>' : ''}
                `;
                
                previewContainer.innerHTML = '';
                previewContainer.style.cssText = 'display: flex; flex-direction: column; align-items: center; padding: 1.5rem;';
                previewContainer.appendChild(accordion);
                previewContainer.appendChild(variantIndicator);
                // Replace data-lucide placeholders with SVGs after accordion is in the DOM
                if (typeof lucide !== 'undefined') lucide.createIcons();
            },
            'text-inputs': function(variant, style, size, content) {
                const previewContainer = document.getElementById('component-preview');
                if (!previewContainer) return;
                
                // Get toggle states
                const isDisabled = document.getElementById('toggle-disabled')?.checked || false;
                const isRequired = document.getElementById('toggle-required')?.checked || false;
                const isAgentic = document.getElementById('toggle-agentic')?.checked || false;
                const hasHelp = document.getElementById('toggle-help')?.checked || false;
                const hasSupportText = document.getElementById('toggle-support-text')?.checked || document.getElementById('toggle-support-text-icon')?.checked || false;
                const hasSupportTextIcon = document.getElementById('toggle-support-text-icon')?.checked || false;
                
                // Get label position
                const labelPosition = document.querySelector('input[name="label-position"]:checked')?.value || 'label-above';
                
                // Helper function to create a single input field
                function createInputField(labelText, inputType, placeholderText) {
                    const fieldWrapper = document.createElement('div');
                    fieldWrapper.className = 'preview-text-input';
                    fieldWrapper.style.cssText = `
                        width: 100%;
                        ${labelPosition === 'label-inline' ? 'display: flex; align-items: center; gap: 1rem;' : ''}
                    `;
                    
                    // Create label (unless hidden)
                    if (labelPosition !== 'label-hidden') {
                        const label = document.createElement('label');
                        label.style.cssText = `
                            display: ${labelPosition === 'label-inline' ? 'inline-flex' : 'flex'};
                            align-items: center;
                            gap: 0.125rem;
                            font-size: 0.875rem;
                            font-weight: 500;
                            color: ${isDisabled ? '#9c9284' : '#111111'};
                            margin-bottom: ${labelPosition === 'label-above' ? '0.5rem' : '0'};
                            ${labelPosition === 'label-inline' ? 'white-space: nowrap; min-width: 80px;' : ''}
                            ${isAgentic ? 'color: #8a4527;' : ''}
                        `;
                        
                        // Add required indicator TO THE LEFT of label
                        if (isRequired) {
                            const requiredSpan = document.createElement('span');
                            requiredSpan.textContent = '*';
                            requiredSpan.style.cssText = 'color: #ba0517; margin-right: 2px;';
                            label.appendChild(requiredSpan);
                        }
                        
                        const labelTextSpan = document.createElement('span');
                        labelTextSpan.textContent = labelText;
                        label.appendChild(labelTextSpan);
                        
                        // Add help button-icon TO THE RIGHT of label (triggers tooltip on hover)
                        if (hasHelp) {
                            const helpBtn = document.createElement('button');
                            helpBtn.type = 'button';
                            helpBtn.style.cssText = `
                                background: none;
                                border: none;
                                cursor: pointer;
                                padding: 0.125rem;
                                margin-left: 0.375rem;
                                display: inline-flex;
                                align-items: center;
                                justify-content: center;
                                color: ${isAgentic ? '#111111' : '#666666'};
                                border-radius: 50%;
                                transition: background 0.2s ease, color 0.2s ease;
                                position: relative;
                            `;
                            helpBtn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`;
                            
                            // Create tooltip
                            const tooltip = document.createElement('div');
                            tooltip.style.cssText = `
                                position: absolute;
                                bottom: calc(100% + 8px);
                                left: 50%;
                                transform: translateX(-50%);
                                background: #111111;
                                color: white;
                                padding: 0.5rem 0.75rem;
                                border-radius: 6px;
                                font-size: 0.75rem;
                                white-space: nowrap;
                                opacity: 0;
                                visibility: hidden;
                                transition: opacity 0.2s ease, visibility 0.2s ease;
                                z-index: 100;
                                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                            `;
                            tooltip.textContent = 'Additional help information for this field';
                            
                            // Add tooltip arrow
                            const arrow = document.createElement('div');
                            arrow.style.cssText = `
                                position: absolute;
                                top: 100%;
                                left: 50%;
                                transform: translateX(-50%);
                                border: 6px solid transparent;
                                border-top-color: #111111;
                            `;
                            tooltip.appendChild(arrow);
                            
                            helpBtn.appendChild(tooltip);
                            
                            // Show/hide tooltip on hover
                            helpBtn.onmouseenter = () => {
                                helpBtn.style.color = isAgentic ? '#8a4527' : '#c4633a';
                                helpBtn.style.background = isAgentic ? 'rgba(147, 51, 234, 0.1)' : 'rgba(196, 99, 58, 0.1)';
                                tooltip.style.opacity = '1';
                                tooltip.style.visibility = 'visible';
                            };
                            helpBtn.onmouseleave = () => {
                                helpBtn.style.color = isAgentic ? '#111111' : '#666666';
                                helpBtn.style.background = 'none';
                                tooltip.style.opacity = '0';
                                tooltip.style.visibility = 'hidden';
                            };
                            
                            label.appendChild(helpBtn);
                        }
                        
                        fieldWrapper.appendChild(label);
                    }
                    
                    // Create input container (for inline layout)
                    const inputContainer = document.createElement('div');
                    inputContainer.style.cssText = labelPosition === 'label-inline' ? 'flex: 1;' : '';
                    
                    // Create input element
                    const input = document.createElement('input');
                    input.type = inputType || 'text';
                    input.placeholder = placeholderText;
                    input.disabled = isDisabled;
                    input.style.cssText = `
                        width: 100%;
                        padding: 0.625rem 0.875rem;
                        font-size: 0.9375rem;
                        border: 1px solid ${isDisabled ? '#d9d0c2' : isAgentic ? '#111111' : '#c7bdae'};
                        border-radius: 6px;
                        background: ${isDisabled ? '#ede6da' : 'white'};
                        color: ${isDisabled ? '#9c9284' : '#111111'};
                        outline: none;
                        transition: border-color 0.2s ease, box-shadow 0.2s ease;
                        ${isAgentic ? 'box-shadow: 0 0 0 3px rgba(147, 51, 234, 0.1);' : ''}
                    `;
                    
                    // Add focus styles
                    if (!isDisabled) {
                        input.onfocus = () => {
                            input.style.borderColor = isAgentic ? '#8a4527' : '#c4633a';
                            input.style.boxShadow = isAgentic 
                                ? '0 0 0 3px rgba(147, 51, 234, 0.2)' 
                                : '0 0 0 3px rgba(196, 99, 58, 0.1)';
                        };
                        input.onblur = () => {
                            input.style.borderColor = isAgentic ? '#111111' : '#c7bdae';
                            input.style.boxShadow = isAgentic ? '0 0 0 3px rgba(147, 51, 234, 0.1)' : 'none';
                        };
                    }
                    
                    inputContainer.appendChild(input);
                    
                    // Add support text (with optional leading icon)
                    if (hasSupportText) {
                        const supportText = document.createElement('div');
                        supportText.style.cssText = `
                            font-size: 0.75rem;
                            color: #666666;
                            margin-top: 0.375rem;
                            display: flex;
                            align-items: center;
                            gap: 0.375rem;
                        `;
                        if (hasSupportTextIcon) {
                            const iconSpan = document.createElement('span');
                            iconSpan.style.cssText = 'display: inline-flex; align-items: center; color: #c4633a;';
                            iconSpan.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>';
                            supportText.appendChild(iconSpan);
                        }
                        const textSpan = document.createElement('span');
                        textSpan.textContent = 'Additional support information';
                        supportText.appendChild(textSpan);
                        inputContainer.appendChild(supportText);
                    }
                    
                    fieldWrapper.appendChild(inputContainer);
                    return fieldWrapper;
                }
                
                // Create main wrapper
                const wrapper = document.createElement('div');
                wrapper.style.cssText = 'width: 100%; max-width: 500px;';
                
                // Handle GROUP variant
                if (variant === 'group') {
                    // Group heading label
                    const groupLabel = document.createElement('div');
                    groupLabel.style.cssText = `
                        font-size: 1rem;
                        font-weight: 600;
                        color: ${isAgentic ? '#8a4527' : '#111111'};
                        margin-bottom: 1rem;
                        padding-bottom: 0.5rem;
                        border-bottom: 2px solid ${isAgentic ? '#111111' : '#d9d0c2'};
                        display: flex;
                        align-items: center;
                        gap: 0.25rem;
                    `;
                    
                    if (isRequired) {
                        const requiredSpan = document.createElement('span');
                        requiredSpan.textContent = '*';
                        requiredSpan.style.cssText = 'color: #ba0517;';
                        groupLabel.appendChild(requiredSpan);
                    }
                    
                    const groupLabelText = document.createElement('span');
                    groupLabelText.textContent = 'Contact Information';
                    groupLabel.appendChild(groupLabelText);
                    
                    // Add help button-icon to group label
                    if (hasHelp) {
                        const helpBtn = document.createElement('button');
                        helpBtn.type = 'button';
                        helpBtn.style.cssText = `
                            background: none;
                            border: none;
                            cursor: pointer;
                            padding: 0.125rem;
                            margin-left: 0.5rem;
                            display: inline-flex;
                            align-items: center;
                            justify-content: center;
                            color: ${isAgentic ? '#111111' : '#666666'};
                            border-radius: 50%;
                            transition: background 0.2s ease, color 0.2s ease;
                            position: relative;
                        `;
                        helpBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`;
                        
                        const tooltip = document.createElement('div');
                        tooltip.style.cssText = `
                            position: absolute;
                            bottom: calc(100% + 8px);
                            left: 50%;
                            transform: translateX(-50%);
                            background: #111111;
                            color: white;
                            padding: 0.5rem 0.75rem;
                            border-radius: 6px;
                            font-size: 0.75rem;
                            white-space: nowrap;
                            opacity: 0;
                            visibility: hidden;
                            transition: opacity 0.2s ease, visibility 0.2s ease;
                            z-index: 100;
                            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                        `;
                        tooltip.textContent = 'Enter your contact details below';
                        
                        const arrow = document.createElement('div');
                        arrow.style.cssText = `
                            position: absolute;
                            top: 100%;
                            left: 50%;
                            transform: translateX(-50%);
                            border: 6px solid transparent;
                            border-top-color: #111111;
                        `;
                        tooltip.appendChild(arrow);
                        helpBtn.appendChild(tooltip);
                        
                        helpBtn.onmouseenter = () => {
                            helpBtn.style.color = isAgentic ? '#8a4527' : '#c4633a';
                            helpBtn.style.background = isAgentic ? 'rgba(147, 51, 234, 0.1)' : 'rgba(196, 99, 58, 0.1)';
                            tooltip.style.opacity = '1';
                            tooltip.style.visibility = 'visible';
                        };
                        helpBtn.onmouseleave = () => {
                            helpBtn.style.color = isAgentic ? '#111111' : '#666666';
                            helpBtn.style.background = 'none';
                            tooltip.style.opacity = '0';
                            tooltip.style.visibility = 'hidden';
                        };
                        
                        groupLabel.appendChild(helpBtn);
                    }
                    
                    wrapper.appendChild(groupLabel);
                    
                    // Create group of inputs
                    const fieldsContainer = document.createElement('div');
                    fieldsContainer.style.cssText = 'display: flex; flex-direction: column; gap: 1rem;';
                    
                    const fields = [
                        { label: 'Full Name', type: 'text', placeholder: 'Enter full name...' },
                        { label: 'Email Address', type: 'email', placeholder: 'name@example.com' },
                        { label: 'Phone Number', type: 'tel', placeholder: '(555) 123-4567' }
                    ];
                    
                    fields.forEach(field => {
                        fieldsContainer.appendChild(createInputField(field.label, field.type, field.placeholder));
                    });
                    
                    wrapper.appendChild(fieldsContainer);
                } else {
                    // SINGLE variant - just one input
                    wrapper.appendChild(createInputField('Field Label', content || 'text', getPlaceholder(content)));
                }
                
                // Create indicator
                const indicator = document.createElement('div');
                indicator.style.cssText = `
                    margin-top: 1.5rem;
                    padding: 0.75rem 1rem;
                    background: ${isAgentic ? 'linear-gradient(135deg, #f1e2d4 0%, #f1e2d4 100%)' : '#ede6da'};
                    border-radius: 6px;
                    font-size: 0.8125rem;
                    color: ${isAgentic ? '#8a4527' : '#666666'};
                    display: flex;
                    flex-wrap: wrap;
                    align-items: center;
                    gap: 0.75rem;
                `;
                
                let indicatorHTML = `<strong>Variant:</strong> ${variant || 'single'}`;
                indicatorHTML += ` | <strong>Type:</strong> ${variant === 'group' ? 'mixed' : (content || 'text')}`;
                indicatorHTML += ` | <strong>Label:</strong> ${labelPosition.replace('label-', '')}`;
                if (hasHelp) indicatorHTML += ' | <span style="color: #c4633a;">+ help</span>';
                if (hasSupportText) indicatorHTML += hasSupportTextIcon ? ' | <span style="color: #c4633a;">+ support-text + icon</span>' : ' | <span style="color: #c4633a;">+ support-text</span>';
                if (isRequired) indicatorHTML += ' | <span style="color: #ba0517;">required</span>';
                if (isDisabled) indicatorHTML += ' | <span style="color: #9c9284;">disabled</span>';
                if (isAgentic) indicatorHTML += '<span style="margin-left: auto; background: #111111; color: white; padding: 0.125rem 0.5rem; border-radius: 4px; font-size: 0.6875rem; font-weight: 600;">AGENTIC</span>';
                
                indicator.innerHTML = indicatorHTML;
                
                previewContainer.innerHTML = '';
                previewContainer.style.cssText = 'display: flex; flex-direction: column; align-items: center; padding: 2rem; background: #ffffff; border-radius: 8px;';
                previewContainer.appendChild(wrapper);
                previewContainer.appendChild(indicator);
                
                // Helper function for placeholder text
                function getPlaceholder(type) {
                    const placeholders = {
                        'text': 'Enter text...',
                        'email': 'name@example.com',
                        'password': '••••••••',
                        'number': '0',
                        'search': 'Search...',
                        'tel': '(555) 123-4567',
                        'url': 'https://example.com'
                    };
                    return placeholders[type] || 'Enter text...';
                }
            },
            'popovers': function(variant, style, size, content) {
                const previewContainer = document.getElementById('component-preview');
                if (!previewContainer) return;
                
                // Get nubbin position
                const nubbinPosition = document.querySelector('input[name="nubbinPosition"]:checked')?.value || 'top';
                
                // Style configurations
                const styleConfig = {
                    'neutral': { bg: '#ffffff', border: '#d9d0c2', text: '#111111', headerBg: '#ede6da' },
                    'brand': { bg: '#ffffff', border: '#c4633a', text: '#111111', headerBg: '#faf3ea' },
                    'error': { bg: '#ffffff', border: '#ba0517', text: '#111111', headerBg: '#fef2f2' },
                    'warning': { bg: '#ffffff', border: '#f59e0b', text: '#111111', headerBg: '#fffbeb' },
                    'dark': { bg: '#111111', border: '#111111', text: '#ffffff', headerBg: '#111111' },
                    'feature': { bg: '#c4633a', border: '#c4633a', text: '#ffffff', headerBg: 'rgba(255,255,255,0.1)' }
                };
                const config = styleConfig[style] || styleConfig['neutral'];
                
                // Size configurations
                const sizeConfig = {
                    'small': '215px',
                    'medium': '320px',
                    'large': '400px',
                    'full': '100%'
                };
                const popoverWidth = sizeConfig[size?.split(' ')[0]] || '320px';
                
                // Create wrapper for positioning
                const wrapper = document.createElement('div');
                wrapper.style.cssText = 'position: relative; display: flex; flex-direction: column; align-items: center; gap: 1rem; padding: 3rem 2rem;';
                
                // Create trigger button
                const trigger = document.createElement('button');
                trigger.style.cssText = `
                    padding: 0.75rem 1.5rem;
                    background: #c4633a;
                    color: white;
                    border: none;
                    border-radius: 6px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: background 0.2s ease;
                `;
                trigger.textContent = 'Trigger Element';
                trigger.onmouseenter = () => trigger.style.background = '#8a4527';
                trigger.onmouseleave = () => trigger.style.background = '#c4633a';
                
                // Create popover wrapper (for nubbin positioning)
                const popoverWrapper = document.createElement('div');
                popoverWrapper.style.cssText = 'position: relative; display: inline-block;';
                
                // Create popover container
                const popover = document.createElement('div');
                popover.className = 'preview-popover';
                const isGradient = style === 'feature';
                popover.style.cssText = `
                    ${isGradient ? 'background: ' + config.bg + ';' : 'background: ' + config.bg + ';'}
                    border: 1px solid ${config.border};
                    border-radius: 8px;
                    width: ${popoverWidth};
                    max-width: 100%;
                    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
                    color: ${config.text};
                    overflow: hidden;
                `;
                
                // Add nubbin if standard variant
                if (variant === 'standard') {
                    const nubbin = document.createElement('div');
                    const nubbinSize = 12;
                    const nubbinColor = style === 'dark' ? '#111111' : style === 'feature' ? '#c4633a' : '#ffffff';
                    
                    let nubbinStyles = `
                        position: absolute;
                        width: 0;
                        height: 0;
                        z-index: 10;
                    `;
                    
                    // Create border nubbin (outline)
                    const nubbinBorder = document.createElement('div');
                    let nubbinBorderStyles = `
                        position: absolute;
                        width: 0;
                        height: 0;
                        z-index: 9;
                    `;
                    
                    switch(nubbinPosition) {
                        case 'top':
                            nubbinStyles += `
                                top: -${nubbinSize}px;
                                left: 50%;
                                transform: translateX(-50%);
                                border-left: ${nubbinSize}px solid transparent;
                                border-right: ${nubbinSize}px solid transparent;
                                border-bottom: ${nubbinSize}px solid ${nubbinColor};
                            `;
                            nubbinBorderStyles += `
                                top: -${nubbinSize + 1}px;
                                left: 50%;
                                transform: translateX(-50%);
                                border-left: ${nubbinSize + 1}px solid transparent;
                                border-right: ${nubbinSize + 1}px solid transparent;
                                border-bottom: ${nubbinSize + 1}px solid ${config.border};
                            `;
                            break;
                        case 'bottom':
                            nubbinStyles += `
                                bottom: -${nubbinSize}px;
                                left: 50%;
                                transform: translateX(-50%);
                                border-left: ${nubbinSize}px solid transparent;
                                border-right: ${nubbinSize}px solid transparent;
                                border-top: ${nubbinSize}px solid ${nubbinColor};
                            `;
                            nubbinBorderStyles += `
                                bottom: -${nubbinSize + 1}px;
                                left: 50%;
                                transform: translateX(-50%);
                                border-left: ${nubbinSize + 1}px solid transparent;
                                border-right: ${nubbinSize + 1}px solid transparent;
                                border-top: ${nubbinSize + 1}px solid ${config.border};
                            `;
                            break;
                        case 'left':
                            nubbinStyles += `
                                left: -${nubbinSize}px;
                                top: 50%;
                                transform: translateY(-50%);
                                border-top: ${nubbinSize}px solid transparent;
                                border-bottom: ${nubbinSize}px solid transparent;
                                border-right: ${nubbinSize}px solid ${nubbinColor};
                            `;
                            nubbinBorderStyles += `
                                left: -${nubbinSize + 1}px;
                                top: 50%;
                                transform: translateY(-50%);
                                border-top: ${nubbinSize + 1}px solid transparent;
                                border-bottom: ${nubbinSize + 1}px solid transparent;
                                border-right: ${nubbinSize + 1}px solid ${config.border};
                            `;
                            break;
                        case 'right':
                            nubbinStyles += `
                                right: -${nubbinSize}px;
                                top: 50%;
                                transform: translateY(-50%);
                                border-top: ${nubbinSize}px solid transparent;
                                border-bottom: ${nubbinSize}px solid transparent;
                                border-left: ${nubbinSize}px solid ${nubbinColor};
                            `;
                            nubbinBorderStyles += `
                                right: -${nubbinSize + 1}px;
                                top: 50%;
                                transform: translateY(-50%);
                                border-top: ${nubbinSize + 1}px solid transparent;
                                border-bottom: ${nubbinSize + 1}px solid transparent;
                                border-left: ${nubbinSize + 1}px solid ${config.border};
                            `;
                            break;
                    }
                    
                    nubbin.style.cssText = nubbinStyles;
                    nubbinBorder.style.cssText = nubbinBorderStyles;
                    popoverWrapper.appendChild(nubbinBorder);
                    popoverWrapper.appendChild(nubbin);
                }
                
                // Get selected content options
                const contentCheckboxes = document.querySelectorAll('input[name="content"]:checked');
                const selectedContent = Array.from(contentCheckboxes).map(cb => cb.value);
                const showHeader = selectedContent.includes('header');
                const showBody = selectedContent.includes('body');
                const showFooter = selectedContent.includes('footer');
                const showBadge = selectedContent.includes('badge');
                const showGripper = selectedContent.includes('gripper');
                
                // Badge (above header, full width)
                if (showBadge) {
                    const badgeContainer = document.createElement('div');
                    badgeContainer.style.cssText = `
                        padding: 0.75rem 1.25rem 0 1.25rem;
                        background: ${config.headerBg};
                    `;
                    const badge = document.createElement('span');
                    badge.style.cssText = `
                        font-size: 0.6875rem;
                        font-weight: 600;
                        padding: 0.25rem 0.625rem;
                        border-radius: 4px;
                        display: inline-block;
                        background: ${style === 'error' ? '#fecaca' : style === 'warning' ? '#fef3c7' : style === 'feature' ? 'rgba(255,255,255,0.2)' : '#dbeafe'};
                        color: ${style === 'error' ? '#991b1b' : style === 'warning' ? '#92400e' : style === 'feature' ? 'white' : '#1d4ed8'};
                    `;
                    badge.textContent = style === 'feature' ? 'NEW' : 'BETA';
                    badgeContainer.appendChild(badge);
                    popover.appendChild(badgeContainer);
                }
                
                // Header (full width)
                if (showHeader) {
                    const header = document.createElement('div');
                    header.style.cssText = `
                        padding: ${showBadge ? '0.5rem' : '1rem'} 1.25rem 1rem 1.25rem;
                        background: ${config.headerBg};
                        ${showBody || showFooter ? 'border-bottom: 1px solid ' + (style === 'dark' || style === 'feature' ? 'rgba(255,255,255,0.1)' : '#d9d0c2') + ';' : ''}
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                    `;
                    
                    const headerLeft = document.createElement('div');
                    headerLeft.style.cssText = 'display: flex; align-items: center; gap: 0.5rem;';
                    
                    // Header icon
                    const headerIcon = document.createElement('span');
                    headerIcon.style.cssText = 'font-size: 1.25rem;';
                    headerIcon.textContent = style === 'error' ? '🚫' : style === 'warning' ? '⚠️' : style === 'feature' ? '✨' : 'ℹ️';
                    headerLeft.appendChild(headerIcon);
                    
                    const title = document.createElement('span');
                    title.style.cssText = 'font-weight: 600; font-size: 1rem;';
                    title.textContent = style === 'feature' ? 'New Feature' : 'Popover Title';
                    headerLeft.appendChild(title);
                    
                    header.appendChild(headerLeft);
                    
                    // Close button
                    const closeBtn = document.createElement('button');
                    closeBtn.style.cssText = `
                        background: none;
                        border: none;
                        color: ${config.text};
                        opacity: 0.6;
                        cursor: pointer;
                        font-size: 1.25rem;
                        line-height: 1;
                        padding: 0;
                        transition: opacity 0.2s ease;
                    `;
                    closeBtn.innerHTML = '×';
                    closeBtn.onmouseenter = () => closeBtn.style.opacity = '1';
                    closeBtn.onmouseleave = () => closeBtn.style.opacity = '0.6';
                    header.appendChild(closeBtn);
                    
                    popover.appendChild(header);
                }
                
                // Body wrapper (contains body and gripper side by side)
                if (showBody || showGripper) {
                    const bodyWrapper = document.createElement('div');
                    bodyWrapper.style.cssText = 'display: flex;';
                    
                    // Body content
                    if (showBody) {
                        const body = document.createElement('div');
                        body.style.cssText = 'flex: 1; padding: 1rem 1.25rem; font-size: 0.875rem; line-height: 1.6;';
                        body.textContent = style === 'feature' 
                            ? 'Discover our latest feature that helps you work smarter and faster. Click to learn more about what\'s new.'
                            : 'This is the popover body content. It can contain text, forms, or other interactive elements.';
                        bodyWrapper.appendChild(body);
                    } else {
                        // Spacer if no body but gripper is shown
                        const spacer = document.createElement('div');
                        spacer.style.cssText = 'flex: 1;';
                        bodyWrapper.appendChild(spacer);
                    }
                    
                    // Gripper (right side, same height as body - two columns of 5 dots)
                    if (showGripper) {
                        const gripper = document.createElement('div');
                        gripper.style.cssText = `
                            padding: 0.75rem 0.5rem;
                            display: flex;
                            align-items: center;
                            justify-content: center;
                            cursor: grab;
                            border-left: 1px solid ${style === 'dark' || style === 'feature' ? 'rgba(255,255,255,0.1)' : '#d9d0c2'};
                        `;
                        
                        const gripperDotsContainer = document.createElement('div');
                        gripperDotsContainer.style.cssText = 'display: flex; gap: 3px;';
                        
                        // Create two columns of 5 dots each
                        for (let col = 0; col < 2; col++) {
                            const column = document.createElement('div');
                            column.style.cssText = 'display: flex; flex-direction: column; gap: 3px;';
                            for (let row = 0; row < 5; row++) {
                                const dot = document.createElement('div');
                                dot.style.cssText = `
                                    width: 4px;
                                    height: 4px;
                                    border-radius: 50%;
                                    background: ${style === 'dark' || style === 'feature' ? 'rgba(255,255,255,0.4)' : '#9c9284'};
                                `;
                                column.appendChild(dot);
                            }
                            gripperDotsContainer.appendChild(column);
                        }
                        
                        gripper.appendChild(gripperDotsContainer);
                        bodyWrapper.appendChild(gripper);
                    }
                    
                    popover.appendChild(bodyWrapper);
                }
                
                // Footer with action buttons
                if (showFooter) {
                    const footer = document.createElement('div');
                    footer.style.cssText = `
                        padding: 0.75rem 1.25rem;
                        background: ${config.headerBg};
                        border-top: 1px solid ${style === 'dark' || style === 'feature' ? 'rgba(255,255,255,0.1)' : '#d9d0c2'};
                        display: flex;
                        justify-content: flex-end;
                        gap: 0.5rem;
                    `;
                    
                    const cancelBtn = document.createElement('button');
                    cancelBtn.style.cssText = `
                        padding: 0.5rem 1rem;
                        background: transparent;
                        border: 1px solid ${style === 'dark' || style === 'feature' ? 'rgba(255,255,255,0.3)' : '#c7bdae'};
                        border-radius: 4px;
                        color: ${config.text};
                        font-size: 0.875rem;
                        cursor: pointer;
                        transition: background 0.2s ease;
                    `;
                    cancelBtn.textContent = 'Cancel';
                    cancelBtn.onmouseenter = () => cancelBtn.style.background = style === 'dark' || style === 'feature' ? 'rgba(255,255,255,0.1)' : '#ede6da';
                    cancelBtn.onmouseleave = () => cancelBtn.style.background = 'transparent';
                    footer.appendChild(cancelBtn);
                    
                    const confirmBtn = document.createElement('button');
                    const confirmBg = style === 'error' ? '#ba0517' : style === 'warning' ? '#f59e0b' : style === 'feature' ? 'rgba(255,255,255,0.2)' : '#c4633a';
                    confirmBtn.style.cssText = `
                        padding: 0.5rem 1rem;
                        background: ${confirmBg};
                        border: none;
                        border-radius: 4px;
                        color: white;
                        font-size: 0.875rem;
                        font-weight: 600;
                        cursor: pointer;
                        transition: opacity 0.2s ease;
                    `;
                    confirmBtn.textContent = style === 'feature' ? 'Learn More' : 'Confirm';
                    confirmBtn.onmouseenter = () => confirmBtn.style.opacity = '0.9';
                    confirmBtn.onmouseleave = () => confirmBtn.style.opacity = '1';
                    footer.appendChild(confirmBtn);
                    
                    popover.appendChild(footer);
                }
                
                // If nothing selected, show a placeholder
                if (!showHeader && !showBody && !showFooter && !showBadge && !showGripper) {
                    const placeholder = document.createElement('div');
                    placeholder.style.cssText = 'padding: 2rem; text-align: center; color: #666666; font-size: 0.875rem;';
                    placeholder.textContent = 'Select content options to preview';
                    popover.appendChild(placeholder);
                }
                
                // Assemble
                popoverWrapper.appendChild(popover);
                wrapper.appendChild(trigger);
                wrapper.appendChild(popoverWrapper);
                
                // Info label
                const infoLabel = document.createElement('div');
                infoLabel.style.cssText = 'font-size: 0.75rem; color: #666666; text-align: center; margin-top: 0.5rem;';
                const contentList = selectedContent.length > 0 ? selectedContent.join(', ') : 'none';
                infoLabel.innerHTML = `<strong>Variant:</strong> ${variant} &nbsp;|&nbsp; <strong>Style:</strong> ${style} &nbsp;|&nbsp; <strong>Size:</strong> ${size?.split(' ')[0] || 'medium'}${variant === 'standard' ? ' &nbsp;|&nbsp; <strong>Nubbin:</strong> ' + nubbinPosition : ''} &nbsp;|&nbsp; <strong>Content:</strong> ${contentList}`;
                wrapper.appendChild(infoLabel);
                
                previewContainer.innerHTML = '';
                previewContainer.appendChild(wrapper);
            },
            'default': function(variant, style, size, content) {
                const previewContainer = document.getElementById('component-preview');
                if (!previewContainer) return;
                
                const preview = document.createElement('div');
                preview.className = 'preview-placeholder';
                preview.style.cssText = 'padding: 2rem; background: #ede6da; border: 2px dashed #c7bdae; border-radius: 8px; text-align: center; color: #666666;';
                preview.textContent = 'Preview not available for this component type';
                
                previewContainer.innerHTML = '';
                previewContainer.appendChild(preview);
            }
        };
        
        // Generate preview button click
        generateCodeBtn.addEventListener('click', generatePreview);
        
        // Add event listeners to toggles to regenerate preview when changed
        const disabledToggle = document.getElementById('toggle-disabled');
        const agenticToggle = document.getElementById('toggle-agentic');
        const selectedToggle = document.getElementById('toggle-selected');
        const requiredToggle = document.getElementById('toggle-required');
        
        if (disabledToggle) {
            disabledToggle.addEventListener('change', function() {
                // Only regenerate if preview section is already visible
                if (codeBlockSection.style.display !== 'none') {
                    generatePreview();
                }
            });
        }
        
        if (agenticToggle) {
            agenticToggle.addEventListener('change', function() {
                // Only regenerate if preview section is already visible
                if (codeBlockSection.style.display !== 'none') {
                    generatePreview();
                }
            });
        }
        
        if (selectedToggle) {
            selectedToggle.addEventListener('change', function() {
                // Only regenerate if preview section is already visible
                if (codeBlockSection.style.display !== 'none') {
                    generatePreview();
                }
            });
        }
        
        if (requiredToggle) {
            requiredToggle.addEventListener('change', function() {
                // Only regenerate if preview section is already visible
                if (codeBlockSection.style.display !== 'none') {
                    generatePreview();
                }
            });
        }
        
        // Accordion-specific toggles
        const iconToggle = document.getElementById('toggle-icon');
        const overflowMenuToggle = document.getElementById('toggle-overflow-menu');
        const nestedToggle = document.getElementById('toggle-nested');
        
        if (iconToggle) {
            iconToggle.addEventListener('change', function() {
                if (codeBlockSection.style.display !== 'none') {
                    generatePreview();
                }
            });
        }
        
        if (overflowMenuToggle) {
            overflowMenuToggle.addEventListener('change', function() {
                if (codeBlockSection.style.display !== 'none') {
                    generatePreview();
                }
            });
        }
        
        if (nestedToggle) {
            nestedToggle.addEventListener('change', function() {
                if (codeBlockSection.style.display !== 'none') {
                    generatePreview();
                }
            });
        }
        
        // Text-inputs specific toggles
        const helpToggle = document.getElementById('toggle-help');
        const supportTextToggle = document.getElementById('toggle-support-text');
        const labelPositionRadios = document.querySelectorAll('input[name="label-position"]');
        
        if (helpToggle) {
            helpToggle.addEventListener('change', function() {
                if (codeBlockSection.style.display !== 'none') {
                    generatePreview();
                }
            });
        }
        
        if (supportTextToggle) {
            supportTextToggle.addEventListener('change', function() {
                if (codeBlockSection.style.display !== 'none') {
                    generatePreview();
                }
            });
        }
        
        const supportTextIconToggle = document.getElementById('toggle-support-text-icon');
        if (supportTextIconToggle) {
            supportTextIconToggle.addEventListener('change', function() {
                if (codeBlockSection.style.display !== 'none') {
                    generatePreview();
                }
            });
        }
        
        labelPositionRadios.forEach(radio => {
            radio.addEventListener('change', function() {
                if (codeBlockSection.style.display !== 'none') {
                    generatePreview();
                }
            });
        });
        
        // Add listeners for all radio buttons to auto-update preview
        const allRadios = document.querySelectorAll('input[type="radio"]');
        allRadios.forEach(radio => {
            radio.addEventListener('change', function() {
                if (codeBlockSection.style.display !== 'none') {
                    generatePreview();
                }
            });
        });
        
        // Add listeners for all checkboxes to auto-update preview
        const allCheckboxes = document.querySelectorAll('input[type="checkbox"]');
        allCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('change', function() {
                if (codeBlockSection.style.display !== 'none') {
                    generatePreview();
                }
            });
        });
    }
    
    // Add loading animation for context cards
    const envCards = document.querySelectorAll('.context-card');
    envCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
});

// Guidance Rules Engine for Buttons
// Embedded guidance data to avoid CORS issues
const buttonsGuidanceData = {
    "componentRef": "buttons",
    "rules": [
        {
            "condition": {
                "content": "left-to-right"
            },
            "constraint": {
                "size": ["med 32px (default)", "lrg 44px (mobile)", "xlrg 48px"]
            },
            "context": "visual balance and language direction",
            "guidance": "Text + icon buttons (left-to-right, icon first) are available in medium, large (mobile), and extra-large sizes for optimal visual balance. LTR (left-to-right) refers to languages read from left to right (e.g., English, Spanish), where the icon appears first before the text."
        },
        {
            "condition": {
                "content": "right-to-left"
            },
            "constraint": {
                "size": ["med 32px (default)", "lrg 44px (mobile)", "xlrg 48px"]
            },
            "context": "visual balance and language direction",
            "guidance": "Text + icon buttons (right-to-left, icon last) are available in medium, large (mobile), and extra-large sizes for optimal visual balance. RTL (right-to-left) refers to languages read from right to left (e.g., Arabic, Hebrew), where the icon appears last after the text."
        },
        {
            "condition": {
                "content": "text-only"
            },
            "constraint": {
                "size": ["med 32px (default)", "lrg 44px (mobile)", "xlrg 48px"]
            },
            "context": "readability",
            "guidance": "Text-only buttons are available in medium, large (mobile), and extra-large sizes for optimal readability."
        },
        {
            "condition": {
                "content": "icon-only"
            },
            "constraint": {
                "label": "none"
            },
            "context": "content clarity",
            "guidance": "Icon-only buttons should not include text labels. The icon must be self-explanatory or have an accessible label."
        },
        {
            "condition": {
                "variant": "tertiary (plain)"
            },
            "constraint": {
                "style": ["brand"]
            },
            "context": "visual hierarchy",
            "guidance": "Tertiary (plain) variant only supports brand style. Plain buttons have no border or background."
        },
        {
            "condition": {
                "variant": "primary (filled)"
            },
            "constraint": {
                "style": ["brand", "destructive", "success"]
            },
            "context": "visual prominence",
            "guidance": "Primary (filled) variant supports brand, destructive, and success styles for primary actions across different contexts. Neutral and inverse styles are not available for primary buttons."
        },
        {
            "condition": {
                "size": "xxsm 16px"
            },
            "constraint": {
                "content": ["icon-only"]
            },
            "context": "readability",
            "guidance": "Extra-extra-small size (16px) is only suitable for icon-only buttons due to space constraints."
        },
        {
            "condition": {
                "size": "xsm 20px"
            },
            "constraint": {
                "content": ["icon-only"]
            },
            "context": "readability",
            "guidance": "Extra-small size (20px) only supports icon-only content due to space constraints."
        },
        {
            "condition": {
                "variant": "secondary (outlined)"
            },
            "constraint": {
                "style": ["brand", "neutral", "destructive", "inverse"]
            },
            "context": "visual distinction",
            "guidance": "Secondary (outlined) variant supports brand, neutral, destructive, and inverse styles to maintain clear visual distinction from primary actions. Success style is not available for secondary buttons."
        },
        {
            "condition": {
                "style": "inverse"
            },
            "constraint": {
                "variant": ["secondary (outlined)"]
            },
            "context": "variant restriction",
            "guidance": "Inverse style is only available for secondary (outlined) variant."
        }
    ]
};

function initializeGuidanceRules() {
    try {
        const guidance = buttonsGuidanceData;
        
        // Get all radio button groups
        const variantRadios = document.querySelectorAll('input[name="variant"]');
        const styleRadios = document.querySelectorAll('input[name="style"]');
        const sizeRadios = document.querySelectorAll('input[name="size"]');
        const contentRadios = document.querySelectorAll('input[name="content"]');
        
        // Function to get current selections
        function getCurrentSelections() {
            return {
                variant: document.querySelector('input[name="variant"]:checked')?.value || '',
                style: document.querySelector('input[name="style"]:checked')?.value || '',
                size: document.querySelector('input[name="size"]:checked')?.value || '',
                content: document.querySelector('input[name="content"]:checked')?.value || ''
            };
        }
        
        // Function to evaluate a condition
        function evaluateCondition(condition, selections) {
            for (const [key, value] of Object.entries(condition)) {
                if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
                    // Handle operators like $ne, $nin
                    if (value.$ne !== undefined) {
                        // $ne means "not equal" - condition is true if selection is NOT equal to value.$ne
                        if (selections[key] === value.$ne) {
                            return false; // Condition fails if selection equals the excluded value
                        }
                    } else if (value.$nin !== undefined) {
                        // $nin means "not in" - condition is true if selection is NOT in the array
                        if (value.$nin.includes(selections[key])) {
                            return false; // Condition fails if selection is in the excluded array
                        }
                    }
                } else {
                    // Direct value match - condition is true if selection matches value
                    if (selections[key] !== value) {
                        return false; // Condition fails if selection doesn't match
                    }
                }
            }
            return true; // All condition checks passed
        }
        
        // Function to check if an option should be disabled
        function shouldDisableOption(category, value, selections) {
            // Create test selections with this option selected
            const testSelections = { ...selections, [category]: value };
            
            // Check all rules
            for (const rule of guidance.rules) {
                // Check if the rule's condition matches the test selections
                if (evaluateCondition(rule.condition, testSelections)) {
                    // If condition matches, check if this option violates the constraint
                    const constraint = rule.constraint;
                    if (constraint[category]) {
                        if (Array.isArray(constraint[category])) {
                            // Constraint is an array - value must be in it
                            if (!constraint[category].includes(value)) {
                                return { disabled: true, reason: rule.guidance };
                            }
                        } else if (typeof constraint[category] === 'object') {
                            // Handle operators in constraints
                            if (constraint[category].$ne !== undefined) {
                                // Value must NOT equal constraint.$ne
                                if (value === constraint[category].$ne) {
                                    return { disabled: true, reason: rule.guidance };
                                }
                            } else if (constraint[category].$nin !== undefined) {
                                // Value must NOT be in constraint.$nin array
                                if (constraint[category].$nin.includes(value)) {
                                    return { disabled: true, reason: rule.guidance };
                                }
                            }
                        } else {
                            // Constraint is a single value - value must match it
                            if (value !== constraint[category]) {
                                return { disabled: true, reason: rule.guidance };
                            }
                        }
                    }
                }
            }
            return { disabled: false };
        }
        
        // Function to apply rules and update UI
        function applyGuidanceRules() {
            const selections = getCurrentSelections();
            
            // Check and update variant options
            variantRadios.forEach(radio => {
                const result = shouldDisableOption('variant', radio.value, selections);
                const label = radio.closest('label');
                radio.disabled = result.disabled;
                if (result.disabled) {
                    label.classList.add('option-disabled');
                    label.title = result.reason || 'This option is not available with current selections';
                } else {
                    label.classList.remove('option-disabled');
                    label.title = '';
                }
            });
            
            // Check and update style options
            styleRadios.forEach(radio => {
                const result = shouldDisableOption('style', radio.value, selections);
                const label = radio.closest('label');
                radio.disabled = result.disabled;
                if (result.disabled) {
                    label.classList.add('option-disabled');
                    label.title = result.reason || 'This option is not available with current selections';
                } else {
                    label.classList.remove('option-disabled');
                    label.title = '';
                }
            });
            
            // Check and update size options
            sizeRadios.forEach(radio => {
                const result = shouldDisableOption('size', radio.value, selections);
                const label = radio.closest('label');
                radio.disabled = result.disabled;
                if (result.disabled) {
                    label.classList.add('option-disabled');
                    label.title = result.reason || 'This option is not available with current selections';
                } else {
                    label.classList.remove('option-disabled');
                    label.title = '';
                }
            });
            
            // Check and update content options
            contentRadios.forEach(radio => {
                const result = shouldDisableOption('content', radio.value, selections);
                const label = radio.closest('label');
                radio.disabled = result.disabled;
                if (result.disabled) {
                    label.classList.add('option-disabled');
                    label.title = result.reason || 'This option is not available with current selections';
                } else {
                    label.classList.remove('option-disabled');
                    label.title = '';
                }
            });
            
            // If current selection becomes invalid, auto-select first valid option
            [variantRadios, styleRadios, sizeRadios, contentRadios].forEach(radios => {
                const checked = Array.from(radios).find(r => r.checked);
                if (checked && checked.disabled) {
                    const firstEnabled = Array.from(radios).find(r => !r.disabled);
                    if (firstEnabled) {
                        firstEnabled.checked = true;
                    }
                }
            });
        }
        
        // Add event listeners to all radio buttons
        [...variantRadios, ...styleRadios, ...sizeRadios, ...contentRadios].forEach(radio => {
            radio.addEventListener('change', applyGuidanceRules);
        });
        
        // Apply rules on initial load
        applyGuidanceRules();
        
    } catch (error) {
        console.error('Error initializing guidance rules:', error);
    }
}

// Add intersection observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observe sections for animation
document.addEventListener('DOMContentLoaded', function() {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        observer.observe(section);
    });
});

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    .section {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.6s ease;
    }
    
    .section.animate-in {
        opacity: 1;
        transform: translateY(0);
    }
    
    .variant-item.active {
        border-left-color: #38a169 !important;
        font-weight: 600;
    }
    
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
    
`;
document.head.appendChild(style);
