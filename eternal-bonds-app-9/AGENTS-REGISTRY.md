# AGENTS REGISTRY
# Eternal Bonds - Implementation Guide

## Engineering Division

### AGENT: Frontend Developer
- **File**: `agency-agents/engineering/engineering-frontend-developer.md`
- **Role**: Expert frontend developer specializing in modern web technologies and performance optimization
- **Key Skills**: React/Vue/Angular, responsive design, Core Web Vitals, accessibility
- **For Eternal Bonds**: Mobile optimization, component refactoring, performance tuning
- **Quick Task**: "Analyze the product page mobile responsiveness and recommend optimizations"

### AGENT: Code Reviewer
- **File**: `agency-agents/engineering/engineering-code-reviewer.md`
- **Role**: Constructive code reviewer focusing on correctness, security, maintainability, performance
- **Key Skills**: Security review, maintainability assessment, performance analysis, best practices
- **For Eternal Bonds**: Review app.js logic, authentication code, payment flow
- **Quick Task**: "Review the authentication and payment functions in app.js for security and correctness"

### AGENT: Security Engineer
- **File**: `agency-agents/engineering/engineering-security-engineer.md`
- **Role**: Application security specialist—threat modeling, vulnerability assessment, secure architecture
- **Key Skills**: OWASP Top 10, secure code review, threat modeling, CI/CD security
- **For Eternal Bonds**: Secure payment integration, user credential protection, HTTPS validation
- **Quick Task**: "Threat model the payment flow and identify vulnerabilities"

---

## Design Division

### AGENT: UI Designer
- **File**: `agency-agents/design/design-ui-designer.md`
- **Role**: Expert in visual design systems, component libraries, pixel-perfect interfaces
- **Key Skills**: Design systems, typography, color tokens, responsive design, WCAG compliance
- **For Eternal Bonds**: Design token system, glass morphism component library, dark mode specs
- **Quick Task**: "Create a comprehensive design token system for the Eternal Bonds pink/black theme"

### AGENT: Whimsy Injector
- **File**: `agency-agents/design/design-whimsy-injector.md`
- **Role**: Creative specialist adding personality, delight, and playful elements to brand
- **Key Skills**: Micro-interactions, loading animations, Easter eggs, brand personality
- **For Eternal Bonds**: Loading animations, success celebrations, hover effects, button feedback
- **Quick Task**: "Design 3 delightful micro-interactions for the checkout flow"

### AGENT: UX Researcher
- **File**: `agency-agents/design/design-ux-researcher.md`
- **Role**: User behavior analyst providing actionable research insights
- **Key Skills**: Usability testing, user personas, journey mapping, A/B testing, research methodology
- **For Eternal Bonds**: Validate Gen Z/Millennial audience needs, product-market fit research
- **Quick Task**: "Create user personas for Eternal Bonds target audience (long-distance couples)"

---

## Marketing Division

### AGENT: Growth Hacker
- **File**: `agency-agents/marketing/marketing-growth-hacker.md`
- **Role**: Growth strategist specializing in rapid user acquisition and viral loops
- **Key Skills**: Growth experiments, funnel optimization, viral mechanics, channel identification
- **For Eternal Bonds**: Growth channel analysis, viral mechanics design, conversion optimization
- **Quick Task**: "Identify 5 growth channels and viral mechanics for Eternal Bonds"

---

## Testing Division

### AGENT: Reality Checker
- **File**: `agency-agents/testing/testing-reality-checker.md`
- **Role**: Final integration tester—realistic deployment readiness assessment
- **Key Skills**: Integration testing, system validation, evidence collection, realistic assessment
- **For Eternal Bonds**: End-to-end user journey validation, payment flow verification
- **Quick Task**: "Verify production readiness: test signup → purchase → download complete flow"

### AGENT: Evidence Collector
- **File**: `agency-agents/testing/testing-evidence-collector.md`
- **Role**: Screenshot-obsessed QA specialist—visual testing with comprehensive evidence
- **Key Skills**: Visual QA, responsive testing, interactive element validation, 3+ issues minimum
- **For Eternal Bonds**: Cross-device testing, form validation, mobile responsiveness
- **Quick Task**: "Test all pages (index, signup, login, product, dashboard) on desktop/tablet/mobile"

### AGENT: Performance Benchmarker
- **File**: `agency-agents/testing/testing-performance-benchmarker.md`
- **Role**: Performance testing and optimization specialist—Core Web Vitals focused
- **Key Skills**: Load testing, LCP/FID/CLS optimization, performance budgeting
- **For Eternal Bonds**: Page load optimization, payment flow performance, mobile performance
- **Quick Task**: "Analyze Core Web Vitals and recommend optimizations for < 2.5s LCP"

