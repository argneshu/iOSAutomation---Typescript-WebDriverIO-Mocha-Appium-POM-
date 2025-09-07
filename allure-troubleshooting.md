# 🚨 Allure Reports Troubleshooting Guide

## Common Issues with `npm run allure:serve`

### ❌ Issue 1: Allure CLI Not Installed
**Symptoms**: Command not found, allure command missing
**Solution**:
```bash
# Install Allure CLI globally
npm install -g allure-commandline

# Verify installation
allure --version
```

### ❌ Issue 2: No Results Directory
**Symptoms**: "allure-results directory not found" 
**Solution**:
```bash
# Run tests first to generate results
npm test

# Check if results exist
ls -la allure-results/
```

### ❌ Issue 3: Empty Results Directory
**Symptoms**: Allure serves but shows no tests
**Solution**:
```bash
# Check WebDriverIO Allure reporter configuration
# Verify outputDir path in wdio.conf.ts
```

### ❌ Issue 4: Port