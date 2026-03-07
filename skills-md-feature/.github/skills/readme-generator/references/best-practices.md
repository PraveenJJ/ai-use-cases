# README Best Practices

## Universal Principles

### 1. Lead with Value
Start with what the project does and why someone should care. Don't bury the lead.

```markdown
# MyProject

> A lightning-fast database query optimizer that reduces query time by 70%

✅ Good - Immediately clear what it does
❌ Bad - "A software project for databases"
```

### 2. Know Your Audience
Your README might be read by:
- **First-time users**: Need quick start and basic usage
- **Developers**: Need architecture and contribution info
- **Decision makers**: Need features and benefits
- **Operators**: Need deployment and troubleshooting

Organize accordingly.

### 3. Structure with Hierarchy
Use clear headings and consistent structure. Users scan before reading.

```markdown
# Project Name          # H1: One per document
## Main Section        # H2: Major topics
### Subsection        # H3: Details within sections
#### Details          # H4: Granular info (use sparingly)
```

### 4. Show, Don't Just Tell
Use code examples, diagrams, and screenshots.

```markdown
# Instead of:
This library makes HTTP requests easier

# Write:
## Quick Example
\`\`\`python
response = requests.get('https://api.example.com/data')
data = response.json()
\`\`\`
```

### 5. Write for Scanability
- Use bullet points for lists
- Highlight key information
- Keep paragraphs short (2-3 sentences max)
- Use code blocks for commands

### 6. Be Specific
Avoid vague language. Numbers and specifics build credibility.

```markdown
# ✅ Good
- 10x faster than alternative X
- Supports Python 3.8+
- 23KB minified

# ❌ Vague
- Really fast
- Works with Python
- Small file size
```

## Section Guidelines

### Title & Badge
Include project name, key badges (build status, version, license, coverage).

```markdown
# MyProject

[![Build](badge)](link) [![License](badge)](link) [![Coverage](badge)](link)
```

### Description
1-3 sentences explaining what it is and who it's for.

```markdown
> A CLI tool that automatically formats JSON files with intelligent indentation.
> Perfect for developers who work with JSON configuration files daily.
```

### Features
Highlight key capabilities with emoji for visual scanning.

```markdown
- 🚀 Zero configuration needed
- ✨ Supports JSON5 syntax
- 🔧 Configurable formatting rules
```

### Quick Start
**Absolutely must include:**
- Installation in 3-5 lines
- Minimal working example
- How to verify success

### Prerequisites
List software, versions, and system requirements. Be specific.

```markdown
- Node.js 14.0.0+
- npm 6.0.0+
- 2GB RAM minimum
```

### Installation
Multiple options if applicable:
1. Package manager (easiest)
2. From source (for contributors)
3. Docker (for containerization)

### Usage
Show the most common use case first, then advanced examples.

### Configuration
If applicable, show:
- Environment variables
- Config files
- Command-line options

Use examples, not just option lists.

### API/Methods
For libraries:
- Method signatures
- Parameter descriptions
- Return value types
- Usage examples
- Exception types

### Project Structure
Explain key directories and their purposes.

```markdown
\`\`\`
src/
├── config/      # Configuration loading
├── api/         # API handlers
└── utils/       # Helper functions
\`\`\`
```

### Development
Include:
- How to set up dev environment
- Build/run commands
- Testing commands
- Code style guidelines
- Debugging instructions

### Testing
Show:
- How to run tests
- Test coverage approach
- Running specific tests
- Test structure (if helpful)

### Contributing
Make it clear how to:
- Report bugs
- Suggest features
- Submit code
- Follow code standards
- Run CI checks locally

### License
Simple statement + link to LICENSE file.

### Authors/Acknowledgments
Credit contributors. Shows credibility.

## Format Best Practices

### Code Blocks
Always specify language for syntax highlighting:

```markdown
\`\`\`python
def hello():
    print("Hello")
\`\`\`
```

Not:
```markdown
\`\`\`
def hello():
    print("Hello")
\`\`\`
```

### Links
Create a consistent reference style:

```markdown
[GitHub](https://github.com/owner/repo)
[Documentation](./docs/)
[Live Demo](https://example.com)
```

### Emphasis
Use sparingly for actual emphasis:

```markdown
✅ Use for key points
**bold** for important terms
`code` for technical terms
> quotes for important statements
```

### Badges
Include only relevant badges:
- Build/CI status (yes)
- License (yes)
- Version (yes if published)
- Coverage (only if >80%)
- Downloads (only if popular)
- Too many badges = noise

### Tables
Use for comparisons and specifications:

```markdown
| Feature | Free | Pro |
|---------|------|-----|
| Support | Email | Priority |
| Users | 5 | Unlimited |
```

## Writing for Different Project Types

### Library/Package
1. What problem it solves
2. Quick installation
3. Basic usage example
4. Full API reference
5. Advanced examples

### Application/Tool
1. What it does
2. Key features
3. Installation
4. Usage with examples
5. Configuration

### Framework
1. Philosophy and design
2. Quick start
3. Core concepts
4. API overview
5. Example project

### CLI Tool
1. What it does
2. Installation
3. Usage examples (common commands)
4. Options/flags reference
5. Advanced usage

## Common Mistakes

### ❌ Too Long
README over 350 lines is hard to navigate. Use separate docs.

### ❌ Installation Not In Quick Start
Users shouldn't hunt. It should be obvious.

### ❌ No Examples
"See documentation" means people won't use it without effort.

### ❌ Outdated Content
Verify commands and code samples work before publishing.

### ❌ No Table of Contents
Essential for longer READMEs. Jump links help navigation.

### ❌ Generic Descriptions
"A useful library" doesn't explain what it does.

### ❌ Missing Context
Assume readers don't know your project. Explain acronyms.

## README Checklist

Use this to validate your README before publishing:

### Content
- [ ] Clear project name and description
- [ ] Problem statement (what problem does it solve?)
- [ ] Key features listed
- [ ] Installation instructions that work
- [ ] Minimal working example
- [ ] Link to full documentation
- [ ] License specified
- [ ] Contributors credited

### Structure
- [ ] Table of contents (if >5 sections)
- [ ] Clear section hierarchy
- [ ] No section deeper than H4
- [ ] Consistent formatting
- [ ] Related links section

### Code
- [ ] All code blocks have language specified
- [ ] Example code is tested/working
- [ ] Commands are copy-pasteable
- [ ] Paths are correct for OS (or clear)

### Accessibility
- [ ] No images required to understand content
- [ ] Alt text on images
- [ ] Proper markdown formatting
- [ ] No dead links
- [ ] Links open correct pages

### Tone
- [ ] Professional but friendly
- [ ] No typos or grammar errors
- [ ] Active voice where possible
- [ ] Consistent terminology
- [ ] Avoids jargon without explanation

## Tools & Resources

- [shields.io](https://shields.io/) - Badge generator
- [markdown-it](https://markdown-it.github.io/) - Markdown preview
- [grip](https://github.com/joeyespo/grip) - Local GitHub markdown preview
- [Awesome README](https://github.com/matiassingers/awesome-readme) - Examples
- [Standard Readme](https://github.com/RichardLitt/standard-readme) - Specification
- [Make a README](https://www.makeareadme.com/) - Generator
