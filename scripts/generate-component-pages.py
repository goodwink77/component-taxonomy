#!/usr/bin/env python3

"""
Generate component detail pages from JSON metadata
"""

import json
import os
from pathlib import Path

# Paths
COMPONENTS_DIR = Path(__file__).parent.parent / "components"
WEB_COMPONENTS_DIR = Path(__file__).parent.parent / "web" / "pages" / "components"
TEMPLATE_PATH = WEB_COMPONENTS_DIR / "component-template.html"

# Component data for missing properties
COMPONENT_DESCRIPTIONS = {
    "Button": "Interactive element for user actions, form submissions, and triggering system behaviors across all form factors",
    "Input Field": "Text input component for data collection, form controls, and user information gathering with validation support",
    "Card": "Container component for organizing and presenting content with flexible layout and interactive capabilities",
    "Modal": "Overlay component for focused user interactions, information display, and workflow management",
    "Navigation": "Wayfinding and menu system for site navigation with hierarchical and contextual options",
    "Badge": "Small status indicator and labeling component for displaying counts, status, and categorical information",
    "Toggle": "Binary control component for selections, settings, and state management with multiple interaction patterns",
    "Loading": "Progress indication and loading state component with determinate and indeterminate feedback patterns",
    "Toast": "Temporary notification and alert messaging component for system feedback and user communication",
    "Data Table": "Structured data presentation and manipulation component with sorting, filtering, and interaction capabilities"
}

COMPLEXITY_MAPPING = {
    "Buttons": "Medium",
    "Text Inputs": "High", 
    "Avatars": "Low",
    "Progress Indicators": "Medium",
    "Checkboxes": "High",
    "Comboboxes": "High",
    "Menus": "Medium",
    "Pills": "Low",
    "Toast": "High",
    "Badges": "Low"
}

