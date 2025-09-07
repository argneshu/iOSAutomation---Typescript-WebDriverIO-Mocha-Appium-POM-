#!/bin/bash

#########################################
# Settings App Automation Setup Script
# TypeScript + Appium + WebdriverIO + Mocha
#########################################

echo "🚀 Starting Settings App Automation Setup..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

print_header() {
    echo -e "${BLUE}========================================${NC}"
    echo -e "${BLUE} $1${NC}"
    echo -e "${BLUE}========================================${NC}"
}

# Check if Node.js is installed
check_nodejs() {
    print_header "Checking Node.js Installation"
    
    if command -v node &> /dev/null; then
        NODE_VERSION=$(node --version)
        print_status "Node.js is installed: $NODE_VERSION"
        
        # Check if version is >= 16
        NODE_MAJOR_VERSION=$(echo $NODE_VERSION | cut -d'.' -f1 | sed 's/v//')
        if [ "$NODE_MAJOR_VERSION" -ge 16 ]; then
            print_status "Node.js version is compatible (>= 16.x)"
        else
            print_warning "Node.js version should be >= 16.x for best compatibility"
        fi
    else
        print_error "Node.js is not installed. Please install Node.js 16+ and try again."
        exit 1
    fi
}

# Check if npm is available
check_npm() {
    print_header "Checking npm Installation"
    
    if command -v npm &> /dev/null; then
        NPM_VERSION=$(npm --version)
        print_status "npm is installed: $NPM_VERSION"
    else
        print_error "npm is not available. Please ensure npm is installed."
        exit 1
    fi
}

# Install dependencies
install_dependencies() {
    print_header "Installing Project Dependencies"
    
    print_status "Installing npm dependencies..."
    npm install
    
    if [ $? -eq 0 ]; then
        print_status "Dependencies installed successfully"
    else
        print_error "Failed to install dependencies"
        exit 1
    fi
}

# Check if Appium is installed globally
check_appium() {
    print_header "Checking Appium Installation"
    
    if command -v appium &> /dev/null; then
        APPIUM_VERSION=$(appium --version)
        print_status "Appium is installed globally: $APPIUM_VERSION"
    else
        print_warning "Appium is not installed globally"
        print_status "Installing Appium globally..."
        npm install -g appium
        
        if [ $? -eq 0 ]; then
            print_status "Appium installed successfully"
        else
            print_error "Failed to install Appium globally"
            exit 1
        fi
    fi
}

# Install Appium drivers
install_appium_drivers() {
    print_header "Installing Appium Drivers"
    
    print_status "Installing XCUITest driver for iOS..."
    appium driver install xcuitest
    
    if [ $? -eq 0 ]; then
        print_status "XCUITest driver installed successfully"
    else
        print_warning "XCUITest driver installation had issues"
    fi
    
    print_status "Listing installed drivers..."
    appium driver list --installed
}

# Check iOS Simulator
check_ios_simulator() {
    print_header "Checking iOS Simulator"
    
    if command -v xcrun &> /dev/null; then
        print_status "Xcode command line tools are available"
        
        # List available simulators
        print_status "Available iOS simulators:"
        xcrun simctl list devices ios | grep -E "(iPhone|iPad)" | head -10
    else
        print_warning "Xcode command line tools not found"
        print_warning "Please ensure Xcode is installed for iOS testing"
    fi
}

# Create necessary directories
create_directories() {
    print_header "Creating Necessary Directories"
    
    directories=("screenshots" "logs" "allure-results" "dist")
    
    for dir in "${directories[@]}"; do
        if [ ! -d "$dir" ]; then
            mkdir -p "$dir"
            print_status "Created directory: $dir"
        else
            print_status "Directory already exists: $dir"
        fi
    done
}

# Compile TypeScript
compile_typescript() {
    print_header "Compiling TypeScript"
    
    print_status "Running TypeScript compilation..."
    npm run build
    
    if [ $? -eq 0 ]; then
        print_status "TypeScript compilation successful"
    else
        print_error "TypeScript compilation failed"
        exit 1
    fi
}

# Verify setup
verify_setup() {
    print_header "Verifying Setup"
    
    # Check if key files exist
    files_to_check=(
        "package.json"
        "tsconfig.json"
        "wdio.conf.ts"
        "src/config/TestConfig.ts"
        "src/pages/SettingsPage.ts"
        "src/pages/SettingPage.ts"
        "test/specs/SettingPageTest.ts"
    )
    
    for file in "${files_to_check[@]}"; do
        if [ -f "$file" ]; then
            print_status "✓ $file exists"
        else
            print_error "✗ $file is missing"
        fi
    done
}

# Main setup execution
main() {
    print_header "Settings App Automation Framework Setup"
    
    # Run all setup steps
    check_nodejs
    check_npm
    install_dependencies
    check_appium
    install_appium_drivers
    check_ios_simulator
    create_directories
    compile_typescript
    verify_setup
    
    print_header "Setup Completed Successfully!"
    print_status "You can now run tests using: npm test"
    print_status "Or use the run script: ./scripts/run-tests.sh"
    
    echo ""
    print_status "Next steps:"
    echo "  1. Start iOS Simulator (iPhone 15 Pro Max, iOS 17.0)"
    echo "  2. Run: npm test"
    echo "  3. Check screenshots in ./screenshots directory"
    echo "  4. View test reports in ./allure-results"
}

# Execute main function
main "$@"
