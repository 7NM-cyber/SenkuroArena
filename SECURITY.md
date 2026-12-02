# Security Policy

## Supported Versions

Use this section to tell people about which versions of your project are
currently being supported with security updates.

| Version | Supported          |
| ------- | ------------------ |
| 5.1.x   | :white_check_mark: |
| 5.0.x   | :x:                |
| 4.0.x   | :white_check_mark: |
| < 4.0   | :x:                |

## Reporting a Vulnerability

Use this section to tell people how to report a vulnerability.

Tell them where to go, how often they can expect to get an update on a
reported vulnerability, what to expect if the vulnerability is accepted or
declined, etc.
# 🔐 Security Policy — Senkuro Arena

## Security Level

**Moderate Protection**

Senkuro Arena takes the security of its platform, infrastructure, and user data seriously.

We follow reasonable security practices to protect the project against unauthorized access, data leaks, and common vulnerabilities.

## Supported Versions

| Version | Supported |
| ------- | --------- |
| 1.x.x   | :white_check_mark: |
| 0.x.x   | :x: |

Only the latest stable release receives security updates.

## Security Measures

The project follows these security principles:

- **Access Control:** Administrative functionality is restricted to authorized administrators.
- **Token Protection:** Telegram Bot API tokens and other secrets must never be published in source code.
- **Data Protection:** User data must not be exposed to unauthorized parties.
- **Input Validation:** Incoming user data must be validated before processing.
- **Dependency Security:** Project dependencies should be kept updated.
- **Error Handling:** Internal errors and sensitive technical information should not be exposed to users.
- **Rate Limiting:** Requests should be protected against excessive or abusive usage.

## Reporting a Vulnerability

If you discover a security vulnerability in Senkuro Arena, please report it privately.

**Preferred reporting method:**
- GitHub Private Vulnerability Reporting (if enabled).

Please do not publish security vulnerabilities publicly before the development team has had an opportunity to investigate them.

### What to Include

Please provide:

- A description of the vulnerability.
- The affected component or feature.
- Steps to reproduce the issue.
- Potential security impact.
- Supporting screenshots or evidence, if available.

### Response Timeline

We aim to follow this response schedule:

| Action | Target |
| ------ | ------ |
| Initial response | Within 7 days |
| Security assessment | Within 14 days |
| Progress updates | At least every 30 days |

These are target timelines, not guaranteed deadlines.

## Responsible Disclosure

We ask security researchers to:

- Avoid accessing or modifying other users' data.
- Avoid disrupting platform availability.
- Avoid public disclosure before coordinated resolution.
- Report findings responsibly and provide sufficient details.

## Scope

This policy covers:

- Senkuro Arena source code.
- Telegram bot functionality.
- Administrative features.
- User data handling.
- Authentication and access control.
- Project infrastructure maintained by the development team.

## Exclusions

The following are generally outside the scope of this policy:

- Social engineering attacks.
- Physical attacks.
- Issues in third-party services outside our control.
- Reports without a reproducible security impact.

---

**Senkuro Arena Security Team**

*Security is a responsibility, not an option.*

© Senkuro Arena. All rights reserved.
