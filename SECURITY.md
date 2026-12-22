# Security policy

## Reporting a vulnerability
Do not publish secrets, personal data, or exploit details in public issues. Contact the repository owner privately through GitHub.

## Current architecture and data
This repository currently hosts a static client-side game. Player inventory, cooldowns, and progress are stored in the browser's localStorage. They are not server-backed, encrypted backups and cross-device recovery are not available. Do not store passwords, payment data, or sensitive personal information in this game.

## Operational safeguards
- Keep GitHub Actions permissions limited to the workflow that needs them.
- Use GitHub-hosted secrets for credentials; never commit credentials to source files.
- Review third-party Actions and npm dependencies before upgrading.
- Keep an independent backup outside this repository.
- Treat browser localStorage as user-editable and untrusted; never use it as an authority for rewards or multiplayer state.