AI_CAPABILITIES = {
    "Button": {
        "🤖": ("Intelligent Recommendations", "AI can suggest button types based on context: primary for main actions, secondary for alternatives, tertiary for subtle interactions."),
        "🔄": ("Design-to-Code Translation", "Seamless translation between Figma \"Primary Button\" and Lightning \"lightning-button variant='brand'\" implementation."),
        "📊": ("Usage Analytics", "Track button usage patterns, identify optimal placements, and measure conversion rates across different styles."),
        "⚡": ("Automated Testing", "Validate button implementations against accessibility standards, focus states, and interactive behavior requirements.")
    },
    "Input Field": {
        "🤖": ("Smart Type Detection", "AI can recommend input types based on field labels and context: email for \"Email Address\", tel for \"Phone Number\"."),
        "🔄": ("Validation Automation", "Automatically apply appropriate validation rules and error states based on input type and business requirements."),
        "📊": ("Form Optimization", "Analyze completion rates, identify problem fields, and suggest improvements for better user experience."),
        "⚡": ("Accessibility Enhancement", "Ensure proper labeling, ARIA attributes, and keyboard navigation for inclusive form experiences.")
    },
    "Card": {
        "🤖": ("Content Organization", "AI can suggest optimal card layouts based on content type and user patterns."),
        "🔄": ("Responsive Adaptation", "Automatically adjust card layouts for different screen sizes and content volumes."),
        "📊": ("Engagement Analytics", "Track card interaction patterns and optimize content presentation for better engagement."),
        "⚡": ("Accessibility Validation", "Ensure proper heading hierarchy, focus management, and screen reader compatibility.")
    },
    "Modal": {
        "🤖": ("Context-Aware Sizing", "AI can recommend modal sizes and types based on content and user workflow context."),
        "🔄": ("Focus Management", "Automatically handle focus trapping, restoration, and accessibility requirements."),
        "📊": ("Conversion Tracking", "Monitor modal completion rates and optimize for better user engagement."),
        "⚡": ("Escape Handling", "Validate proper keyboard navigation, escape key handling, and backdrop interaction.")
    },
    "Navigation": {
        "🤖": ("Adaptive Menus", "AI can suggest navigation structures based on user behavior and content hierarchy."),
        "🔄": ("Responsive Navigation", "Automatically adapt navigation patterns for different devices and screen sizes."),
        "📊": ("Usage Analytics", "Track navigation patterns and identify optimization opportunities for user journeys."),
        "⚡": ("Accessibility Standards", "Ensure proper ARIA navigation landmarks, keyboard support, and screen reader compatibility.")
    },
    "Badge": {
        "🤖": ("Status Intelligence", "AI can recommend appropriate badge types and styles based on data context and urgency."),
        "🔄": ("Dynamic Updates", "Automatically update badge states and counts based on real-time data changes."),
        "📊": ("Visual Hierarchy", "Optimize badge placement and styling for better information scannability."),
        "⚡": ("Color Accessibility", "Validate color contrast and ensure badges meet accessibility standards.")
    },
    "Toggle": {
        "🤖": ("Smart Defaults", "AI can suggest appropriate toggle types and default states based on user preferences and context."),
        "🔄": ("State Synchronization", "Automatically sync toggle states across related components and data sources."),
        "📊": ("Usage Patterns", "Analyze toggle interaction patterns and optimize for better user understanding."),
        "⚡": ("Accessibility Testing", "Validate proper ARIA states, keyboard navigation, and screen reader announcements.")
    },
    "Loading": {
        "🤖": ("Progress Prediction", "AI can estimate loading times and suggest appropriate feedback patterns based on operation type."),
        "🔄": ("Adaptive Indicators", "Automatically choose between skeleton, spinner, or progress bar based on content type."),
        "📊": ("Performance Monitoring", "Track loading states and identify optimization opportunities for better user experience."),
        "⚡": ("Accessibility Support", "Ensure proper loading announcements and non-blocking interaction patterns.")
    },
    "Toast": {
        "🤖": ("Message Optimization", "AI can suggest appropriate toast types and timing based on message urgency and context."),
        "🔄": ("Smart Queuing", "Automatically manage toast stacking and timing to prevent message overlap."),
        "📊": ("Engagement Tracking", "Monitor toast interaction rates and optimize for better user attention."),
        "⚡": ("Accessibility Announcements", "Ensure proper screen reader announcements and keyboard dismissal support.")
    },
    "Data Table": {
        "🤖": ("Smart Sorting", "AI can suggest optimal default sorting and filtering based on data patterns and user behavior."),
        "🔄": ("Dynamic Columns", "Automatically adjust column visibility and sizing based on screen size and data importance."),
        "📊": ("Usage Analytics", "Track table interaction patterns and optimize for better data discovery."),
        "⚡": ("Accessibility Features", "Validate proper table structure, keyboard navigation, and screen reader table support.")
    }
}

def load_component_json(component_file):
    """Load component JSON data"""
    try:
        with open(component_file, 'r', encoding='utf-8') as f:
            return json.load(f)
    except Exception as e:
        print(f"Error loading {component_file}: {e}")
        return None

def load_interactive_states():
    """Load interactive states definitions"""
    states_path = Path(__file__).parent.parent / "interactive_states.json"
    try:
        with open(states_path, 'r', encoding='utf-8') as f:
            return json.load(f)
    except Exception as e:
        print(f"Error loading interactive_states.json: {e}")
        return None

def get_component_files():
    """Get all component JSON files"""
    return list(COMPONENTS_DIR.glob("*.json"))

