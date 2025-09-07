# Settings App Automation Framework
**TypeScript + Appium + WebdriverIO + Mocha**

A comprehensive iOS Settings app automation framework built with modern TypeScript, WebdriverIO, and Mocha testing framework.

---

## 🎯 Overview

This framework automates iOS Settings app testing, specifically designed to:
- Launch Settings app on iPhone 15 Pro Max simulator
- Navigate through General > About sections
- Verify Songs count is '0'
- Capture screenshots at each step
- Provide detailed test reporting

## 🏗️ Framework Architecture

```
SettingsAppAutomation/
├── src/
│   ├── pages/
│   │   ├── SettingsPage.ts       # Settings main page
│   │   └── SettingPage.ts        # General/About pages
│   ├── utils/
│   │   ├── WaitUtils.ts          # Wait strategies
│   │   └── ScreenshotUtils.ts    # Screenshot management
│   ├── config/
│   │   └── TestConfig.ts         # Configuration
│   └── types/
│       └── global.d.ts           # TypeScript types
├── test/
│   └── specs/
│       └── SettingPageTest.ts    # Main test suite
├── scripts/
│   ├── setup.sh                 # Setup automation
│   └── run-tests.sh             # Test runner
├── docs/
│   ├── API_REFERENCE.md         # Complete API docs
│   └── MIGRATION_GUIDE.md       # Java→TypeScript guide
├── package.json                 # npm dependencies
├── tsconfig.json               # TypeScript config
└── wdio.conf.ts               # WebdriverIO config
```

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ 
- Xcode with iOS Simulator
- macOS (for iOS testing)

### 1. Setup
```bash
# Clone/navigate to project directory
cd SettingsAppAutomation

# Run setup script
chmod +x scripts/setup.sh
./scripts/setup.sh
```

### 2. Run Tests
```bash
# Run all tests
npm test

# Run with debug mode
npm run test:debug

# Using run script
chmod +x scripts/run-tests.sh
./scripts/run-tests.sh
```

## 📱 Test Scenarios

### Main Test Case: `SettingPageTest`
**Objective**: Launch Settings app, navigate to General > About and verify Songs count is '0'

**Test Flow**:
1. ✅ Launch Settings app on iPhone 15 Pro Max simulator
2. ✅ Verify Settings main page is displayed  
3. ✅ Click on "General" option
4. ✅ Verify General page is displayed
5. ✅ Click on "About" option
6. ✅ Verify About page is displayed
7. ✅ Get and verify Songs count equals "0"
8. ✅ Capture screenshots at each step
9. ✅ Navigate back through pages
10. ✅ Close Settings app

### Additional Test Cases
- **General Page Options Verification**: Verify expected options are available
- **Settings Main Page Structure**: Validate main settings menu items

## 🛠️ Technology Stack

| Component | Technology | Version |
|-----------|------------|---------|
| **Language** | TypeScript | 5.3.3 |
| **Test Framework** | Mocha | via @wdio/mocha-framework |
| **Automation Tool** | WebdriverIO | 8.28.0 |
| **Mobile Driver** | Appium | 2.2.2 |
| **iOS Driver** | XCUITest | appium-xcuitest-driver |
| **Assertions** | Chai (via @wdio/globals) | Built-in |
| **Reporting** | Allure | Built-in |

## 📊 Key Features

### ✨ Modern TypeScript Framework
- **Type Safety**: Full TypeScript support with proper typing
- **Async/Await**: Modern asynchronous programming patterns
- **ES6+ Features**: Latest JavaScript/TypeScript features

### 🎪 Page Object Model
- **Modular Design**: Separate page objects for maintainability
- **Reusable Components**: Common utilities and wait strategies
- **Clean Architecture**: Clear separation of concerns

### 📸 Advanced Screenshot Management
- **Automatic Capture**: Screenshots at key test steps
- **Failure Screenshots**: Automatic capture on test failures
- **Smart Naming**: Timestamp-based screenshot organization
- **Cleanup Utilities**: Automatic old screenshot cleanup

