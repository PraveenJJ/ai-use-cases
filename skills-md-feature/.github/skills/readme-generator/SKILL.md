---
name: readme-generator
description: 'Analyze codebases and generate comprehensive README files. Use when: creating project documentation, setting up a new repository, documenting existing projects, or updating outdated README files with current project structure and setup instructions.'
argument-hint: 'Specify the target project path or leave blank to use current workspace'
---

# README Generator Skill

## When to Use

This skill helps you:
- Generate README files for any codebase from scratch
- Update existing README files with current project information
- Create documentation that covers setup, usage, and architecture
- Produce consistent README structure across multiple projects
- Extract and organize project metadata automatically

## What It Accomplishes

The README Generator analyzes your codebase to:
1. Identify project type and technology stack
2. Extract configuration and dependency information
3. Analyze directory structure and purpose
4. Extract documentation from comments and docstrings
5. Generate a well-structured, professional README

## Procedure

### Step 1: Analyze the Codebase
The tool will examine:
- Project structure (folders, main files)
- Configuration files (package.json, pom.xml, requirements.txt, etc.)
- Build and dependency information
- Source code organization and main components
- Existing documentation

**Action**: Run the analysis by:
- Pointing the tool to your workspace root
- Or specifying the target project path

### Step 2: Gather Project Information
You'll need to provide (or confirm detected):
- **Project Name**: Official name of the project
- **Description**: Brief one-liner about what the project does
- **Purpose**: What problem does it solve?
- **Tech Stack**: Primary languages and frameworks
- **License**: If applicable (MIT, Apache, etc.)
- **Main Features**: Key capabilities

### Step 3: Select README Template
Choose from templates based on project type:
- [Node.js Project](./templates/readme-nodejs.md)
- [Python Project](./templates/readme-python.md)
- [Java/Spring Project](./templates/readme-java.md)
- [Generic/Full-Stack Project](./templates/readme-generic.md)

### Step 4: Generate Documentation
The tool will:
- Populate template sections with analyzed data
- Extract setup and installation steps
- Document key files and functions
- Add architecture diagrams if applicable
- Generate usage examples

### Step 5: Review and Refine
Review the generated README:
- Verify technical accuracy
- Add project-specific sections if needed
- Customize examples for your use case
- Include badges, shields, or branding
- Validate all commands and code snippets

### Step 6: Finalize
- Save the README to your project root
- Commit to version control
- Update as the project evolves

## README Structure

A complete README typically includes:

```
1. Project Title & Badge
2. Brief Description
3. Table of Contents
4. Features
5. Prerequisites & System Requirements
6. Installation & Setup
7. Configuration
8. Usage & Quick Start
9. API Documentation (if applicable)
10. Architecture & Project Structure
11. Development Setup
12. Testing
13. Contributing Guidelines
14. License
15. Authors & Acknowledgments
```

## Key Features

### Smart Detection
- Automatically identifies project type
- Detects frameworks and dependencies
- Extracts setup requirements

### Customizable Templates
- Choose template based on project type
- Adapt structure to your needs
- Include custom sections

### Code Analysis
- Finds main entry points
- Extracts configuration examples
- Identifies test patterns

### Markdown Best Practices
- Clear hierarchy and navigation
- Proper code highlighting
- Readable formatting
- Search-friendly structure

## Tips & Best Practices

1. **Be Specific**: Provide clear project name and purpose for better results
2. **Include Examples**: Add code snippets showing common usage
3. **Keep It Updated**: Regenerate README when major changes occur
4. **Use Table of Contents**: Makes documentation navigable
5. **Add Badges**: Include CI/CD, coverage, or version badges for credibility
6. **Link Documentation**: Reference external docs, guides, or API references
7. **Explain Architecture**: Help developers understand how components interact

## Supported Project Types

- Node.js / npm projects
- Python projects (pip, poetry, pipenv)
- Java projects (Maven, Gradle)
- .NET projects (NuGet)
- Go projects
- Rust projects
- Generic/Full-stack projects
- Monorepos

## Resources

- [Markdown Syntax Guide](https://www.markdownguide.org/)
- [README Best Practices](https://github.com/matiassingers/awesome-readme)
- [Choose Your License](https://choosealicense.com/)
