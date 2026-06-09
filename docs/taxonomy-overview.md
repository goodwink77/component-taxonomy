# SLDS Taxonomy Documentation

## 📊 Pilot Component Overview Matrix

| Component | Category | Scope | Types | Sizes | Agentic | Form Factors |
|-----------|----------|-------|-------|-------|---------|--------------|
| **Accordions** | Containers | Core | Standard, Nested | SM, MED, LRG | ✅ | Desktop, Mobile, Tablet |
| **Buttons** | Actions & Menus | Core | Primary, Secondary, Tertiary | XS→XXL (6) | ✅ | Desktop, Mobile, Watch |
| **Popovers** | Containers | Core | Standard, Panel, Walkthrough | SM, MED, LRG | ✅ | Desktop, Mobile, Tablet |
| **Text Inputs** | Input | Core | Text, Email, Password, Number, Search, Tel, URL | SM, MED, LRG | ✅ | Desktop, Mobile, Tablet |
| **Toast** | Notifications | Core | Success, Error, Warning, Info | SM→Fluid (4) | ✅ | Desktop, Mobile, Tablet |

---

## 🎯 LWC Category Distribution

Our pilot components align with the Lightning Web Component functional categories:

| Category | Pilot Components | Count | LWC Examples |
|----------|-----------------|-------|--------------|
| **Actions & Menus** | Buttons | 1 | Button, Button Group, Button Menu |
| **Containers** | Accordions, Popovers | 2 | Accordion, Card, Modal |
| **Input** | Text Inputs | 1 | Input, Text Area, Combobox |
| **Notifications** | Toast | 1 | Toast, Alert, Prompt |

> **Reference**: [Lightning Component Library - Components](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/components.html)

---

## 🏗️ Architecture

The component taxonomy is composed of independent, descriptive levels. Each level captures a specific dimension of component structure. Not all components require every level.

### 🌐 Scale and Context Variants

| Property | Example Values | Description |
|----------|----------------|-------------|
| **Domain** | Core / Product | How widely a component is used across the system |
| **Framework** | HTML Blueprint / LWC / Figma | Development framework and component model |
| **Theme** | Cosmos / Lightning Blue | Visual theme across all UI touchpoints |
| **Agentic** | True / False | Guidelines for AI styling and automation |
| **Mode** | Light / Dark | Visual variant reflecting global UI mode |

### 🔧 Functional Structure Variants

| Property | Example Values | Description |
|----------|----------------|-------------|
| **Form Factor** | Desktop / Mobile / Tablet | Device context for user interaction |
| **Category** | Actions & Menus / Containers / Input | Broadest category aligned with UI functions |
| **Component** | Button / Accordion / Toast | Named entity with specific, reusable role |
| **Type** | Primary / Secondary / Tertiary | Context-driven categorization for usage |

### ⚙️ Configuration Variants

| Property | Example Values | Description |
|----------|----------------|-------------|
| **Style** | Brand / Neutral / Destructive | Visual variant controlled by style properties |
| **Content** | Text-Only / Icon / Icon + Text | Content arrangement and layout options |
| **Size** | SM / MED / LRG | Physical scale affecting layout and prominence |
| **State** | Hover / Focus / Disabled | Interactive states for feedback and accessibility |

---

## 🏗️ Scope Classification

| Scope | Definition | Component Count | Examples from Pilot |
|-------|------------|-----------------|---------------------|
| **Core** | Foundational building blocks used across all experiences and products | 5/5 | All pilot components |
| **Product** | Specialized components for specific use cases, products, or workflows | 0/5 | None in current pilot |

### Core vs Product Scope Guidelines

**Core Components** are:
- ✅ Foundational and reusable across multiple products
- ✅ Highly standardized with consistent behavior
- ✅ Essential for design system consistency
- ✅ Used by multiple teams and applications

**Product Components** are:
- 🎯 Specialized for specific product needs
- 🎯 May have unique behaviors or styling
- 🎯 Built for particular workflows or use cases
- 🎯 Can extend or compose Core components

---

## 🎨 Configuration Variants Overview

| Component | Style Options | Example Use Cases |
|-----------|---------------|-------------------|
| **Accordions** | Standard, Bare, Nested | FAQ sections, Settings panels |
| **Buttons** | Brand, Neutral, Quiet, Destructive, Success | CTA, Cancel, Delete, Save |
| **Popovers** | Standard, Panel, Walkthrough, Error | Help text, Tooltips, Tours |
| **Text Inputs** | Standard, Bare, Inline | Forms, Search, Quick edit |
| **Toast** | Filled, Outline, Subtle, Prominent | Success messages, Errors, Warnings |

---

## 📱 Form Factor Support

| Form Factor | Supported Components | Count |
|-------------|---------------------|-------|
| **Desktop** | All Components | 5/5 |
| **Mobile** | All Components | 5/5 |
| **Tablet** | All Components | 5/5 |
| **Watch** | Buttons | 1/5 |

---

## 🤖 AI Agent Readiness

| Feature | Status | Components |
|---------|--------|------------|
| **Agentic Support** | ✅ 100% | All 5 pilot components |
| **Structured Metadata** | ✅ Complete | JSON schema validated |
| **Cross-Context Mapping** | 🔄 In Progress | Buttons, Text Inputs mapped |
| **Validation Pipeline** | ✅ Active | Python + Node.js scripts |

---

## 🏗️ Architecture Summary

```
SLDS Taxonomy/
├── 📁 components/           # 5 JSON metadata files (pilot)
├── 📁 schema/              # Validation schema
├── 📁 mappings/            # Cross-context index
├── 📁 scripts/             # Validation tools
├── 📁 templates/           # Component templates
├── 📁 docs/               # Documentation
└── interactive_states.json # ✨ Authoritative state schema
```

### ✨ **Interactive States Schema**
- **Core States**: 8 foundational behaviors (enabled, hover, focus, etc.)
- **Functional States**: 7 contextual states (selected, toggled, etc.) 
- **System-Driven States**: 14 automated states (loading, visible, etc.)
- **Total Coverage**: 29 standardized interactive states

---

## 🎯 Key Metrics

- **Pilot Components**: 5 core components ✓
- **LWC Categories**: 4 represented (Actions & Menus, Containers, Input, Notifications) ✓
- **Interactive States**: 29 standardized states ✓
- **Schema Validation**: 100% pass rate ✓
- **Form Factors**: 4 supported devices ✓
- **AI Ready**: 100% agentic support ✓
- **User Study**: Planned for testing documentation architecture ✓