### ⏱️ Intelligent Wait Strategies
- **Smart Waiting**: Built-in WebdriverIO wait strategies
- **Custom Waits**: Utility methods for specific scenarios
- **Timeout Management**: Configurable timeout values
- **Error Handling**: Proper error messages with context

### 📈 Comprehensive Reporting
- **Allure Reports**: Rich HTML test reports
- **Console Logging**: Detailed step-by-step logging
- **Test Metrics**: Pass/fail statistics and timing
- **Screenshot Integration**: Screenshots embedded in reports

## 🔧 Configuration

### iOS Capabilities
```typescript
{
  platformName: 'iOS',
  'appium:deviceName': 'iPhone 15 Pro Max',
  'appium:platformVersion': '17.0',
  'appium:bundleId': 'com.apple.Preferences',
  'appium:automationName': 'XCUITest',
  'appium:newCommandTimeout': 300,
  'appium:noReset': false
}
```

### Timeout Configuration
```typescript
{
  IMPLICIT_WAIT: 10000,
  EXPLICIT_WAIT: 15000,
  PAGE_LOAD: 30000,
  ELEMENT_WAIT: 20000
}
```

## 📝 Usage Examples

### Basic Page Object Usage
```typescript
import { SettingsPage } from '../src/pages/SettingsPage';
import { SettingPage } from '../src/pages/SettingPage';

// Initialize page objects
const settingsPage = new SettingsPage();
const settingPage = new SettingPage();

// Navigate through Settings app
await settingsPage.waitForPageLoad();
await settingsPage.clickGeneral();
await settingPage.clickAbout();

// Verify Songs count
const songsCount = await settingPage.getSongsCount();
expect(songsCount).toBe('0');
```

### Screenshot Management
```typescript
import { ScreenshotUtils } from '../src/utils/ScreenshotUtils';

// Take step screenshot
await ScreenshotUtils.takeStepScreenshot('TestName', 'step_description');

// Take failure screenshot
await ScreenshotUtils.takeFailureScreenshot('FailedTestName');

// Cleanup old screenshots
await ScreenshotUtils.cleanupOldScreenshots(7);
```

### Custom Wait Strategies
```typescript
import { WaitUtils } from '../src/utils/WaitUtils';

// Wait for element to be displayed
await WaitUtils.waitForDisplayed(element, 15000);

// Wait for element to be clickable
await WaitUtils.waitForClickable(element);

// Wait for specific text
await WaitUtils.waitForText(element, 'Expected Text');
```

## 🧪 Running Tests

### Command Line Options
```bash
# Basic test execution
npm test

# Debug mode with detailed logging
npm run test:debug

# Run specific test suite
npm test -- --suite=settings

# Using shell script with options
./scripts/run-tests.sh --debug
./scripts/run-tests.sh --device "iPhone 14" --ios-version "16.0"
```

### Script Options
```bash
Usage: ./scripts/run-tests.sh [OPTIONS]

Options:
  -s, --suite SUITE       Test suite to run (default: settings)
  -d, --debug            Run in debug mode
  --device DEVICE        iOS device name (default: iPhone 15 Pro Max)
  --ios-version VERSION  iOS version (default: 17.0)
  -h, --help             Show help message
```

## 📋 Test Results & Reports

### Console Output
```
🧪 Starting Settings App Test Execution...
📱 Target Device: iPhone 15 Pro Max
🔧 iOS Version: 17.0

🎯 Starting main test: Settings app navigation and Songs count verification
📋 Step 1: Verifying Settings app is launched...
✅ Settings app launched successfully
📋 Step 2: Clicking on General option...
✅ General page displayed successfully
📋 Step 6: Getting and verifying Songs count...
🎵 Songs count retrieved: 0
✅ Songs count verification PASSED
🎉 Test completed successfully!
```

### File Outputs
- **Screenshots**: `./screenshots/` - Timestamped PNG files
- **Logs**: `./logs/` - Appium and test execution logs  
- **Test Reports**: `./allure-results/` - Allure test results
- **Compiled Code**: `./dist/` - Compiled TypeScript files

## 🔍 Debugging

### Debug Mode
```bash
# Enable detailed logging
npm run test:debug

# Check Appium logs
tail -f logs/appium.log

# View screenshots
open screenshots/
```

