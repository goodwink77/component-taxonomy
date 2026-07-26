# Context Mapping Guide

## 🌐 Cross-Context Index

### Current Mapping Status - Pilot Components

| Component | Figma | Design System Docs | Storybook | GitHub | Framework Component | Status |
|-----------|-------|-----------|-----------|--------|-----------|--------|
| **Accordions** | 🔄 | 🔄 | 🔄 | 🔄 | 🔄 | Pending |
| **Buttons** | ✅ | ✅ | ✅ | ✅ | ✅ | Complete |
| **Popovers** | 🔄 | 🔄 | 🔄 | 🔄 | 🔄 | Pending |
| **Text Inputs** | ✅ | ✅ | ✅ | ✅ | ✅ | Complete |
| **Toast** | 🔄 | 🔄 | 🔄 | 🔄 | 🔄 | Pending |

---

## 🎯 Context Details

### 🎨 Figma Design Library
| Component | Figma Component Name | Variants | Properties |
|-----------|---------------------|----------|------------|
| Accordions | `Accordion Component` | Standard, Nested | Size, State, Expanded |
| Buttons | `Button Component` | Primary, Secondary, Tertiary | Size, State, Style |
| Popovers | `Popover Component` | Standard, Panel, Walkthrough | Size, Position, State |
| Text Inputs | `Input Field Component` | Text, Email, Password | Size, State, Label |
| Toast | `Toast Component` | Success, Error, Warning, Info | Size, Duration, Position |

**URL Pattern**: `https://figma.com/design/{component-name}-component`

### 📚 Design System Documentation
| Component | Docs Path | Documentation | Examples |
|-----------|-----------|---------------|----------|
| Accordions | `/components/accordion/` | Complete | 4+ variants |
| Buttons | `/components/buttons/` | Complete | 15+ variants |
| Popovers | `/components/popover/` | Complete | 6+ variants |
| Text Inputs | `/components/input/` | Complete | 8+ types |
| Toast | `/components/toast/` | Complete | 5+ variants |

**URL Pattern**: `https://your-design-system.example/components/{component-path}/`

### 🛠️ Storybook Development
| Component | Story Path | Controls | Actions |
|-----------|------------|----------|---------|
| Accordions | `?path=/story/accordion` | Size, Expanded | onToggle |
| Buttons | `?path=/story/button` | Size, Type, Style | onClick, onFocus |
| Popovers | `?path=/story/popover` | Position, Size, Trigger | onOpen, onClose |
| Text Inputs | `?path=/story/input` | Type, Size, State | onChange, onBlur |
| Toast | `?path=/story/toast` | Type, Duration, Position | onDismiss |

**URL Pattern**: `https://storybook.internal/?path=/story/{component-name}`

### 💾 GitHub Repository
| Component | Repository Path | Files | Tests |
|-----------|----------------|-------|-------|
| Accordions | `/ui/components/accordion` | accordion.html, _index.scss | accordion.spec.js |
| Buttons | `/ui/components/buttons` | button.html, _index.scss | button.spec.js |
| Popovers | `/ui/components/popover` | popover.html, _index.scss | popover.spec.js |
| Text Inputs | `/ui/components/forms` | input.html, _index.scss | input.spec.js |
| Toast | `/ui/components/toast` | toast.html, _index.scss | toast.spec.js |

**URL Pattern**: `https://github.com/your-org/design-system/tree/master/{component-path}`

### ⚡ Native Framework Components
| Component | Framework Component | Attributes | Events |
|-----------|-------------------|------------|--------|
| Accordions | `ds-accordion` | allow-multiple-sections-open, active-section-name | onsectiontoggle |
| Buttons | `ds-button` | variant, size, label | onclick |
| Popovers | `ds-popover` | content, icon-name | — |
| Text Inputs | `ds-input` | type, value, label | onchange, onblur |
| Toast | `ds-toast` (Platform Event) | title, message, variant | — |

**URL Pattern**: `https://your-design-system.example/components/{component-name}`

> **Reference**: Component Library documentation for your design system

---

## 🔄 Mapping Workflow

### 1. Discovery Phase
```
For each pilot component:
1. Search Figma library
2. Check design system documentation
3. Find Storybook story
4. Locate GitHub source
5. Identify the framework component
```

### 2. Validation Phase
```
Verify:
- Component exists in context
- Names/paths are correct
- Variants align with taxonomy
- Documentation is complete
```

### 3. Documentation Phase
```
Update:
- environment-index.json
- Component-specific mapping notes
- Cross-reference documentation
```

---

## 📊 Context Capabilities Matrix

| Context | Design | Development | Documentation | Testing | Production |
|-------------|--------|-------------|---------------|---------|------------|
| **Figma** | ✅ Primary | ❌ | ✅ Specs | ❌ | ❌ |
| **Design System Docs** | ✅ Examples | ✅ Guidelines | ✅ Primary | ❌ | ❌ |
| **Storybook** | ✅ Visual | ✅ Interactive | ✅ Props | ✅ Testing | ❌ |
| **GitHub** | ❌ | ✅ Source | ✅ Code docs | ✅ CI/CD | ✅ Deployment |
| **Framework Component** | ❌ | ✅ Framework | ✅ API docs | ✅ Runtime | ✅ Production |

---

## 🎯 Naming Conventions

### Consistent Naming Pattern
| Context | Pattern | Example |
|-------------|---------|---------|
| **Figma** | `{Component} Component` | `Button Component` |
| **Design System Docs** | `{component-name}` | `button` |
| **Storybook** | `{Component}` | `Button` |
| **GitHub** | `{component-name}s` | `buttons` |
| **Framework Component** | `ds-{component}` | `ds-button` |

### Variant Mapping
| Taxonomy | Figma | Design System Docs | Framework Component |
|----------|-------|------|-----------|
| `primary` | `Primary` | `brand` | `brand` |
| `secondary` | `Secondary` | `neutral` | `neutral` |
| `tertiary` | `Tertiary` | `outline` | `outline-brand` |

---

## 🔍 Discovery Tools

### Automated Scanning
```bash
# Search for component references
grep -r "button" figma-exports/
find . -name "*button*" -type f
```

### Manual Verification
- [ ] Figma library search
- [ ] Design system site navigation
- [ ] Storybook component list
- [ ] GitHub repository structure
- [ ] Framework component library

---

## 📈 Progress Tracking

### Completion Metrics
- **Mapped**: 2/5 pilot components (40%)
- **Verified**: 2/5 pilot components (40%)
- **Documented**: 2/5 pilot components (40%)

### Next Steps
1. Complete remaining 3 pilot component mappings (Accordions, Popovers, Toast)
2. Verify all URLs and paths
3. Test cross-context navigation
4. Validate mapping consistency with user study

---

## 🎯 Success Criteria

- [ ] All 5 pilot components mapped across 5 contexts
- [ ] URLs verified and accessible
- [ ] Naming consistency documented
- [ ] Variant mapping complete
- [ ] Ready for user study evaluation
