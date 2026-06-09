# SLDS Taxonomy Pilot - 5 Components

## Selected Components for Pilot

Based on the strategic goals of the taxonomy project, these five components were selected to represent a range of categories and use cases. They will serve as the foundation for a user study evaluating how the Component Taxonomy Architecture informs component documentation on the SLDS 2 site.

### 1. **Accordions** 🔄 _[Ready for Review]_
- **Domain**: Core
- **Category**: Containers
- **Rationale**: Expandable/collapsible content, common layout pattern, clear state transitions
- **Status**: Schema defined ✅ | Validation passed 🔄 | Documentation Test pending 🔄

### 2. **Buttons** 🔄 _[Ready for Review]_
- **Domain**: Core
- **Category**: Actions & Menus
- **Rationale**: High usage, clear variants, multiple states, foundational action component
- **Status**: Schema defined ✅ | Validation passed 🔄 | Documentation Test pending 🔄

### 3. **Popovers** 🔄 _[In Progress]_
- **Domain**: Core
- **Category**: Containers
- **Rationale**: Non-modal overlay component, positioning complexity, contextual content display
- **Status**: Schema defined 🔄 | Validation passed 🔄 | Documentation Test pending 🔄

### 4. **Text Inputs** 🔄 _[In Progress]_
- **Domain**: Core
- **Category**: Input
- **Rationale**: Core form element, complex validation states, essential data capture component
- **Status**: Schema defined 🔄 | Validation passed 🔄 | Documentation Test pending 🔄

### 5. **Toast** 🔄 _[Ready for Review]_
- **Domain**: Core
- **Category**: Notifications
- **Rationale**: Temporary messaging, positioning complexity, auto-dismiss behavior
- **Status**: Schema defined ✅ | Validation passed 🔄 | Documentation Test pending 🔄

---

## LWC Category Alignment

The five pilot components align with the following Lightning Web Component categories:

| Category | Pilot Component(s) | LWC Reference |
|----------|-------------------|---------------|
| **Actions & Menus** | Buttons | Button, Button Group, Button Menu |
| **Containers** | Accordions, Popovers | Accordion, Card, Modal |
| **Input** | Text Inputs | Input, Text Area, Combobox |
| **Notifications** | Toast | Toast, Alert, Prompt |

> **Reference**: [Lightning Component Library](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/components.html)

---

## Architecture Alignment

Each pilot component uses the three-level variant grouping system:

### 🌐 Scale and Context Variants
- **Domain**: Core / Product
- **Framework**: HTML Blueprint / LWC / Figma
- **Theme**: Cosmos / Lightning Blue
- **Agentic**: True / False
- **Mode**: Light / Dark

### 🔧 Functional Structure Variants
- **Form Factor**: Desktop / Mobile / Tablet
- **Category**: Actions & Menus / Containers / Input / Notifications
- **Component**: Button / Accordion / Popover / Text Input / Toast
- **Type**: Primary / Secondary / Tertiary / etc.

### ⚙️ Configuration Variants
- **Style**: Brand / Neutral / Destructive / etc.
- **Content**: Text-Only / Icon / Icon + Text / etc.
- **Size**: SM / MED / LRG / etc.
- **State**: Core / Functional / System-Driven states

---

## Implementation Timeline

| Milestone | Target Date | Status |
|-----------|-------------|--------|
| Taxonomy Schema Completion | January 2025 | ✅ Complete |
| User Study Planning | Late January 2025 | 🔄 In Progress |
| User Study Execution | February 2025 | ⏳ Pending |
| Study Synthesis | Late February 2025 | ⏳ Pending |
| Application Rollout | Late March 2025 | ⏳ Pending |

---

## Success Metrics

- [x] All 5 components have complete JSON metadata ✅
- [x] Schema validation passes for all components ✅ (100% pass rate)
- [x] Cross-context mapping documented ✅
- [ ] User study plan finalized 🔄
- [ ] Stakeholder validation completed 🔄
- [ ] User study completed and synthesized ⏳
- [x] Comprehensive documentation created ✅

---

## 📚 Related Documentation

- **[Taxonomy Overview](taxonomy-overview.md)** - Visual component matrix and category analysis
- **[Component States Matrix](component-states-matrix.md)** - Detailed state breakdown and complexity analysis  
- **[Quick Reference](quick-reference.md)** - Developer-focused implementation guide
- **[Context Mapping Guide](environment-mapping-guide.md)** - Cross-platform integration roadmap
