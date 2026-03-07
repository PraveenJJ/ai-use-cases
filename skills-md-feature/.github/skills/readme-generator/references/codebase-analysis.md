# Codebase Analysis Guide

Guide for analyzing a codebase to extract essential information for README generation.

## Quick Analysis Steps

### 1. Project Type Identification (5 min)

Look at the root directory for clues:

| File | Project Type |
|------|--------------|
| `package.json` | Node.js / JavaScript |
| `pom.xml` | Java/Maven |
| `build.gradle` | Java/Gradle |
| `requirements.txt` | Python |
| `setup.py` | Python package |
| `pyproject.toml` | Python (modern) |
| `Gemfile` | Ruby |
| `Cargo.toml` | Rust |
| `go.mod` | Go |
| `.NET files` | .NET project |
| `Dockerfile` | Containerized project |
| `docker-compose.yml` | Multi-service project |

Check for framework indicators:
- **Spring Boot**: `@SpringBootApplication` in Java files
- **Express.js**: `const express = require('express')`
- **Django/Flask**: `from django import ...` or `from flask import ...`
- **React/Vue/Angular**: `node_modules` + framework imports

### 2. Project Purpose (10 min)

Find the main purpose by checking:

**File 1: Existing README or README.old**
```bash
# Check for existing documentation
ls -la | grep -i readme
```

**File 2: Main Entry Point**
- Java: Look for `main()` method or `@SpringBootApplication` class
- Node: Check `package.json` "main" field, usually `src/index.js`
- Python: Check `if __name__ == '__main__':`
- Browse top-level documentation

**File 3: Package/Project Metadata**
```javascript
// package.json
{
  "description": "...",  // 👈 Your description
  "name": "project-name",
  "main": "src/index.js"
}
```

```xml
<!-- pom.xml -->
<project>
    <name>Project Name</name>
    <description>...</description>  <!-- 👈 Your description -->
</project>
```

**File 4: Source Code Comments**
```java
/**
 * Main purpose of the application
 * What it solves
 */
public class Application {
```

### 3. Key Features (5 min)

Scan source code structure:

```bash
# See top-level modules/packages
ls -la src/main/java/org/springframework/*/  # Java
ls -la src/                                  # Node.js
ls -la lib/                                  # Python
```

Look at module/package names to identify features:
```
├── auth/          → Authentication
├── api/           → API endpoints
├── database/      → Data persistence
├── cache/         → Performance
├── notifications/ → Messaging
├── admin/         → Administration
```

Check main classes for public methods:
```java
public class UserService {
    public User createUser(...)    // Feature: Create user
    public User getUser(...)       // Feature: Retrieve user
    public void deleteUser(...)    // Feature: Delete user
}
```

### 4. Technology Stack (5 min)

Extract from dependency files:

**JavaScript/Node.js:**
```javascript
// package.json "dependencies"
{
  "express": "^4.18.0",      // Web framework
  "mongoose": "^6.0.0",       // Database ODM
  "jwt-simple": "^0.5.6",     // Authentication
  "cors": "^2.8.5"            // Middleware
}
```

**Java/Maven:**
```xml
<!-- pom.xml <dependencies> -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-web</artifactId>  <!-- Web framework -->
</dependency>
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-data-jpa</artifactId>  <!-- Database access -->
</dependency>
```

**Python:**
```text
# requirements.txt
flask==2.1.0          # Web framework
sqlalchemy==1.4.0     # ORM
redis==4.0.0          # Caching
pytest==7.0.0         # Testing
```

**Key technologies to identify:**
- Language and version requirements
- Web framework (Express, Spring, Django, Flask, etc.)
- Database (PostgreSQL, MySQL, MongoDB, etc.)
- Authentication method (JWT, OAuth, Sessions)
- Caching layer (Redis, Memcached)
- Message queue (RabbitMQ, Kafka)
- Testing framework
- Build tools

### 5. Prerequisites & Requirements (5 min)

Find in configuration files:

```javascript
// package.json
{
  "engines": {
    "node": ">=14.0.0",      // Minimum Node version
    "npm": ">=6.0.0"         // Minimum npm version
  }
}
```

```xml
<!-- pom.xml -->
<properties>
    <java.version>11</java.version>  <!-- Java version -->
    <maven.version>3.6.0</maven.version>
</properties>
```

```text
# setup.py
install_requires=[
    'python>=3.8',           # Python version
    'requests>=2.28.0',      # Key dependencies
]
```

Check for other requirements:
- System dependencies (Docker, Kubernetes)
- Accounts needed (AWS, Azure, service APIs)
- Database setup required
- Specific platform (Windows/Mac/Linux)

