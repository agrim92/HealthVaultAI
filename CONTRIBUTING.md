# Contributing to Private Health Vault

Thank you for your interest in contributing! This guide will help you get started.

## 🤝 Code of Conduct

- Be respectful and inclusive
- Welcome newcomers and help them learn
- Focus on constructive feedback
- Assume good intentions

## 🚀 Getting Started

### 1. Fork and Clone

```bash
# Fork the repository on GitHub, then:
git clone https://github.com/yourusername/private-health-vault.git
cd private-health-vault
git remote add upstream https://github.com/originalowner/private-health-vault.git
```

### 2. Set Up Development Environment

```bash
# Install dependencies
npm install

# Copy environment template
cp .env.example .env

# Edit .env with your configuration
# Start development server
npm run dev
```

### 3. Create a Branch

```bash
git checkout -b feature/your-feature-name
```

Use descriptive branch names:
- `feature/add-file-preview`
- `fix/wallet-connection-bug`
- `docs/improve-readme`
- `refactor/simplify-encryption`

## 💻 Development Workflow

### Making Changes

1. **Write code** following our style guide
2. **Test thoroughly** - Add tests for new features
3. **Update docs** if changing user-facing behavior
4. **Run linters** before committing

```bash
# Run tests
npm test

# Check for issues
npm run lint

# Format code
npm run format
```

### Commit Messages

Use clear, descriptive commit messages:

```
feat: add file preview functionality

- Implement PDF preview in modal
- Add image thumbnail generation
- Update UI for preview button

Closes #123
```

**Format:**
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Code formatting (no logic change)
- `refactor:` - Code restructuring (no behavior change)
- `test:` - Adding/updating tests
- `chore:` - Maintenance tasks

### Pull Request Process

1. **Update your fork**
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

2. **Push your changes**
   ```bash
   git push origin feature/your-feature-name
   ```

3. **Create Pull Request**
   - Go to GitHub and create a PR
   - Fill in the PR template
   - Link related issues
   - Request review from maintainers

4. **Respond to feedback**
   - Address review comments
   - Push additional commits if needed
   - Re-request review when ready

## 📝 Code Style Guide

### TypeScript

```typescript
// Use TypeScript for all new code
// Prefer interfaces for object types
interface HealthRecord {
  id: string;
  name: string;
  type: string;
  uploadedAt: Date;
}

// Use const for immutable values
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

// Descriptive function names
async function encryptAndUploadFile(file: File): Promise<HealthRecord> {
  // Implementation
}
```

### React Components

```typescript
// Functional components with TypeScript
interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
}

export function Button({ label, onClick, variant = 'primary' }: ButtonProps) {
  return (
    <button 
      onClick={onClick}
      className={`btn btn-${variant}`}
      data-testid="button-submit"
    >
      {label}
    </button>
  );
}
```

### Testing

```typescript
// Test files next to source files
// Use descriptive test names

describe('encryptFile', () => {
  it('should encrypt file with AES-256-GCM', async () => {
    const file = new File(['test content'], 'test.txt');
    const result = await encryptFile(file);
    
    expect(result.encryptedData).toBeDefined();
    expect(result.key).toHaveLength(32);
    expect(result.iv).toHaveLength(12);
  });
  
  it('should throw error for files larger than 100MB', async () => {
    const largeFile = createMockFile(101 * 1024 * 1024);
    
    await expect(encryptFile(largeFile)).rejects.toThrow('File too large');
  });
});
```

## 🎯 Areas for Contribution

### High Priority
- [ ] Arcium MPC integration for encrypted analytics
- [ ] Additional wallet support (Solflare, Backpack)
- [ ] FHIR standard compliance
- [ ] Mobile-responsive improvements
- [ ] Accessibility enhancements

### Good First Issues
- [ ] Improve error messages
- [ ] Add loading states
- [ ] Enhance documentation
- [ ] Write additional tests
- [ ] Fix UI/UX polish

### Documentation
- [ ] API documentation
- [ ] Architecture diagrams
- [ ] Video tutorials
- [ ] Translation to other languages

## 🐛 Reporting Bugs

### Before Reporting
- Check existing issues
- Try to reproduce on latest version
- Gather relevant information

### Bug Report Template

```markdown
**Description**
Clear description of the bug

**Steps to Reproduce**
1. Go to Dashboard
2. Click Upload
3. Select large file
4. Error occurs

**Expected Behavior**
File should upload successfully

**Actual Behavior**
Error: "Upload failed"

**Environment**
- Browser: Chrome 120
- OS: macOS 14
- Phantom Wallet: v24.1.0

**Screenshots**
[Attach if relevant]

**Additional Context**
Console errors, network logs, etc.
```

## 💡 Suggesting Features

### Feature Request Template

```markdown
**Problem**
What problem does this solve?

**Proposed Solution**
How should it work?

**Alternatives Considered**
What other solutions did you consider?

**Additional Context**
Mockups, examples, references
```

## 🔐 Security

**Never** commit:
- API keys or secrets
- Private keys or seed phrases
- Real health data
- Environment files (`.env`)

See [SECURITY.md](SECURITY.md) for reporting vulnerabilities.

## 📄 License

By contributing, you agree that your contributions will be licensed under the MIT License.

## 🙏 Recognition

Contributors will be acknowledged in:
- Release notes
- Contributors section
- GitHub insights

## 📞 Questions?

- Open a [Discussion](../../discussions)
- Join our community chat (if applicable)
- Tag maintainers in issues

---

Thank you for contributing to Private Health Vault! 🎉
