# portforio-v2

A personal portfolio site built with Next.js (App Router), TypeScript and Tailwind CSS.

## Development

```bash
npm ci
npm run dev     # http://localhost:3000
npm run lint
npm run build
npm start       # serve the production build
```

## AI-assisted development

Part of this project is developed with AI agents (Claude Code with Claude models). The owner also edits the repository directly.

- Changes that go through a written contract (an issue with its intent and acceptance criteria) are written by AI agents.
- The pull requests of those changes are reviewed by an AI reviewer working in a context separate from the author's.
- Every file has a code owner (`.github/CODEOWNERS`): a pull request waits for the owner's approval before it is merged into `main`.
- A merge into `main` is published to the live site.
- CI runs lint, build and the page tests of `tests/` (every section is looked for in the page that the build writes), and the security checks.