### Common Issues & Solutions

1. **Simulator Not Found**
   ```bash
   # List available simulators
   xcrun simctl list devices ios
   
   # Boot specific simulator
   xcrun simctl boot "iPhone 15 Pro Max"
   ```

2. **Appium Connection Issues**
   ```bash
   # Check if Appium is running
   lsof -ti:4723
   
   # Start Appium manually
   appium --address localhost --port 4723
   ```

3. **TypeScript Compilation Errors**
   ```bash
   # Clean and rebuild
   npm run clean
   npm run build
   ```

## 📚 Documentation

- **[API Reference](docs/API_REFERENCE.md)** - Complete API documentation
- **[Migration Guide](docs/MIGRATION_GUIDE.md)** - Java to TypeScript migration guide

## 🔄 Migration from Java

This framework replaces Java + TestNG + Appium with modern TypeScript stack:

| Java Framework | TypeScript Framework |
|----------------|---------------------|
| TestNG | Mocha |
| Java Appium Client | WebdriverIO |
| Maven | npm |
| XML Configuration | TypeScript Configuration |
| Synchronous | Async/Await |

See [Migration Guide](docs/MIGRATION_GUIDE.md) for detailed conversion steps.

## 📈 Framework Benefits

### ✅ Advantages over Java Framework
- **Cleaner Syntax**: Less boilerplate code
- **Type Safety**: Compile-time error checking
- **Smart Waiting**: Built-in element wait strategies
- **Modern Patterns**: Async/await, ES6+ features
- **Better Debugging**: Source maps and detailed error messages
- **Faster Execution**: Optimized WebdriverIO commands

### 🎯 Specific to Settings App Testing
- **Targeted Selectors**: iOS-specific element strategies
- **Screenshots**: Visual verification of each step
- **Robust Navigation**: Handles Settings app navigation reliably
- **Data Verification**: Specific methods for Songs count validation
- **Device Support**: Configured for iPhone 15 Pro Max iOS 17.0

## 🤝 Contributing

### Code Standards
- Use TypeScript strict mode
- Follow async/await patterns
- Add proper error handling
- Include comprehensive logging
- Write meaningful test descriptions

### Adding New Tests
1. Create page objects in `src/pages/`
2. Add utility methods in `src/utils/`
3. Write test specs in `test/specs/`
4. Update configuration if needed
5. Add documentation

## 📄 License

MIT License - See LICENSE file for details

---

## 🎉 Success Criteria

This framework successfully:
- ✅ **Launches Settings app** on iPhone 15 Pro Max iOS 17.0 simulator
- ✅ **Navigates through Settings** → General → About sections
- ✅ **Verifies Songs count** equals "0" as expected
- ✅ **Captures screenshots** at each test step for visual verification
- ✅ **Provides detailed logging** for debugging and monitoring
- ✅ **Uses modern TypeScript** with full type safety
- ✅ **Implements Page Object Model** for maintainability
- ✅ **Handles errors gracefully** with proper exception handling
- ✅ **Generates comprehensive reports** with Allure integration
- ✅ **Supports easy configuration** for different devices/versions

## 🚀 Next Steps

### Potential Enhancements
1. **Cross-Device Testing**: Add support for multiple iOS devices
2. **Parallel Execution**: Run tests on multiple simulators
3. **CI/CD Integration**: Add GitHub Actions or Jenkins pipeline
4. **Real Device Testing**: Extend to physical iOS devices
5. **Additional Test Cases**: Cover more Settings app scenarios
6. **Performance Metrics**: Add test execution timing analysis

### Framework Extensions
1. **Android Support**: Extend framework for Android Settings
2. **API Testing**: Add backend API validation
3. **Visual Testing**: Implement visual regression testing
4. **Accessibility Testing**: Add accessibility validation
5. **Localization Testing**: Multi-language support testing

---

**Framework Version**: 1.0.0  
**Last Updated**: January 2025  
**Supported iOS**: 17.0+  
**Node.js**: 16.0+  

For questions, issues, or contributions, please refer to the documentation or create an issue in the project repository.
