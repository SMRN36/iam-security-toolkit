
# IAM Security Toolkit

A privacy-first, web-based Identity and Access
Management toolkit designed for IAM engineers,
security administrators and developers.

## Technology Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Node.js
- Express.js

## Current Features

- JWT Analyzer
  - Base64URL decoding
  - Header and payload inspection
  - Token expiration analysis
  - Issuer and audience inspection
  - Signature verification not yet implemented

- Secure Password Generator
  - Cryptographically secure random generation
  - Customizable password length
  - Configurable character types

- Unix Timestamp Converter
  - Seconds and milliseconds
  - UTC, IST and local timezone conversion
  - ISO 8601 formatting

- GUID Generator
  - UUID version 4 generation
  - Bulk generation
  - Custom formatting options

## Upcoming Features

- SAML Request and Response Decoder
- SAML Metadata Analyzer
- X.509 Certificate Checker
- JWT Signature Verification
- Microsoft Entra ID Security Auditor
- OAuth Troubleshooting
- Security Report Export
- Automated Testing

## Installation

Clone the repository and install dependencies:

    npm install

## Running the Application

    npm start

Open http://localhost:3000 in your browser.

## Development Mode

    npm run dev

## Security and Privacy

- JWT decoding is performed locally in the browser.
- Passwords are generated locally.
- Sensitive inputs are not intentionally stored.
- Cryptographically secure randomness is used.
- Decoding does not establish token authenticity.
- Use synthetic data when testing or reporting issues.

## Project Status

Actively under development.