### 6. Installation & Setup (10 min)

Trace the installation process:

**Find build/setup files:**
```bash
# Look for setup scripts
ls Makefile setup.sh install.sh build.sh
cat pom.xml | grep -A5 "plugins"  # Maven plugins
cat package.json | grep -A20 "scripts"  # npm scripts
```

**Build command examples:**
```bash
# JavaScript
npm install && npm run build

# Java/Maven
mvn clean install

# Python
pip install -r requirements.txt

# Docker
docker build -t image:tag .
```

**Startup/Run commands:**
```bash
# JavaScript
npm start
npm run dev

# Java
java -jar target/app.jar

# Python
python app.py
flask run

# CLI
./bin/command
```

### 7. Configuration Options (5 min)

Find configuration in:

**Environment-based:**
```bash
# Look for .env files
cat .env.example

# Or environment variables in code
echo $PORT
echo $DATABASE_URL
```

**Configuration files:**
```yaml
# config.yml
database:
  host: localhost
  port: 5432

server:
  port: 8080
  ssl: false
```

**Database setup:**
```bash
# Initialization scripts
ls src/main/resources/db/*/schema.sql
ls src/main/resources/db/*/data.sql
```

### 8. API/Usage Patterns (10 min)

For **REST APIs**, find controllers:
```java
// Spring
@RestController
@RequestMapping("/api/users")
public class UserController {
    @GetMapping("/{id}")        // GET /api/users/{id}
    @PostMapping                // POST /api/users
    @PutMapping("/{id}")        // PUT /api/users/{id}
    @DeleteMapping("/{id}")     // DELETE /api/users/{id}
}
```

For **Libraries**, find exported functions:
```javascript
// index.js
module.exports = {
    parseJSON: (data) => {...},
    stringify: (obj) => {...},
    validate: (data) => {...}
};
```

For **CLI tools**, check main entry:
```bash
# Look at main command handlers
ls src/commands/
```

### 9. Testing Setup (5 min)

Find test framework and organization:

```bash
# Tests location
ls test/
ls src/__tests__/       # JavaScript
ls src/test/          # Java
ls tests/             # Python

# Test scripts in package.json
cat package.json | grep "test"
```

**Common test runners:**
- JavaScript: Jest, Mocha, Vitest
- Java: JUnit, TestNG
- Python: pytest, unittest

### 10. Project Structure Overview (5 min)

Create a mental map:

```bash
# Linux/Mac
tree -L 2 -I 'node_modules|target|__pycache__'

# Or manual navigation
ls -la
ls -la src/
ls -la src/main/
```

Document structure:
```
project/
├── src/
│   ├── main/          → Production code
│   └── test/          → Tests
├── docs/              → Documentation
├── examples/          → Example usage
├── config/            → Configuration files
└── build/             → Build output
```

## Analysis Checklist

Use this to ensure you have all information:

- [ ] **Project Identity**
  - [ ] Official project name
  - [ ] One-sentence description
  - [ ] Problem it solves
  - [ ] Primary programming language

- [ ] **Type & Scope**
  - [ ] Library, application, framework, tool?
  - [ ] Monorepo or single package?
  - [ ] Public vs internal?

- [ ] **Technology Stack**
  - [ ] Core language + version
  - [ ] Main framework/library
  - [ ] Database technology
  - [ ] Key dependencies (5-7 most important)
  - [ ] Build/package tool

- [ ] **How to Get Started**
  - [ ] Prerequisites exact list with versions
  - [ ] Installation method(s)
  - [ ] How to verify installation
  - [ ] How to run basic example

- [ ] **Core Features**
  - [ ] 4-6 main capabilities
  - [ ] What makes it unique
  - [ ] Target use cases

- [ ] **API/Usage**
  - [ ] Main entry point
  - [ ] Key classes/functions/commands
  - [ ] Basic usage pattern
  - [ ] Common use case examples

- [ ] **Development**
  - [ ] How to set up dev environment
  - [ ] Build command
  - [ ] Test command
  - [ ] Code style standards

- [ ] **Configuration**
  - [ ] Configuration methods (env vars, files, etc.)
  - [ ] Key configuration options
  - [ ] Default values

## Quick Reference Commands

```bash
# Show project structure
ls -la
tree -L 2

# Find main files
grep -r "def main" .  # Python
grep -r "public static void main" .  # Java
grep -r "npm start" package.json  # Node.js

# Check dependencies
cat package.json | grep '"dependencies"'
cat pom.xml | grep '<dependencies>'
cat requirements.txt

# Find documentation
ls -i readme
ls -i license
ls -i contributing
ls -i changelog
```