def format_states_html(states_data, interactive_states_data=None):
    """Format states data as HTML with persistence attributes"""
    html_parts = {}
    
    # Map categories to interactive_states.json keys
    category_map = {
        'core': 'core',
        'functional': 'functional',
        'systemDriven': 'systemDriven'
    }
    
    for category, states in states_data.items():
        if states:  # Only include non-empty categories
            state_html_items = []
            for state in states:
                # Look up persistence from interactive_states.json
                persistence = ''
                if interactive_states_data:
                    is_category = category_map.get(category, category)
                    if is_category in interactive_states_data:
                        state_info = interactive_states_data[is_category].get(state, {})
                        if isinstance(state_info, dict) and 'persistence' in state_info:
                            persistence = f' data-persistence="{state_info["persistence"]}"'
                state_html_items.append(f'                            <span class="state-item"{persistence}>{state}</span>')
            html_parts[category] = '\n'.join(state_html_items)
        else:
            html_parts[category] = '                            <span class="state-item no-states">No states defined</span>'
    
    return html_parts

def format_variants_html(variants_list):
    """Format variants list as HTML"""
    if not variants_list:
        return '                            <div class="variant-item">No variants defined</div>'
    
    return '\n'.join([f'                            <div class="variant-item">{variant}</div>' for variant in variants_list])

def format_ai_capabilities_html(component_name):
    """Format AI capabilities as HTML"""
    capabilities = AI_CAPABILITIES.get(component_name, {})
    html = ""
    
    for icon, (title, description) in capabilities.items():
        html += f'''
                    <div class="ai-capability">
                        <div class="ai-icon">{icon}</div>
                        <h4>{title}</h4>
                        <p>{description}</p>
                    </div>'''
    
    return html

def generate_component_page(component_data, template_content, interactive_states_data):
    """Generate a component page from template and data"""
    component_name = component_data["component"]
    taxonomy = component_data["taxonomy"]
    
    # Get supportedStates
    states = taxonomy.get("supportedStates", {})
    states_html = format_states_html(states, interactive_states_data)
    
    # Calculate total states
    total_states = sum(len(state_list) for state_list in states.values())
    
    # Format variants
    types_html = format_variants_html(taxonomy.get("type", []))
    styles_html = format_variants_html(taxonomy.get("style", []))
    sizes_html = format_variants_html(taxonomy.get("size", []))
    content_html = format_variants_html(taxonomy.get("content", []))
    
    # Get component file name
    component_file = component_name.lower().replace(" ", "-") + ".json"
    
    # Format JSON for display
    json_content = json.dumps(component_data, indent=2)
    
    # AI capabilities
    ai_capabilities_html = format_ai_capabilities_html(component_name)
    
    # Environment mapping (using existing data structure)
    figma_url = "https://www.figma.com/community/file/1399892502513202095"
    slds_url = f"https://www.lightningdesignsystem.com/components/{component_name.lower().replace(' ', '')}/"
    storybook_url = f"https://storybook.internal/?path=/story/{component_name.lower().replace(' ', '-')}"
    github_url = f"https://github.com/salesforce/design-system/tree/master/ui/components/{component_name.lower().replace(' ', '')}"
    lightning_url = f"https://developer.salesforce.com/docs/component-library/bundle/lightning-{component_name.lower().replace(' ', '-')}"
    
    # Get about descriptions from interactive states
    core_about = interactive_states_data.get("core", {}).get("about", "Foundational interactive behaviors required for usability and accessibility")
    functional_about = interactive_states_data.get("functional", {}).get("about", "Component-specific states reflecting role and user intent")
    system_about = interactive_states_data.get("systemDriven", {}).get("about", "Application-triggered states for system feedback and automation")
    
    # Replace template placeholders
    replacements = {
        "{{COMPONENT_NAME}}": component_name,
        "{{DOMAIN}}": taxonomy.get("domain", "").title(),
        "{{COMPLEXITY}}": COMPLEXITY_MAPPING.get(component_name, "Medium"),
        "{{STATES_COUNT}}": str(total_states),
        "{{DESCRIPTION}}": COMPONENT_DESCRIPTIONS.get(component_name, ""),
        "{{SCOPE}}": taxonomy.get("scope", "").title(),
        "{{THEME}}": taxonomy.get("theme", "").title(), 
        "{{AGENTIC}}": taxonomy.get("agentic", "false").title(),
        "{{MODE}}": ", ".join(taxonomy.get("mode", [])),
        "{{FORM_FACTORS}}": ", ".join(taxonomy.get("formFactor", [])),
        "{{TYPES_COUNT}}": str(len(taxonomy.get("type", []))),
        "{{STYLES_COUNT}}": str(len(taxonomy.get("style", []))),
        "{{CONTENT_COUNT}}": str(len(taxonomy.get("content", []))),
        "{{SIZES_COUNT}}": str(len(taxonomy.get("size", []))),
        "{{CORE_ABOUT}}": core_about,
        "{{FUNCTIONAL_ABOUT}}": functional_about,
        "{{SYSTEM_ABOUT}}": system_about,
        "{{CORE_STATES}}": states_html.get("core", ""),
        "{{FUNCTIONAL_STATES}}": states_html.get("functional", ""),
        "{{SYSTEM_STATES}}": states_html.get("systemDriven", ""),
        "{{TYPES_LIST}}": types_html,
        "{{STYLES_LIST}}": styles_html,
        "{{SIZES_LIST}}": sizes_html,
        "{{CONTENT_LIST}}": content_html,
        "{{FIGMA_NAME}}": f"{component_name} Component",
        "{{FIGMA_URL}}": figma_url,
        "{{SLDS_NAME}}": component_name.lower().replace(" ", ""),
        "{{SLDS_URL}}": slds_url,
        "{{STORYBOOK_NAME}}": component_name,
        "{{STORYBOOK_URL}}": storybook_url,
        "{{GITHUB_NAME}}": f"ui/components/{component_name.lower().replace(' ', '')}",
        "{{GITHUB_URL}}": github_url,
        "{{LIGHTNING_NAME}}": f"lightning-{component_name.lower().replace(' ', '-')}",
        "{{LIGHTNING_URL}}": lightning_url,
        "{{JSON_SCHEMA}}": json_content,
        "{{COMPONENT_FILE}}": component_file,
        "{{AI_CAPABILITIES}}": ai_capabilities_html
    }
    
    # Apply replacements
    content = template_content
    for placeholder, value in replacements.items():
        content = content.replace(placeholder, value)
    
    return content

