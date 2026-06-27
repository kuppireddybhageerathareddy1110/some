# CLAUDE.md - StoreBillingSystem (Java Swing Ant Desktop App)

This is a traditional Java desktop billing application designed for store checkout counters, featuring database storage (MySQL/MariaDB integration) and a graphical user interface (Java Swing).

## Tech Stack & Architecture
- **Language & Platform**: Java SE (JDK 8 or higher)
- **GUI Toolkit**: Java Swing (standard UI frames under `src/store/`)
- **Database Connector**: MySQL Connector/J (`mysql-connector-java-8.0.27.jar` provided in folder)
- **Build System**: Apache Ant (`build.xml`)
- **IDE Origin**: NetBeans IDE (`nbproject/`)

---

## Quick Start Commands

### 1. Build and Compile with Ant
Ensure Apache Ant is installed and available in your shell:
```bash
cd StoreBillingSystem

# Clean previous build artifacts
ant clean

# Compile source files
ant compile

# Package into a JAR file
ant jar
```
The compiled classes will be in `build/classes/` and the executable JAR will be generated under the `dist/` folder.

### 2. Running the Desktop Application
```bash
# Run using Ant
ant run

# OR run the JAR directly (requires database setup)
java -jar dist/StoreBillingSystem.jar
```

---

## Database Requirements
This system connects to a MySQL/MariaDB database.
- Ensure your local MySQL server is running.
- Connection configurations, user credentials, and tables are defined in database access classes in `src/store/` (e.g., `DBConnection.java` or `Database.java`).
- The necessary JDBC driver `mysql-connector-java-8.0.27.jar` must be present on the compilation and execution classpath.

## Code Guidelines & Conventions
- **UI Code**: The graphical components are built with Swing. NetBeans WYSIWYG editor code blocks (e.g., `// GEN-BEGIN:initComponents`) should generally be modified through NetBeans or carefully updated manually if required.
- **Java Conventions**: Standard Java CamelCase conventions (PascalCase for classes, camelCase for variables/methods, UPPER_CASE for constants).
