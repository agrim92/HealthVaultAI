# Security Policy

## 🔒 Security Overview

Private Health Vault takes security seriously. This document outlines our security practices and how to report vulnerabilities.

## 🛡️ Security Features

### Encryption
- **AES-256-GCM** encryption for all health records
- **Client-side encryption** - Files never uploaded unencrypted
- **Separate key storage** - Encryption keys stored separately from encrypted data
- **Web Crypto API** - Browser-native cryptographic operations

### Authentication
- **Wallet-based authentication** - No password database to breach
- **Session management** - Secure session tokens with HttpOnly cookies
- **Automatic session restore** - Checks for existing Phantom wallet connections
- **Account change detection** - Listens for wallet switches

### Infrastructure
- **Environment variable isolation** - All secrets in environment variables
- **HTTPS/TLS enforcement** - All connections encrypted in transit
- **CORS policies** - Restricted cross-origin requests
- **Input validation** - Zod schema validation on all API inputs

## 📋 GitHub Security Best Practices

### For Repository Owners

1. **Enable Security Features**
   - Go to Settings → Security & analysis
   - Enable Dependabot alerts
   - Enable Dependabot security updates
   - Enable Secret scanning
   - Enable Code scanning (GitHub Advanced Security)

2. **Branch Protection**
   - Require pull request reviews
   - Require status checks to pass
   - Require signed commits
   - Restrict who can push to main

3. **Secrets Management**
   - Never commit `.env` files
   - Use GitHub Secrets for CI/CD workflows
   - Rotate secrets regularly
   - Use environment-specific secrets

4. **Access Control**
   - Use teams for permission management
   - Implement least-privilege access
   - Review access quarterly
   - Enable two-factor authentication (2FA) for all contributors

### For Contributors

1. **Local Development**
   - Never commit secrets or API keys
   - Use `.env.example` as template
   - Keep `.env` in `.gitignore`
   - Generate strong random values for `SESSION_SECRET`

2. **Code Security**
   - Validate all user inputs
   - Sanitize data before display
   - Use parameterized queries
   - Follow secure coding practices

3. **Dependencies**
   - Regularly run `npm audit`
   - Update dependencies promptly
   - Review dependency licenses
   - Avoid packages with known vulnerabilities

## 🚨 Reporting Vulnerabilities

### Responsible Disclosure

We appreciate security researchers who help improve our security. If you discover a vulnerability:

**DO:**
- Report it privately via GitHub Security Advisories
- Provide detailed reproduction steps
- Allow reasonable time for fixes (90 days)
- Work with us to understand the impact

**DON'T:**
- Publicly disclose before fix is available
- Exploit the vulnerability
- Access or modify user data
- Perform denial-of-service attacks

### How to Report

1. **GitHub Security Advisory** (Preferred)
   - Go to Security → Advisories → New draft security advisory
   - Fill in the vulnerability details
   - We'll respond within 48 hours

2. **Email** (Alternative)
   - Open a GitHub issue (for non-sensitive reports)
   - Include: vulnerability description, impact, reproduction steps

### Response Timeline

- **48 hours** - Initial response acknowledging report
- **7 days** - Vulnerability assessment and severity rating
- **30 days** - Fix development and testing
- **90 days** - Public disclosure (coordinated with reporter)

## 🏆 Recognition

We'll acknowledge security researchers who report valid vulnerabilities in:
- Security advisories
- Release notes
- Public thank you (with permission)

## ⚠️ Known Limitations

### Current Implementation

1. **Encryption keys in database** - Production systems should use Hardware Security Modules (HSM)
2. **In-memory storage** - Data lost on server restart (PostgreSQL migration available)
3. **No HIPAA compliance certification** - Requires additional safeguards for production use
4. **Client-side trust** - Encryption happens in browser (trusted environment assumption)

### Not Covered

- Physical security of user devices
- Browser extension security (Phantom wallet)
- Operating system vulnerabilities
- Network-level attacks (use VPN for sensitive operations)

## 🔐 Production Deployment Checklist

Before deploying with real health data:

### Required
- [ ] Enable HTTPS/TLS with valid certificates
- [ ] Configure strong `SESSION_SECRET` (32+ characters)
- [ ] Set up PostgreSQL database (disable in-memory storage)
- [ ] Enable GitHub security scanning
- [ ] Implement rate limiting
- [ ] Set up monitoring and alerting
- [ ] Configure backup and disaster recovery
- [ ] Review and harden CORS policies

### Recommended
- [ ] Implement Hardware Security Module (HSM) for key storage
- [ ] Add multi-factor authentication (MFA)
- [ ] Set up Web Application Firewall (WAF)
- [ ] Implement comprehensive audit logging
- [ ] Perform security penetration testing
- [ ] Obtain security compliance certifications
- [ ] Create incident response plan
- [ ] Set up DDoS protection

### Compliance (for healthcare data)
- [ ] Consult HIPAA compliance experts
- [ ] Implement Business Associate Agreements (BAAs)
- [ ] Perform Privacy Impact Assessment
- [ ] Document security controls
- [ ] Train team on PHI handling
- [ ] Implement data retention policies
- [ ] Set up breach notification procedures

## 📚 Security Resources

### Standards & Guidelines
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [NIST Cybersecurity Framework](https://www.nist.gov/cyberframework)
- [HIPAA Security Rule](https://www.hhs.gov/hipaa/for-professionals/security/index.html)
- [GDPR Requirements](https://gdpr.eu/)

### Tools
- **npm audit** - Dependency vulnerability scanning
- **Dependabot** - Automated dependency updates
- **GitHub Secret Scanning** - Detect committed secrets
- **OWASP ZAP** - Web application security testing
- **Snyk** - Continuous security monitoring

### Learning
- [OWASP Web Security Testing Guide](https://owasp.org/www-project-web-security-testing-guide/)
- [CWE Top 25](https://cwe.mitre.org/top25/)
- [Solana Security Best Practices](https://docs.solana.com/developing/programming-model/security-best-practices)

## 📞 Contact

For security concerns or questions:
- Open a [Security Advisory](../../security/advisories/new)
- Create an [Issue](../../issues/new) (for non-sensitive matters)

---

**Last Updated**: October 2025

This security policy is a living document and will be updated as our security practices evolve.