def main():
    """Generate all component pages"""
    print("🚀 Generating component detail pages...")
    
    # Load interactive states definitions
    interactive_states_data = load_interactive_states()
    if not interactive_states_data:
        print("❌ Failed to load interactive_states.json")
        return
    
    # Read template
    if not TEMPLATE_PATH.exists():
        print(f"❌ Template not found: {TEMPLATE_PATH}")
        return
    
    with open(TEMPLATE_PATH, 'r', encoding='utf-8') as f:
        template_content = f.read()
    
    # Ensure output directory exists
    WEB_COMPONENTS_DIR.mkdir(exist_ok=True)
    
    # Get component files
    component_files = get_component_files()
    
    if not component_files:
        print("⚠️  No component files found")
        return
    
    success_count = 0
    total_count = len(component_files)
    
    for component_file in component_files:
        component_data = load_component_json(component_file)
        if not component_data:
            continue
        
        component_name = component_data["component"]
        output_filename = component_name.lower().replace(" ", "-") + ".html"
        output_path = WEB_COMPONENTS_DIR / output_filename
        
        try:
            page_content = generate_component_page(component_data, template_content, interactive_states_data)
            
            with open(output_path, 'w', encoding='utf-8') as f:
                f.write(page_content)
            
            print(f"✅ Generated {component_name} → {output_filename}")
            success_count += 1
            
        except Exception as e:
            print(f"❌ Failed to generate {component_name}: {e}")
    
    print(f"\\n📊 Generation Summary:")
    print(f"   Generated: {success_count}/{total_count}")
    print(f"   Success Rate: {round((success_count/total_count) * 100)}%")
    
    if success_count == total_count:
        print("🎉 All component pages generated successfully!")
    
if __name__ == "__main__":
    main()
