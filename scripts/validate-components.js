#!/usr/bin/env node

/**
 * SLDS Taxonomy Component Validator
 * Validates all component JSON files against the schema
 */

const fs = require('fs');
const path = require('path');
const Ajv = require('ajv/dist/2020').default;

// Configuration
const COMPONENTS_DIR = path.join(__dirname, '../components');
const SCHEMA_PATH = path.join(__dirname, '../schema/component-schema.json');

// Initialize AJV validator (draft 2020-12)
const ajv = new Ajv({ allErrors: true, strict: false });

/**
 * Load and parse JSON file
 */
function loadJSON(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(content);
  } catch (error) {
    console.error(`❌ Error loading ${filePath}:`, error.message);
    return null;
  }
}

/**
 * Get all component JSON files (excludes interactive_states.json and other non-taxonomy files)
 */
function getComponentFiles() {
  try {
    const files = fs.readdirSync(COMPONENTS_DIR);
    return files
      .filter(file => file.endsWith('.json') && file !== 'interactive_states.json')
      .map(file => path.join(COMPONENTS_DIR, file));
  } catch (error) {
    console.error(`❌ Error reading components directory:`, error.message);
    return [];
  }
}

/**
 * Validate component against schema (use pre-compiled validator to avoid re-adding schema with $id)
 */
function validateComponent(componentData, componentFile, validate) {
  const valid = validate(componentData);

  if (!valid) {
    console.error(`❌ Validation failed for ${path.basename(componentFile)}:`);
    validate.errors.forEach(error => {
      console.error(`   • ${error.instancePath || 'root'}: ${error.message}`);
      if (error.allowedValues) {
        console.error(`     Allowed values: ${error.allowedValues.join(', ')}`);
      }
    });
    return false;
  }

  return true;
}

/**
 * Check for required taxonomy axes (schema validation covers most; this is a sanity check)
 */
function checkRequiredProperties(componentData, componentFile) {
  const required = ['core', 'design', 'context'];
  const missing = required.filter(prop => !componentData.taxonomy || !componentData.taxonomy[prop]);
  if (missing.length > 0) {
    console.error(`❌ Missing required taxonomy axes in ${path.basename(componentFile)}:`);
    missing.forEach(prop => console.error(`   • taxonomy.${prop}`));
    return false;
  }
  return true;
}

/**
 * Main validation function
 */
function validateAllComponents() {
  console.log('🔍 SLDS Taxonomy Component Validation\n');
  
  const schema = loadJSON(SCHEMA_PATH);
  if (!schema) {
    console.error('❌ Could not load schema');
    process.exit(1);
  }
  const validate = ajv.compile(schema);

  const componentFiles = getComponentFiles();
  
  if (componentFiles.length === 0) {
    console.log('⚠️  No component files found to validate');
    return;
  }

  let validCount = 0;
  let totalCount = componentFiles.length;

  componentFiles.forEach(file => {
    const componentData = loadJSON(file);
    if (!componentData) return;

    console.log(`Validating ${path.basename(file)}...`);
    
    const schemaValid = validateComponent(componentData, file, validate);
    const propertiesValid = checkRequiredProperties(componentData, file);
    
    if (schemaValid && propertiesValid) {
      console.log(`✅ ${path.basename(file)} - Valid`);
      validCount++;
    } else {
      console.log(`❌ ${path.basename(file)} - Invalid\n`);
    }
  });

  console.log(`\n📊 Validation Summary:`);
  console.log(`   Valid: ${validCount}/${totalCount}`);
  console.log(`   Success Rate: ${Math.round((validCount/totalCount) * 100)}%`);
  
  if (validCount === totalCount) {
    console.log('🎉 All components pass validation!');
    process.exit(0);
  } else {
    console.log('❌ Some components failed validation');
    process.exit(1);
  }
}

// Run validation
validateAllComponents();
