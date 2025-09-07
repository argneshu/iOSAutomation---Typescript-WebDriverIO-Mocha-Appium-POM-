#!/bin/bash

#########################################
# Settings App Automation Test Runner
# TypeScript + Appium + WebdriverIO + Mocha
#########################################

echo "🧪 Starting Settings App Test Execution..."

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

# Default values
SUITE="settings"
DEBUG_MODE=false
HEADLESS=false
DEVICE_NAME="iPhone 15 Pro Max"
IOS_VERSION="17.0"

# Parse command line arguments
while [[ $# -gt 0 ]]; do
    case $1 in
        -s|--suite)
            SUITE="$2"
            shift 2
            ;;
        -d|--debug)
            DEBUG_MODE=true
            shift
            ;;
        --device)
            DEVICE_NAME="$2"
            shift 2
            ;;
        --ios-version)
            IOS_VERSION="$2"
            shift 2
            ;;
        -h|--help)
            echo "Usage: $0 [OPTIONS]"
            echo ""
            echo "Options:"
            echo "  -s, --suite SUITE       Test suite to run (default: settings)"
            echo "  -d, --debug            Run in debug mode"
            echo "  --device DEVICE        iOS device name (default: iPhone 15 Pro Max)"
            echo "  --ios-version VERSION  iOS version (default: 17.0)"
            echo "  -h, --help             Show this help message"
            echo ""
            echo "Examples:"
            echo "  $0                     # Run default settings suite"
            echo "  $0 -d                  # Run with debug mode"
            echo "  $0 --device 'iPhone 14' --ios-version '16.0'"
            exit 0
            ;;
        *)
            print_error "Unknown option: $1"
            echo "Use -h or --help for usage information"
            exit 1
            ;;
    esac
done

# Pre-run checks
pre_run_checks() {
    print_header "Pre-Run Checks"
    
    # Check if Node.js is available
    if ! command -v node &> /dev/null; then
        print_error "Node.js is not installed"
        exit 1
    fi
    
    # Check if project dependencies are installed
    if [ ! -d "node_modules" ]; then
        print_warning "Dependencies not found. Running npm install..."
        npm install
    fi
    
    # Check if TypeScript is compiled
    if [ ! -d "dist" ]; then
        print_status "Compiling TypeScript..."
        npm run build
    fi
    
    # Check if Appium is available
    if ! command -v appium &> /dev/null; then
        print_error "Appium is not installed globally"
        print_status "Please run: npm install -g appium"
        exit 1
    fi
    
    print_status "All pre-run checks passed"
}

# Start iOS Simulator
start_simulator() {
    print_header "iOS Simulator Management"
    
    # Check if specified device exists
    DEVICE_UDID=$(xcrun simctl list devices | grep "$DEVICE_NAME" | grep "$IOS_VERSION" | head -1 | grep -oE '\([0-9A-F-]+\)' | tr -d '()')
    
    if [ -z "$DEVICE_UDID" ]; then
        print_error "Device '$DEVICE_NAME' with iOS $IOS_VERSION not found"
        print_status "Available devices:"
        xcrun simctl list devices ios | grep -E "(iPhone|iPad)"
        exit 1
    fi
    
    print_status "Found device: $DEVICE_NAME ($DEVICE_UDID)"
    
    # Check if simulator is already running
    SIMULATOR_STATE=$(xcrun simctl list devices | grep "$DEVICE_UDID" | grep -o "Booted\|Shutdown")
    
    if [ "$SIMULATOR_STATE" = "Booted" ]; then
        print_status "Simulator is already running"
    else
        print_status "Starting iOS Simulator..."
        xcrun simctl boot "$DEVICE_UDID"
        sleep 5
        
        # Open Simulator app
        open -a Simulator
        sleep 3
        
        print_status "iOS Simulator started successfully"
    fi
}

