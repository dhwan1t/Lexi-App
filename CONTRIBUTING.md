# Contributing to Dyslexia Learning Companion

Thank you for your interest in contributing to the Dyslexia Learning Companion! This project aims to make digital reading more accessible for everyone, especially those with dyslexia and reading difficulties.

## 🎯 Project Goals

- Create inclusive, accessible reading experiences
- Follow evidence-based dyslexia research and guidelines
- Maintain high code quality and performance standards
- Ensure cross-platform compatibility
- Provide comprehensive documentation

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm
- Git
- Basic knowledge of React, TypeScript, and web accessibility

### Setup Development Environment

1. **Fork and clone the repository**
   ```bash
   git clone https://github.com/your-username/dyslexia-learning-companion.git
   cd dyslexia-learning-companion
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Run tests and linting**
   ```bash
   npm run lint
   npm run type-check
   ```

## 📋 How to Contribute

### Reporting Issues

Before creating an issue, please:
- Check existing issues to avoid duplicates
- Use the issue templates provided
- Include detailed steps to reproduce bugs
- Provide browser/OS information for compatibility issues

### Suggesting Features

Feature requests should:
- Align with accessibility and dyslexia-friendly goals
- Include clear use cases and benefits
- Consider implementation complexity
- Reference relevant research or guidelines when possible

### Code Contributions

1. **Choose an Issue**
   - Look for issues labeled `good first issue` for beginners
   - Comment on the issue to indicate you're working on it
   - Ask questions if requirements are unclear

2. **Create a Branch**
   ```bash
   git checkout -b feature/your-feature-name
   # or
   git checkout -b fix/issue-number
   ```

3. **Make Changes**
   - Follow the coding standards below
   - Write clear, descriptive commit messages
   - Add tests for new functionality
   - Update documentation as needed

4. **Test Your Changes**
   ```bash
   npm run lint
   npm run type-check
   npm run build
   ```

5. **Submit a Pull Request**
   - Use the PR template provided
   - Link to related issues
   - Describe what changes were made and why
   - Include screenshots for UI changes

## 📝 Coding Standards

### TypeScript/JavaScript
- Use TypeScript for all new code
- Follow ESLint configuration
- Use meaningful variable and function names
- Add JSDoc comments for complex functions
- Prefer functional programming patterns

### React Components
- Use functional components with hooks
- Follow the component structure in existing code
- Use proper prop types and interfaces
- Implement proper error boundaries
- Ensure components are accessible (ARIA labels, keyboard navigation)

### Styling
- Use TailwindCSS utility classes
- Follow the dyslexia-friendly design tokens
- Ensure proper color contrast (WCAG AA compliance)
- Test with different font sizes and zoom levels
- Use semantic HTML elements

### Accessibility Requirements
- All interactive elements must be keyboard accessible
- Proper ARIA labels and roles
- Color contrast ratios must meet WCAG 2.1 AA standards
- Support for screen readers
- Respect user preferences (reduced motion, high contrast)

### Browser Extension
- Follow Manifest V3 standards
- Minimize permissions requested
- Handle errors gracefully
- Test across different browsers
- Ensure content scripts don't break existing pages

## 🧪 Testing Guidelines

### Manual Testing
- Test with keyboard navigation only
- Use screen readers (NVDA, JAWS, VoiceOver)
- Test with different font sizes and zoom levels
- Verify functionality across browsers
- Test the browser extension on various websites

### Automated Testing
- Write unit tests for utility functions
- Test React components with React Testing Library
- Ensure TypeScript compilation passes
- Run accessibility audits with axe-core

## 📚 Documentation

### Code Documentation
- Add JSDoc comments for public APIs
- Update README.md for new features
- Include inline comments for complex logic
- Document accessibility considerations

### User Documentation
- Update user guides for new features
- Include screenshots and examples
- Write clear, jargon-free instructions
- Consider different user skill levels

## 🎨 Design Guidelines

### Dyslexia-Friendly Principles
- Use dyslexia-friendly fonts (OpenDyslexic, Lexend)
- Maintain proper letter and line spacing
- Avoid justified text alignment
- Use clear, simple language
- Provide multiple ways to consume content

### Visual Design
- Follow the established color palette
- Use consistent spacing and typography
- Ensure sufficient color contrast
- Avoid overwhelming animations
- Design for different screen sizes

## 🔍 Code Review Process

### For Contributors
- Respond to feedback promptly and professionally
- Make requested changes in separate commits
- Ask for clarification if feedback is unclear
- Test changes thoroughly before requesting re-review

### For Reviewers
- Focus on code quality, accessibility, and user experience
- Provide constructive, specific feedback
- Test the changes locally when possible
- Approve when code meets project standards

## 📖 Resources

### Dyslexia and Accessibility Research
- [British Dyslexia Association Style Guide](https://www.bdadyslexia.org.uk/advice/employers/creating-a-dyslexia-friendly-workplace/dyslexia-friendly-style-guide)
- [Web Content Accessibility Guidelines (WCAG) 2.1](https://www.w3.org/WAI/WCAG21/quickref/)
- [Dyslexia-Friendly Text Guidelines](https://www.dyslexia.ie/information/computers-and-technology/making-information-accessible-dyslexia-friendly-style-guide/)

### Technical Documentation
- [Next.js Documentation](https://nextjs.org/docs)
- [React Accessibility](https://reactjs.org/docs/accessibility.html)
- [Chrome Extension Development](https://developer.chrome.com/docs/extensions/)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)

## 🏆 Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes for significant contributions
- Project documentation
- Social media acknowledgments (with permission)

## 📞 Getting Help

- **GitHub Discussions**: For general questions and ideas
- **Issues**: For bug reports and feature requests
- **Discord**: [Join our community](discord-link) for real-time chat
- **Email**: [project-email] for private inquiries

## 📄 License

By contributing to this project, you agree that your contributions will be licensed under the same MIT License that covers the project.

---

**Thank you for helping make the web more accessible! 🌟**
