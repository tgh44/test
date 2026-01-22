# CLAUDE.md - AI Assistant Guide

This document provides comprehensive guidance for AI assistants (like Claude) working with this codebase. It outlines the project structure, development workflows, coding conventions, and best practices to follow.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Repository Structure](#repository-structure)
3. [Development Workflow](#development-workflow)
4. [Coding Conventions](#coding-conventions)
5. [Git Practices](#git-practices)
6. [Testing Guidelines](#testing-guidelines)
7. [Build & Deployment](#build--deployment)
8. [AI Assistant Guidelines](#ai-assistant-guidelines)
9. [Common Tasks](#common-tasks)

---

## Project Overview

**Status:** Active Development - Core functionality implemented, awaiting data extraction specifications.

**Project Type:** Web Application

**Technology Stack:**
- Backend: Node.js with Express
- Frontend: Vanilla JavaScript, HTML5, CSS3
- Excel Parsing: xlsx (SheetJS)
- File Upload: Multer 2.x

**Purpose:** Web-based Excel file processor that can upload Excel files with multiple tabs, parse all sheets, and extract/process data based on custom rules.

**Key Dependencies:**
- express: ^4.18.2 (Web server framework)
- multer: ^2.0.2 (File upload handling)
- xlsx: ^0.18.5 (Excel file parsing)
- cors: ^2.8.5 (Cross-origin resource sharing)
- nodemon: ^3.0.1 (Development hot-reload)

---

## Repository Structure

```
/home/user/test/
├── .git/                    # Git repository metadata
├── public/                  # Frontend static files
│   ├── index.html          # Main web interface
│   ├── styles.css          # Application styling
│   └── app.js              # Frontend JavaScript logic
├── uploads/                 # Temporary file storage (gitignored, auto-created)
├── node_modules/            # Dependencies (gitignored)
├── .gitignore              # Git ignore rules
├── package.json            # Project metadata and dependencies
├── server.js               # Express server and API endpoints
├── README.md               # Project documentation
└── CLAUDE.md               # This file - AI assistant guide
```

**Key Directories:**
- `public/`: Contains all frontend files served to the browser
- `uploads/`: Temporary storage for uploaded Excel files (automatically cleaned after processing)
- `node_modules/`: NPM dependencies (not committed to git)

---

## Development Workflow

### Initial Setup

1. **Clone the repository:**
   ```bash
   git clone http://local_proxy@127.0.0.1:31367/git/tgh44/test
   cd test
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the application:**
   ```bash
   # Development mode (with auto-reload)
   npm run dev

   # Production mode
   npm start
   ```

4. **Access the application:**
   Open your browser and navigate to `http://localhost:3000`

### Development Process

1. **Create a feature branch:**
   ```bash
   git checkout -b feature/descriptive-name
   ```

2. **Make changes iteratively:**
   - Write code following conventions
   - Test changes locally
   - Commit frequently with clear messages

3. **Run quality checks:**
   ```bash
   npm run lint
   npm test
   npm run build
   ```

4. **Push and create PR:**
   ```bash
   git push -u origin feature/descriptive-name
   # Create pull request for review
   ```

---

## Coding Conventions

### General Principles

- **DRY (Don't Repeat Yourself):** Avoid code duplication
- **KISS (Keep It Simple):** Prefer simple solutions over complex ones
- **YAGNI (You Aren't Gonna Need It):** Don't add functionality until needed
- **Single Responsibility:** Each function/module should do one thing well

### Code Style

**Update this section based on the project's language and style guide.**

#### JavaScript/TypeScript (Example)

- Use 2 spaces for indentation
- Use semicolons consistently
- Use `const` by default, `let` when reassignment is needed, avoid `var`
- Use descriptive variable names (avoid single letters except in loops)
- Use arrow functions for callbacks
- Use template literals for string interpolation
- Use async/await over raw promises

```javascript
// Good
const getUserData = async (userId) => {
  const response = await fetch(`/api/users/${userId}`);
  const data = await response.json();
  return data;
};

// Avoid
var get_user = function(id) {
  return fetch('/api/users/' + id).then(function(res) {
    return res.json();
  });
};
```

#### Python (Example)

- Follow PEP 8 style guide
- Use 4 spaces for indentation
- Use snake_case for variables and functions
- Use PascalCase for classes
- Use type hints where appropriate
- Maximum line length: 88 characters (Black formatter)

```python
# Good
def calculate_total_price(items: list[dict]) -> float:
    """Calculate the total price of items."""
    return sum(item["price"] * item["quantity"] for item in items)

# Avoid
def calc(i):
    t=0
    for x in i:
        t+=x["price"]*x["quantity"]
    return t
```

### File Naming Conventions

- Use lowercase with hyphens for files: `user-service.js`, `api-client.py`
- Or use camelCase if that's the project standard: `userService.js`
- Test files should match their source: `user-service.test.js`
- Use consistent naming across the project

### Documentation

- Add JSDoc/docstrings for public APIs and complex functions
- Include usage examples for non-obvious functionality
- Keep README.md updated with setup and usage instructions
- Document breaking changes in commit messages

```javascript
/**
 * Fetches user data from the API
 * @param {string} userId - The unique identifier for the user
 * @param {Object} options - Optional configuration
 * @param {boolean} options.includeMetadata - Whether to include metadata
 * @returns {Promise<User>} The user object
 * @throws {Error} If the user is not found or API request fails
 */
async function getUserData(userId, options = {}) {
  // Implementation
}
```

---

## Git Practices

### Branch Naming

- **Feature branches:** `feature/description` or `feature/issue-number-description`
- **Bug fixes:** `fix/description` or `fix/issue-number-description`
- **Hotfixes:** `hotfix/description`
- **Claude branches:** `claude/claude-md-*` (auto-generated)

### Commit Messages

Follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, no logic change)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks, dependency updates

**Examples:**

```
feat(auth): add OAuth2 authentication support

Implemented OAuth2 flow with support for Google and GitHub providers.
Added token refresh mechanism and secure session storage.

Closes #123
```

```
fix(api): handle null responses in user endpoint

Previously the endpoint would crash when user data was null.
Now returns a 404 with appropriate error message.
```

```
docs: update installation instructions in README

Added steps for setting up environment variables and database.
```

### Commit Frequency

- Commit early and often
- Each commit should represent a logical unit of change
- Don't bundle unrelated changes in a single commit
- It's okay to have many small commits; squash them during PR if needed

### Pull Request Process

1. Ensure all tests pass
2. Update documentation if needed
3. Add a clear PR description explaining:
   - What changes were made
   - Why they were necessary
   - How to test them
4. Link related issues
5. Request reviews from appropriate team members

---

## Testing Guidelines

### Test Organization

```
tests/
├── unit/              # Unit tests for individual functions
├── integration/       # Integration tests for components
└── e2e/              # End-to-end tests
```

### Writing Tests

- **Test file naming:** Match source files with `.test.js` or `.spec.js` suffix
- **Test structure:** Use Arrange-Act-Assert pattern
- **Test naming:** Describe what is being tested and expected outcome

```javascript
describe('UserService', () => {
  describe('getUserById', () => {
    it('should return user data when user exists', async () => {
      // Arrange
      const userId = '123';
      const mockUser = { id: '123', name: 'John' };

      // Act
      const result = await getUserById(userId);

      // Assert
      expect(result).toEqual(mockUser);
    });

    it('should throw error when user does not exist', async () => {
      // Arrange
      const userId = 'nonexistent';

      // Act & Assert
      await expect(getUserById(userId)).rejects.toThrow('User not found');
    });
  });
});
```

### Test Coverage

- Aim for high test coverage (80%+ for critical paths)
- Don't obsess over 100% coverage; focus on meaningful tests
- Test edge cases and error conditions
- Mock external dependencies (APIs, databases)

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage

# Run specific test file
npm test path/to/test-file.test.js
```

---

## Build & Deployment

**Update this section based on your build and deployment process.**

### Build Process

```bash
# Development build
npm run build:dev

# Production build
npm run build

# Clean build artifacts
npm run clean
```

### Environment Variables

- Store environment-specific configs in `.env` files
- Never commit `.env` files (add to `.gitignore`)
- Use `.env.example` as a template with dummy values
- Document all required environment variables

```
# .env.example
DATABASE_URL=postgresql://localhost:5432/myapp
API_KEY=your-api-key-here
NODE_ENV=development
PORT=3000
```

### Deployment

- **Development:** TBD
- **Staging:** TBD
- **Production:** TBD

---

## AI Assistant Guidelines

### When Working on This Codebase

1. **Always read before modifying:**
   - Never propose changes to code you haven't read
   - Use Read tool to examine files before editing
   - Understand context and existing patterns

2. **Follow existing conventions:**
   - Match the coding style of surrounding code
   - Use the same naming conventions
   - Follow established patterns and architectures

3. **Be conservative with changes:**
   - Only make changes that are directly requested
   - Avoid over-engineering or premature optimization
   - Don't add features beyond the scope of the request
   - Don't add comments or docstrings to unchanged code

4. **Test your changes:**
   - Run tests after making changes
   - Fix any test failures before considering work complete
   - Add new tests for new functionality

5. **Use the task management system:**
   - Use TodoWrite to plan complex tasks
   - Break down work into logical steps
   - Update todos as you complete each step
   - Mark tasks complete immediately after finishing

6. **Ask when unclear:**
   - Use AskUserQuestion when requirements are ambiguous
   - Clarify design decisions before implementing
   - Don't guess about critical functionality

7. **Security awareness:**
   - Watch for SQL injection, XSS, command injection
   - Validate user input at boundaries
   - Don't expose sensitive data in logs or errors
   - Follow secure coding practices

8. **Git workflow:**
   - Work on feature branches (usually starting with `claude/`)
   - Write clear commit messages following conventions
   - Push to the designated branch when work is complete
   - Use `git push -u origin <branch-name>`

### Common Pitfalls to Avoid

- **Don't create unnecessary files:** Prefer editing existing files
- **Don't add backwards-compatibility hacks:** If code is unused, delete it
- **Don't over-validate:** Trust internal code; validate at boundaries only
- **Don't premature abstract:** Don't create abstractions for one-time use
- **Don't add error handling for impossible scenarios:** Focus on realistic edge cases
- **Don't include emoji:** Unless explicitly requested by the user

### Code Review Checklist

Before considering work complete, verify:

- [ ] Code follows existing conventions and style
- [ ] All requested functionality is implemented
- [ ] Tests pass (existing and new)
- [ ] No security vulnerabilities introduced
- [ ] Documentation updated if needed
- [ ] No unnecessary changes or scope creep
- [ ] Commit messages are clear and descriptive
- [ ] Code is readable and maintainable

---

## Common Tasks

### Adding a New Feature

1. Read relevant existing code to understand patterns
2. Create a todo list for the implementation steps
3. Implement the feature following existing conventions
4. Add tests for the new functionality
5. Update documentation if needed
6. Commit with a clear message: `feat(scope): description`

### Fixing a Bug

1. Reproduce the bug to understand the issue
2. Read the relevant code to find the root cause
3. Fix the issue with minimal changes
4. Add a test to prevent regression
5. Commit with: `fix(scope): description`

### Refactoring Code

1. Only refactor when explicitly requested
2. Ensure tests exist and pass before refactoring
3. Make incremental changes, testing after each
4. Don't change behavior, only structure
5. Commit with: `refactor(scope): description`

### Updating Dependencies

```bash
# Check for outdated packages
npm outdated

# Update specific package
npm update package-name

# Update to latest (breaking changes possible)
npm install package-name@latest
```

After updating:
1. Run all tests
2. Check for deprecation warnings
3. Update code if APIs changed
4. Commit with: `chore: update dependencies`

### Debugging

1. **Read error messages carefully:** They usually point to the issue
2. **Check logs:** Look for stack traces and error context
3. **Use console.log/print strategically:** Add logging to narrow down the issue
4. **Run tests:** They often reveal the problem quickly
5. **Review recent changes:** The bug is often in recent code
6. **Search codebase:** Look for similar patterns or error handling

---

## Project-Specific Notes

**Add project-specific information here as the codebase develops:**

- Special configuration requirements
- Known issues or limitations
- Performance considerations
- Third-party service integrations
- Deployment quirks
- Architecture decisions and their rationale

---

## Resources

- **Project Repository:** `http://local_proxy@127.0.0.1:31367/git/tgh44/test`
- **Issue Tracker:** TBD
- **Documentation:** TBD
- **Team Wiki:** TBD

---

## Updates and Maintenance

This document should be updated as the project evolves:

- When major architectural changes are made
- When new conventions are established
- When new tools or frameworks are adopted
- When common patterns emerge
- When new team members join and ask questions

**Last Updated:** 2026-01-22

**Maintainers:** Update this with project maintainers/owners

---

## Quick Reference

### Essential Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Run tests
npm test

# Run linter
npm run lint

# Build for production
npm run build

# Run all checks before commit
npm run lint && npm test && npm run build
```

### File References

When referencing code in discussions, use the format:
- `path/to/file.js:123` - Specific line
- `path/to/file.js:123-150` - Line range
- `ComponentName` in `src/components/component.js:45`

### Getting Help

- Check README.md for setup and usage
- Check docs/ directory for detailed documentation
- Search existing issues for similar problems
- Ask team members for clarification

---

**Note:** This is a living document. As you work with this codebase, update this file to reflect the actual structure, patterns, and conventions that emerge. Remove sections that aren't relevant and expand sections that need more detail.