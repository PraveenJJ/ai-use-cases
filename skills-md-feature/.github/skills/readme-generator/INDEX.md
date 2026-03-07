# README Generator Skill - File Index

This file provides a quick reference to all files in the README Generator skill.

## Skill Configuration

### Main Skill File
- **[SKILL.md](./SKILL.md)** - Main skill definition with procedures for generating README files

## Templates

Ready-to-use README templates for different project types:

- **[readme-java.md](./templates/readme-java.md)** - For Java/Spring projects
  - Maven/Gradle build systems
  - Spring Boot applications
  - REST API documentation
  - Database configuration examples

- **[readme-nodejs.md](./templates/readme-nodejs.md)** - For Node.js projects
  - npm/yarn package management
  - Express and web frameworks
  - CLI and library examples
  - npm scripts documentation

- **[readme-python.md](./templates/readme-python.md)** - For Python projects
  - pip/poetry dependency management
  - Virtual environment setup
  - Testing with pytest
  - Type hints and documentation

- **[readme-generic.md](./templates/readme-generic.md)** - For any project type
  - Flexible structure adaptable to any technology
  - All common sections
  - Custom section support
  - Works for monorepos, tools, utilities, etc.

## Reference Guides

Detailed guides to help write better README files:

### [best-practices.md](./references/best-practices.md)
Comprehensive guide covering:
- Universal README principles
- Each section explained (title, features, installation, etc.)
- Format best practices (code blocks, links, emphasis)
- Writing for different project types
- Common mistakes to avoid
- README checklist
- Tools and resources

### [codebase-analysis.md](./references/codebase-analysis.md)
Guide for analyzing codebases before writing README:
- Identifying project type (10 min analysis)
- Extracting project purpose
- Finding key features
- Identifying technology stack
- Finding prerequisites and requirements
- Understanding build/run process
- Analyzing API or usage patterns
- Quick reference commands

### [checklist.md](./references/checklist.md)
Comprehensive checklist for README generation:
- Pre-generation planning
- Content section checklists
- Formatting and quality checks
- Accessibility verification
- Pre-publication review
- Publication and maintenance
- Customizable project-specific items

## How to Use This Skill

### Quick Generation Workflow

1. **Analyze your codebase** (using [codebase-analysis.md](./references/codebase-analysis.md))
   - Identify project type
   - Extract key information
   - Note technology stack

2. **Choose template** matching your project:
   - Java project → [readme-java.md](./templates/readme-java.md)
   - Node.js project → [readme-nodejs.md](./templates/readme-nodejs.md)
   - Python project → [readme-python.md](./templates/readme-python.md)
   - Other project → [readme-generic.md](./templates/readme-generic.md)

3. **Customize template** with your project details:
   - Replace placeholders [LIKE_THIS]
   - Remove inapplicable sections
   - Add project-specific sections

4. **Follow [best-practices.md](./references/best-practices.md)** for each section:
   - Learn what makes each section effective
   - Use provided examples as guides
   - Apply writing principles

5. **Validate with [checklist.md](./references/checklist.md)**:
   - Ensure all essential content is included
   - Verify formatting and quality
   - Test all commands and links

6. **Publish** and maintain:
   - Save as README.md in project root
   - Commit to version control
   - Update periodically

## Template Features

### Java/Spring Template
✅ Maven and Gradle coverage
✅ Database configuration examples
✅ Spring Boot specific sections
✅ REST API documentation
✅ JMeter testing examples
✅ Postman collection references

### Node.js Template
✅ npm and yarn examples
✅ CLI and library examples
✅ Environment variables
✅ Jest and Mocha testing
✅ TypeScript support
✅ Docker instructions

### Python Template
✅ venv/poetry setup
✅ pip and poetry examples
✅ pytest coverage
✅ Type hints documentation
✅ YAML configuration examples
✅ Virtual environment management

### Generic Template
✅ Project-agnostic structure
✅ Highly customizable
✅ All common sections
✅ Monorepo support
✅ Multiple language examples
✅ Framework independent

## Common Sections Across All Templates

All templates include these sections (customize as needed):

1. **Title & Description** - What the project is
2. **Features** - Key capabilities with emoji
3. **Prerequisites** - System and software requirements
4. **Installation** - Step-by-step setup
5. **Quick Start** - Minimal working example
6. **Configuration** - Setup and options
7. **Usage** - Code examples and patterns
8. **Project Structure** - Directory organization
9. **Development** - Setting up dev environment
10. **Testing** - Running tests
11. **Contributing** - How to contribute
12. **License** - License information

## Customization Tips

### Remove Unnecessary Sections
Delete sections that don't apply to your project.

### Add Project-Specific Sections
Add sections like:
- Benchmarks (for performance-critical projects)
- Security (for security-sensitive projects)
- Architecture (for complex projects)
- Roadmap (for open-source projects with public plans)

### Adjust Detail Level
- **Libraries**: More API details, less deployment info
- **Applications**: More deployment info, less internal API details
- **Tools**: More usage examples, more troubleshooting
- **Frameworks**: More concepts and architecture

### Include Badges
Add relevant badges for:
- Build status (CI/CD)
- Test coverage
- Version/release
- License
- Download counts
- Support status

## Examples

### For a Spring Boot REST API
1. Use [readme-java.md](./templates/readme-java.md)
2. Focus on REST endpoints section
3. Include database setup
4. Add Docker deployment example
5. Include Postman collection link

### For an npm Package
1. Use [readme-nodejs.md](./templates/readme-nodejs.md)
2. Highlight API methods
3. Include TypeScript examples if applicable
4. Add npm publish info
5. Include changelog reference

### For a Python CLI Tool
1. Use [readme-python.md](./templates/readme-python.md)
2. Focus on command examples
3. Include environment setup
4. Add configuration file examples
5. Include PyPI link

### For a Complex Project
1. Start with [readme-generic.md](./templates/readme-generic.md)
2. Adapt structure as needed
3. Include architecture section
4. Add diagram if helpful
5. Include roadmap for clarity

## Support & Contribution

For improvements to this skill:
- Report issues with templates
- Suggest new template types
- Provide feedback on procedures
- Share best practices

Use the skill `/readme-generator` command to invoke this skill with your project.