# Start Appium Server
start_appium_server() {
    print_header "Appium Server Management"
    
    # Check if Appium is already running
    if lsof -ti:4723 &> /dev/null; then
        print_status "Appium server is already running on port 4723"
    else
        print_status "Starting Appium server..."
        
        # Start Appium in background
        appium --address localhost --port 4723 --base-path / > logs/appium.log 2>&1 &
        APPIUM_PID=$!
        
        # Wait for Appium to start
        sleep 5
        
        # Check if Appium started successfully
        if lsof -ti:4723 &> /dev/null; then
            print_status "Appium server started successfully (PID: $APPIUM_PID)"
            echo $APPIUM_PID > .appium.pid
        else
            print_error "Failed to start Appium server"
            exit 1
        fi
    fi
}

# Run tests
run_tests() {
    print_header "Running Tests"
    
    print_status "Test Configuration:"
    echo "  - Suite: $SUITE"
    echo "  - Device: $DEVICE_NAME"
    echo "  - iOS Version: $IOS_VERSION"
    echo "  - Debug Mode: $DEBUG_MODE"
    
    # Prepare test command
    if [ "$DEBUG_MODE" = true ]; then
        TEST_CMD="npm run test:debug"
        print_status "Running tests in DEBUG mode..."
    else
        TEST_CMD="npm test"
        print_status "Running tests in NORMAL mode..."
    fi
    
    # Set environment variables
    export DEVICE_NAME="$DEVICE_NAME"
    export IOS_VERSION="$IOS_VERSION"
    
    # Run the tests
    $TEST_CMD --suite="$SUITE"
    TEST_EXIT_CODE=$?
    
    return $TEST_EXIT_CODE
}

# Cleanup
cleanup() {
    print_header "Cleanup"
    
    # Stop Appium server if we started it
    if [ -f ".appium.pid" ]; then
        APPIUM_PID=$(cat .appium.pid)
        if kill -0 $APPIUM_PID 2>/dev/null; then
            print_status "Stopping Appium server (PID: $APPIUM_PID)..."
            kill $APPIUM_PID
            rm .appium.pid
        fi
    fi
    
    print_status "Cleanup completed"
}

# Generate test report
generate_report() {
    print_header "Test Report Generation"
    
    if [ -d "allure-results" ] && [ "$(ls -A allure-results)" ]; then
        print_status "Generating Allure test report..."
        
        if command -v allure &> /dev/null; then
            allure generate allure-results --clean -o allure-report
            print_status "Test report generated in: allure-report/"
            print_status "To view report: allure open allure-report"
        else
            print_warning "Allure CLI not installed. Install with: npm install -g allure-commandline"
        fi
    else
        print_warning "No test results found for report generation"
    fi
}

# Show test summary
show_summary() {
    print_header "Test Execution Summary"
    
    if [ $1 -eq 0 ]; then
        print_status "✅ All tests PASSED successfully!"
    else
        print_error "❌ Some tests FAILED (Exit code: $1)"
    fi
    
    print_status "Test artifacts:"
    echo "  - Screenshots: ./screenshots/"
    echo "  - Logs: ./logs/"
    echo "  - Test Results: ./allure-results/"
    
    if [ -d "screenshots" ] && [ "$(ls -A screenshots)" ]; then
        SCREENSHOT_COUNT=$(ls screenshots/*.png 2>/dev/null | wc -l)
        print_status "Screenshots captured: $SCREENSHOT_COUNT"
    fi
}

# Trap cleanup on script exit
trap cleanup EXIT

# Main execution
main() {
    print_header "Settings App Test Runner"
    
    # Run all steps
    pre_run_checks
    start_simulator
    start_appium_server
    
    # Run tests and capture exit code
    run_tests
    TEST_RESULT=$?
    
    # Generate reports
    generate_report
    
    # Show summary
    show_summary $TEST_RESULT
    
    # Exit with the same code as tests
    exit $TEST_RESULT
}

# Execute main function
main "$@"