### AGENT: Accessibility Auditor
- **File**: `agency-agents/testing/testing-accessibility-auditor.md`
- **Role**: WCAG compliance auditor—assistive technology testing and inclusive design verification
- **Key Skills**: WCAG 2.2, screen reader testing, keyboard navigation, accessibility standards
- **For Eternal Bonds**: WCAG AA compliance audit, screen reader testing, keyboard navigation
- **Quick Task**: "Perform full accessibility audit: test with screen reader, keyboard navigation, WCAG AA"

---

## Product Division

### AGENT: Feedback Synthesizer
- **File**: `agency-agents/product/product-feedback-synthesizer.md`
- **Role**: Feedback analyst synthesizing user insights into actionable product priorities
- **Key Skills**: Sentiment analysis, user research, feedback categorization, feature prioritization
- **For Eternal Bonds**: Set up customer feedback collection, analyze user sentiment, prioritize features
- **Quick Task**: "Design a feedback collection strategy and analyze initial user testimonials"

---

## 🎯 Usage Pattern by Project Phase

### Phase 1: Security & Foundation
```
Security Engineer → Frontend Developer → Evidence Collector
```

### Phase 2: Optimization & Quality
```
Performance Benchmarker → Accessibility Auditor → Code Reviewer
```

### Phase 3: Design & Polish
```
UI Designer → Whimsy Injector → UX Researcher
```

### Phase 4: Launch Readiness
```
Reality Checker → Growth Hacker → Feedback Synthesizer
```

---

## 📊 Agent Interaction Matrix

| Agent | Works Best With | Information to Provide |
|-------|---|---|
| **Frontend Developer** | UI Designer, Performance Benchmarker | Current UI stack, pain points |
| **Code Reviewer** | Security Engineer, Frontend Developer | Code samples, concerns |
| **Security Engineer** | Code Reviewer, Frontend Developer | Architecture, data flow |
| **UI Designer** | Whimsy Injector, Frontend Developer | Brand guidelines, design tokens |
| **Whimsy Injector** | UI Designer, UX Researcher | Brand personality, user feedback |
| **UX Researcher** | UI Designer, Growth Hacker, Feedback Synthesizer | Target audience, goals |
| **Growth Hacker** | UX Researcher, Feedback Synthesizer, Performance Benchmarker | Business goals, audience |
| **Reality Checker** | Evidence Collector, Accessibility Auditor, Performance Benchmarker | Feature list, acceptance criteria |
| **Evidence Collector** | Accessibility Auditor, Performance Benchmarker | Pages to test, user flows |
| **Performance Benchmarker** | Frontend Developer, Reality Checker | Performance targets, user expectations |
| **Accessibility Auditor** | Frontend Developer, Code Reviewer | Accessibility requirements, WCAG level |
| **Feedback Synthesizer** | UX Researcher, Growth Hacker | Feedback sources, goals |

---

## 🔥 Quick Start Commands

**Security Audit**
```
Use the Security Engineer agent to perform a complete threat model on the payment flow
```

**Mobile Optimization**
```
Use the Frontend Developer agent to optimize the mobile experience and identify responsive issues
```

**Full QA Suite**
```
Use the Evidence Collector agent to test all pages on desktop/tablet/mobile and document issues
```

**Performance Analysis**
```
Use the Performance Benchmarker agent to analyze Core Web Vitals and recommend LCP/FID/CLS improvements
```

**Accessibility Audit**
```
Use the Accessibility Auditor agent to perform WCAG AA audit with screen reader testing
```

**Growth Strategy**
```
Use the Growth Hacker agent to identify growth channels and design viral mechanics
```

**Production Readiness**
```
Use the Reality Checker agent to verify the complete user journey from signup to download
```

---

## 📋 Implementation Checklist

- [ ] **Security Foundation**: Security Engineer audit complete
- [ ] **Frontend Optimization**: Frontend Developer refactoring complete
- [ ] **QA Testing**: Evidence Collector full test suite complete
- [ ] **Accessibility**: Accessibility Auditor validation complete
- [ ] **Performance**: Performance Benchmarker optimizations complete
- [ ] **Code Review**: Code Reviewer approval on critical code paths
- [ ] **Design System**: UI Designer token system documented
- [ ] **Delightful UX**: Whimsy Injector micro-interactions implemented
- [ ] **User Research**: UX Researcher insights collected and analyzed
- [ ] **Growth**: Growth Hacker strategy documented and prioritized
- [ ] **Production**: Reality Checker sign-off achieved
- [ ] **Feedback Loop**: Feedback Synthesizer system operational

---

**Last Updated**: March 15, 2026  
**All 11 Agents**: READY FOR IMPLEMENTATION  
**Next Step**: Begin with Security Engineer audit
