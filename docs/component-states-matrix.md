# Component States Matrix

> **Reference**: Based on `interactive_states.json` - the authoritative schema for all interactive states across design system components.

## 🎯 State Categories Overview

### State Persistence Types

Each state has a **persistence** property indicating its temporal behavior:

| Persistence | Icon | Description | Examples |
|-------------|------|-------------|----------|
| **persistent** | 🔒 | Maintains state until explicitly changed | enabled, disabled, selected, toggled |
| **ephemeral** | ⏱️ | Temporary state that changes with interaction | hover, focus, pressed, loading |

---

### **Core States** - Foundational Interactive Behaviors
> *Required for every interactive component. Establish baseline usability, accessibility, and consistency.*

| State | Persistence | Description | Pilot Components Using |
|-------|-------------|-------------|------------------------|
| **enabled** | 🔒 persistent | Default interactive state: ready for user input | All 5 components |
| **hover** | ⏱️ ephemeral | Mouse pointer resting over component | Accordions, Buttons, Popovers, Toast |
| **focus** | ⏱️ ephemeral | Receiving keyboard or screen reader input | Accordions, Buttons, Popovers, Text Inputs |
| **focusVisible** | ⏱️ ephemeral | Keyboard-specific focus (non-mouse input) | Buttons, Text Inputs |
| **focusWithin** | ⏱️ ephemeral | Parent element when child has focus | Accordions, Text Inputs |
| **pressed** | ⏱️ ephemeral | Actively being triggered via input | Buttons |
| **active** | 🔒 persistent | Currently engaged or selected state | Accordions, Buttons, Toast |
| **disabled** | 🔒 persistent | Not interactive, visually/programmatically inactive | Accordions, Buttons, Text Inputs |

### **Functional States** - Contextual & Component-Specific
> *Reflect component role or status during interaction. Tied to user intent beyond basic interactivity.*

| State | Persistence | Description | Pilot Components Using |
|-------|-------------|-------------|------------------------|
| **selected** | 🔒 persistent | Chosen or highlighted within a group | Buttons |
| **toggled** | 🔒 persistent | In an on/off or selected state | Buttons |
| **expandedCollapsed** | 🔒 persistent | Showing or hiding additional content | Accordions, Popovers |
| **readOnly** | 🔒 persistent | Displays data without edits, may switch to enabled | Text Inputs |
| **viewOnly** | 🔒 persistent | Non-editable, not interactive, display only | — |
| **unsavedDirty** | 🔒 persistent | User made changes not yet committed/saved | Text Inputs |
| **paused** | 🔒 persistent | Component has temporarily halted its process | — |

### **System-Driven States** - Application/System Triggered
> *Triggered by system without direct user interaction. Reflect system status or feedback.*

| State | Persistence | Description | Pilot Components Using |
|-------|-------------|-------------|------------------------|
| **loading** | ⏱️ ephemeral | Operation in progress (determinate/indeterminate) | Buttons, Text Inputs |
| **visible** | ⏱️ ephemeral | Currently displayed due to trigger/condition | Popovers, Toast |
| **hidden** | ⏱️ ephemeral | Exists in DOM but not visible/accessible | All 5 components |
| **autoDismiss** | ⏱️ ephemeral | Appears briefly, dismisses automatically | Toast |
| **triggered** | ⏱️ ephemeral | Initiates/reflects change in another component | Buttons, Popovers |
| **persistent** | 🔒 persistent | Remains visible until user dismisses | Toast, Popovers |
| **completed** | 🔒 persistent | Process has finished | — |
| **inProgress** | 🔒 persistent | Ongoing progress through a process | — |
| **info** | 🔒 persistent | Displays general/neutral information | Toast |
| **errorFailure** | 🔒 persistent | Process failed or cannot proceed | Text Inputs, Toast |
| **success** | 🔒 persistent | Action completed successfully | Text Inputs, Toast |
| **warning** | 🔒 persistent | Cautionary messages about possible issues | Toast |
| **empty** | 🔒 persistent | No data or content available | — |
| **required** | 🔒 persistent | Input needed before proceeding | Text Inputs |

---

