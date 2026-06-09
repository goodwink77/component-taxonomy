# SLDS Taxonomy Quick Reference

## 🚀 Developer Quick Start

### Basic JSON Structure

The taxonomy is organized into three variant groupings:

```json
{
  "component": "ComponentName",
  "taxonomy": {
    "scaleAndContext": {
      "domain": "core|product",
      "framework": [{ "name": "Lightning Web Component", "access": "GA" }],
      "theme": ["cosmos", "lightning-blue"],
      "agentic": ["true", "false"],
      "mode": ["light", "dark"]
    },
    "functionalStructure": {
      "formFactor": ["desktop", "mobile", "tablet"],
      "category": "actions-menus|containers|input|notifications",
      "type": ["primary", "secondary", "tertiary"]
    },
    "configuration": {
      "style": ["brand", "neutral", "destructive"],
      "content": ["text-only", "icon", "icon-text"],
      "size": ["sm", "med", "lrg"],
      "state": {
        "core": ["enabled", "hover", "focus"],
        "functional": ["selected", "expandedCollapsed"],
        "systemDriven": ["loading", "visible"]
      }
    }
  }
}
```

---

## 📋 Taxonomy Levels

The component taxonomy is composed of independent, descriptive levels. Each level captures a specific dimension of component structure. Not all components require every level.

### 🌐 Scale and Context Variants

| Property | Options | Description |
|----------|---------|-------------|
| **Domain** | `core`, `product` | How widely a component is used |
| **Framework** | `HTML Blueprint`, `Lightning Web Component`, `Figma Library` | Development framework |
| **Theme** | `cosmos`, `lightning-blue` | Visual theme |
| **Agentic** | `true`, `false` | AI automation rules |
| **Mode** | `light`, `dark` | UI color mode |

### 🔧 Functional Structure Variants

| Property | Options | Description |
|----------|---------|-------------|
| **Form Factor** | `desktop`, `mobile`, `tablet`, `watch` | Device context |
| **Category** | LWC categories (see below) | Major UI function |
| **Component** | Component name | Named entity with reusable role |
| **Type** | `primary`, `secondary`, `tertiary`, etc. | Context-driven categorization |

### ⚙️ Configuration Variants

| Property | Options | Description |
|----------|---------|-------------|
| **Style** | `brand`, `neutral`, `quiet`, `destructive` | Visual style |
| **Content** | `text-only`, `icon`, `icon-text` | Content arrangement |
| **Size** | `xsm`, `sm`, `med`, `lrg`, `xlrg`, `xxlrg` | Physical scale |
| **State** | Core, Functional, System states | Interactive states |

---

## 🎯 LWC Category Reference

Categories align with [Lightning Web Component functional categories](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/components.html):

| Category | Description | Pilot Component(s) | LWC Examples |
|----------|-------------|-------------------|--------------|
| **Actions & Menus** | Trigger actions when clicked | Buttons | Button, Button Group, Button Menu |
| **Containers** | Group related content | Accordions, Popovers | Accordion, Card, Modal, Tab Set |
| **Visual** | Display images, icons, visual elements | — | Avatar, Badge, Icon, Map |
| **Input** | Let users enter and validate data | Text Inputs | Input, Combobox, Checkbox Group |
| **Forms** | Help users create, edit, view records | — | Record Form, Input Field |
| **Navigation** | Help users move between pages | — | Breadcrumbs, Vertical Navigation |
| **Notifications** | Deliver information and insights | Toast | Toast, Alert, Prompt |
| **Output** | Display formatted data | — | Formatted Date Time, Formatted Number |
| **Progress** | Convey process progress | — | Progress Bar, Spinner, Progress Ring |
| **Tables & Trees** | Display large formatted datasets | — | Datatable, Tree, Tree Grid |

---

## 📏 Standard Size Scale

| Size | Code | Use Case | Typical Height |
|------|------|----------|----------------|
| **Extra Small** | `xsm` | Compact UIs, dense data | 20-24px |
| **Small** | `sm` | Secondary actions | 28-32px |
| **Medium** | `med` | Default size | 36-40px |
| **Large** | `lrg` | Primary actions | 44-48px |
| **Extra Large** | `xlrg` | Hero elements | 52-56px |
| **Double Extra Large** | `xxlrg` | Landing pages | 60-64px |

---

## 🎨 Common Style Patterns (Configuration)

| Style | Purpose | Visual Treatment |
|-------|---------|------------------|
| **brand** | Primary branding | Brand colors, prominent |
| **neutral** | Default appearance | Neutral colors, standard |
| **quiet** | Subtle interactions | Minimal visual impact |
| **destructive** | Dangerous actions | Red/warning colors |
| **success** | Positive feedback | Green/success colors |
| **filled** | Solid appearance | Background filled |
| **outline** | Bordered appearance | Border only |
| **subtle** | Minimal presence | Light background |

---

## 🔄 Interactive States Reference

> **Source**: `interactive_states.json` - Authoritative schema for all component states

### Core States (Foundational - Required for Interactive Components)
```json
"core": ["enabled", "hover", "focus", "focusVisible", "focusWithin", "pressed", "active", "disabled"]
```

### Functional States (Component-Specific Context)
```json
"functional": ["selected", "toggled", "expandedCollapsed", "readOnly", "viewOnly", "unsavedDirty", "paused"]
```

### System-Driven States (Application/System Triggered)
```json
"systemDriven": ["loading", "visible", "hidden", "autoDismiss", "triggered", "persistent", "completed", "inProgress", "info", "errorFailure", "success", "warning", "empty", "required"]
```

### State Selection Guidelines
- **Core**: Use states appropriate for component interactivity level
- **Functional**: Include states that match component purpose and user workflows
- **System-Driven**: Add states based on technical requirements and system feedback needs

---

## 🤖 AI Agent Properties

| Property | Purpose | Example |
|----------|---------|---------|
| `agentic: true` | AI can recommend/use | Interactive components |
| `agentic: false` | Human-only decisions | Complex layouts |

---

## 📱 Form Factor Guidelines

| Form Factor | Screen Size | Considerations |
|-------------|-------------|----------------|
| **desktop** | 1024px+ | Full feature set |
| **tablet** | 768-1024px | Touch-optimized |
| **mobile** | <768px | Simplified interactions |
| **watch** | <320px | Essential features only |

---

## ⚡ Validation Commands

```bash
# Python validation
python3 scripts/validate-components.py

# Node.js validation (if available)
npm run validate
```

---

## 🔍 File Locations

```
components/          # Pilot component JSON files
├── accordions.json
├── buttons.json
├── popovers.json
├── text-inputs.json
└── toast.json

schema/              # Validation schema
└── component-schema.json

mappings/            # Context mappings
└── environment-index.json

docs/                # Documentation
├── pilot-components.md
├── taxonomy-overview.md
├── component-states-matrix.md
├── environment-mapping-guide.md
└── quick-reference.md
```

---

## 💡 Pro Tips

- **Reference `interactive_states.json`** for authoritative state definitions
- **Start with the template** in `templates/component-template.json`
- **Run validation** after every change
- **Use consistent naming** across environments
- **Follow the 3-axis architecture**: Core (Structural Classification) → Design (Component Configuration) → Context (Where It Exists)
- **Test AI consumption** with simple queries
- **Validate against schema** before committing changes
- **Align with LWC categories** from the Lightning Component Library
