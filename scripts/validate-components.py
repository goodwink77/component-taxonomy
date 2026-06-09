#!/usr/bin/env python3

"""
SLDS Taxonomy Component Validator
Validates all component JSON files against the schema requirements
"""

import json
import os
import sys
from pathlib import Path

# Configuration
COMPONENTS_DIR = Path(__file__).parent.parent / "components"
SCHEMA_PATH = Path(__file__).parent.parent / "schema" / "component-schema.json"

def load_json(file_path):
    """Load and parse JSON file"""
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            return json.load(f)
    except Exception as e:
        print(f"❌ Error loading {file_path}: {e}")
        return None

def get_component_files():
    """Get all component JSON files"""
    try:
        return list(COMPONENTS_DIR.glob("*.json"))
    except Exception as e:
        print(f"❌ Error reading components directory: {e}")
        return []

def validate_required_properties(component_data, component_file):
    """Check for required taxonomy properties"""
    if "component" not in component_data:
        print(f"❌ Missing 'component' property in {component_file.name}")
        return False
    
    if "taxonomy" not in component_data:
        print(f"❌ Missing 'taxonomy' property in {component_file.name}")
        return False
    
    taxonomy = component_data["taxonomy"]
    required = ["scope", "agentic", "theme", "domain"]
    missing = [prop for prop in required if prop not in taxonomy]
    
    if missing:
        print(f"❌ Missing required properties in {component_file.name}:")
        for prop in missing:
            print(f"   • taxonomy.{prop}")
        return False
    
    return True

def validate_enum_values(component_data, component_file):
    """Validate enum values against allowed options"""
    taxonomy = component_data.get("taxonomy", {})
    errors = []
    
    # Define allowed values
    allowed_values = {
        "scope": ["core", "product"],
        "theme": ["cosmos", "lightning"],
        "agentic": [True, False],
        "domain": [
            "actions", 
            "inputs-selections", 
            "feedback-status", 
            "overlays-dialogs", 
            "containers-layouts", 
            "utilities", 
            "tables-display-data", 
            "navigation", 
            "list", 
            "images-icons", 
            "onboarding"
        ]
    }
    
    for field, allowed in allowed_values.items():
        if field in taxonomy:
            value = taxonomy[field]
            if isinstance(value, list):
                invalid = [v for v in value if v not in allowed]
                if invalid:
                    errors.append(f"   • taxonomy.{field}: invalid values {invalid}")
            elif field == "agentic":
                # Boolean validation
                if not isinstance(value, bool):
                    errors.append(f"   • taxonomy.{field}: '{value}' must be a boolean (true or false)")
            elif value not in allowed:
                errors.append(f"   • taxonomy.{field}: '{value}' not in {allowed}")
    
    if errors:
        print(f"❌ Invalid enum values in {component_file.name}:")
        for error in errors:
            print(error)
        return False
    
    return True

def validate_structure(component_data, component_file):
    """Validate overall JSON structure"""
    taxonomy = component_data.get("taxonomy", {})
    
    # Check that arrays are actually arrays
    array_fields = ["mode", "formFactor", "type", "style", "content", "size"]
    for field in array_fields:
        if field in taxonomy and not isinstance(taxonomy[field], list):
            print(f"❌ {component_file.name}: taxonomy.{field} should be an array")
            return False
    
    # Check supportedStates structure
    if "supportedStates" in taxonomy:
        states = taxonomy["supportedStates"]
        if not isinstance(states, dict):
            print(f"❌ {component_file.name}: taxonomy.supportedStates should be an object")
            return False
        
        for state_type in ["core", "functional", "systemDriven"]:
            if state_type in states and not isinstance(states[state_type], list):
                print(f"❌ {component_file.name}: taxonomy.supportedStates.{state_type} should be an array")
                return False
    
    return True

def validate_component(component_data, component_file):
    """Validate a single component against all rules"""
    if not component_data:
        return False
    
    checks = [
        validate_required_properties(component_data, component_file),
        validate_enum_values(component_data, component_file),
        validate_structure(component_data, component_file)
    ]
    
    return all(checks)

def main():
    """Main validation function"""
    print("🔍 SLDS Taxonomy Component Validation\n")
    
    component_files = get_component_files()
    
    if not component_files:
        print("⚠️  No component files found to validate")
        return
    
    valid_count = 0
    total_count = len(component_files)
    
    for file_path in sorted(component_files):
        component_data = load_json(file_path)
        if not component_data:
            continue
        
        print(f"Validating {file_path.name}...")
        
        if validate_component(component_data, file_path):
            print(f"✅ {file_path.name} - Valid")
            valid_count += 1
        else:
            print(f"❌ {file_path.name} - Invalid\n")
    
    print(f"\n📊 Validation Summary:")
    print(f"   Valid: {valid_count}/{total_count}")
    print(f"   Success Rate: {round((valid_count/total_count) * 100)}%")
    
    if valid_count == total_count:
        print("🎉 All components pass validation!")
        sys.exit(0)
    else:
        print("❌ Some components failed validation")
        sys.exit(1)

if __name__ == "__main__":
    main()