## 📊 Pilot Component State Distribution

| Component | Core States | Functional States | System-Driven States | Total | Complexity |
|-----------|-------------|-------------------|---------------------|-------|------------|
| **Accordions** | 6 | 1 | 2 | **9** | ⭐⭐ |
| **Buttons** | 7 | 2 | 3 | **12** | ⭐⭐⭐ |
| **Popovers** | 4 | 1 | 3 | **8** | ⭐⭐ |
| **Text Inputs** | 6 | 2 | 5 | **13** | ⭐⭐⭐⭐ |
| **Toast** | 4 | 0 | 7 | **11** | ⭐⭐⭐ |

---

## 🎯 State Usage Analysis

### Most Common States (Used by 4+ pilot components)
| State | Usage Count | Components |
|-------|-------------|------------|
| **enabled** | 5/5 | All pilot components |
| **hidden** | 5/5 | All pilot components |
| **hover** | 4/5 | Accordions, Buttons, Popovers, Toast |
| **focus** | 4/5 | Accordions, Buttons, Popovers, Text Inputs |

### Specialized States (Used by 1-2 pilot components)
| State | Usage Count | Specialized For |
|-------|-------------|-----------------|
| **pressed** | 1/5 | Action triggers (Buttons) |
| **toggled** | 1/5 | Binary controls (Buttons) |
| **unsavedDirty** | 1/5 | Editable content (Text Inputs) |
| **autoDismiss** | 1/5 | Temporary notifications (Toast) |
| **expandedCollapsed** | 2/5 | Container components (Accordions, Popovers) |

---

## 🔧 Implementation Priority Framework

### **Priority 1: Core Foundation** (Required for all interactive components)
- `enabled`, `hover`, `focus`, `disabled`
- **Accessibility baseline**
- **Cross-platform consistency**

### **Priority 2: Enhanced Interaction** (Component-specific functionality)
- `selected`, `toggled`, `expandedCollapsed`
- **User experience enhancement**
- **Component behavior definition**

### **Priority 3: System Integration** (Advanced features)
- `loading`, `visible`, `hidden`, `triggered`
- **System feedback**
- **Process indication**

### **Priority 4: Content States** (Contextual information)
- `info`, `errorFailure`, `success`, `warning`
- **User guidance**
- **Status communication**

---

## 📋 State Validation Checklist

### ✅ **Alignment with Schema**
- [ ] All state names match `interactive_states.json`
- [ ] States categorized correctly (core/functional/systemDriven)
- [ ] No deprecated or custom state names
- [ ] Consistent camelCase naming

### ✅ **Component Appropriateness**
- [ ] Core states align with component interactivity
- [ ] Functional states match component purpose
- [ ] System states reflect technical requirements
- [ ] No unnecessary state complexity

### ✅ **Accessibility Compliance**
- [ ] Focus states properly implemented
- [ ] Disabled states meet WCAG guidelines
- [ ] Screen reader compatibility verified
- [ ] Keyboard navigation supported

---

## 🎨 State Design Guidelines

| State Category | Persistence | Visual Treatment | Accessibility | Implementation |
|---------------|-------------|------------------|---------------|----------------|
| **Core** | Mixed | Color, border, shadow changes | ARIA states, focus indicators | CSS pseudo-classes |
| **Functional** | Mostly 🔒 | Content, layout modifications | Role changes, announcements | JavaScript state management |
| **System-Driven** | Mixed | Overlays, animations, positioning | Live regions, status updates | Event-driven updates |

### Persistence Implementation Guidelines

| Persistence Type | Storage | Transitions | Use Cases |
|-----------------|---------|-------------|-----------|
| **🔒 Persistent** | Stored in component state or data layer | User-initiated changes only | Selection, toggle state, validation status |
| **⏱️ Ephemeral** | Managed by browser or temporary handlers | Automatic based on user interaction | Hover, focus, loading indicators |

---

## 🚀 Next Steps

1. **Validate all 5 pilot component states** against `interactive_states.json`
2. **Update design tokens** to support state variations
3. **Create state transition guidelines** for animations
4. **Include state documentation** in user study evaluation
