# Settings App Automation Framework

## API Reference

### Overview
Complete API documentation for TypeScript + Appium + WebdriverIO + Mocha framework for iOS Settings app automation.

---

## Configuration Classes

### TestConfiguration
Central configuration management for the framework.

```typescript
import { TestConfiguration } from './src/config/TestConfig';
```

#### Methods

##### `getIOSCapabilities(): IOSCapabilities`
Returns iOS capabilities for Appium session.

**Returns:** iOS capabilities object with device configuration

**Example:**
```typescript
const capabilities = TestConfiguration.getIOSCapabilities();
// Returns: iPhone 15 Pro Max, iOS 17.0, Settings app bundle ID
```

##### `getTestConfig(): TestConfig`
Returns complete test configuration including timeouts and screenshot settings.

**Returns:** Complete test configuration object

##### `getTimeouts()`
Returns timeout values for different operations.

**Returns:**
```typescript
{
  IMPLICIT_WAIT: 10000,
  EXPLICIT_WAIT: 15000,
  PAGE_LOAD: 30000,
  ELEMENT_WAIT: 20000
}
```

---

## Utility Classes

### WaitUtils
Provides wait strategies for element interactions.

```typescript
import { WaitUtils } from './src/utils/WaitUtils';
```

#### Methods

##### `waitForDisplayed(element: WebdriverIO.Element, timeout?: number): Promise<void>`
Waits for element to be displayed on screen.

**Parameters:**
- `element` - WebdriverIO element to wait for
- `timeout` - Optional timeout in milliseconds (defaults to config timeout)

**Example:**
```typescript
const element = await $('~Settings');
await WaitUtils.waitForDisplayed(element, 15000);
```

##### `waitForClickable(element: WebdriverIO.Element, timeout?: number): Promise<void>`
Waits for element to be clickable.

##### `waitForExist(element: WebdriverIO.Element, timeout?: number): Promise<void>`
Waits for element to exist in DOM.

##### `sleep(milliseconds: number): Promise<void>`
Generic sleep/wait functionality.

##### `waitForText(element: WebdriverIO.Element, expectedText: string, timeout?: number): Promise<void>`
Waits for specific text to appear in element.

### ScreenshotUtils
Manages screenshot capture and cleanup.

```typescript
import { ScreenshotUtils } from './src/utils/ScreenshotUtils';
```

#### Methods

##### `takeScreenshot(testName: string, stepDescription?: string): Promise<string>`
Takes a screenshot with timestamp and returns file path.

**Parameters:**
- `testName` - Name of the test for screenshot naming
- `stepDescription` - Optional description of the step

**Returns:** Path to saved screenshot file

**Example:**
```typescript
const screenshotPath = await ScreenshotUtils.takeScreenshot('SettingPageTest', 'after_login');
```

##### `takeFailureScreenshot(testName: string): Promise<string>`
Takes screenshot specifically for test failures.

##### `takeStepScreenshot(testName: string, stepName: string): Promise<string>`
Takes screenshot for specific test step.

##### `cleanupOldScreenshots(days?: number): Promise<void>`
Removes screenshots older than specified days (default: 7).

##### `resetCounter(): void`
Resets screenshot counter for new test runs.

---

## Page Object Classes

### SettingsPage
Main Settings app page object.

```typescript
import { SettingsPage } from './src/pages/SettingsPage';
```

#### Methods

##### `waitForPageLoad(timeout?: number): Promise<void>`
Waits for Settings main page to load completely.

##### `isSettingsPageDisplayed(): Promise<boolean>`
Verifies if Settings page is currently displayed.

**Returns:** True if Settings page is visible

##### `clickGeneral(): Promise<void>`
Clicks on General option in Settings menu.

**Example:**
```typescript
const settingsPage = new SettingsPage();
await settingsPage.waitForPageLoad();
await settingsPage.clickGeneral();
```

##### `clickScreenTime(): Promise<void>`
Clicks on Screen Time option.

##### `clickVPN(): Promise<void>`
Clicks on VPN option.

##### `getOptionText(optionName: string): Promise<string>`
Gets text content of a specific settings option.

##### `isOptionAvailable(optionName: string): Promise<boolean>`
Checks if a specific option exists on the page.

##### `scrollToOption(optionName: string): Promise<void>`
Scrolls to find an option if not currently visible.

### SettingPage
Handles General settings and About page interactions.

```typescript
import { SettingPage } from './src/pages/SettingPage';
```

#### General Page Methods

##### `waitForGeneralPageLoad(): Promise<void>`
Waits for General settings page to load.

##### `isGeneralPageDisplayed(): Promise<boolean>`
Verifies if General page is displayed.

##### `clickAbout(): Promise<void>`
Clicks on About option in General settings.

##### `goBackToSettings(): Promise<void>`
Navigates back to main Settings page.

#### About Page Methods

##### `waitForAboutPageLoad(): Promise<void>`
Waits for About page to load completely.

##### `isAboutPageDisplayed(): Promise<boolean>`
Verifies if About page is displayed.

##### `getSongsCount(): Promise<string>`
Gets the Songs count value from About page.

**Returns:** Songs count as string (e.g., "0", "42")

**Example:**
```typescript
const settingPage = new SettingPage();
await settingPage.waitForAboutPageLoad();
const songsCount = await settingPage.getSongsCount();
console.log(`Songs count: ${songsCount}`);
```

##### `verifySongsCount(expectedCount: string): Promise<boolean>`
Verifies Songs count matches expected value.

**Parameters:**
- `expectedCount` - Expected songs count as string

**Returns:** True if count matches expectation

**Example:**
```typescript
const isCorrect = await settingPage.verifySongsCount('0');
expect(isCorrect).toBe(true);
```

##### `getDeviceInfo(): Promise<{name: string, iosVersion: string, modelName: string}>`
Retrieves device information from About page.

**Returns:** Object containing device details

##### `goBackToGeneral(): Promise<void>`
Navigates back to General page from About page.

---

## Test Classes

### SettingPageTest
Main test suite for Settings app automation.

#### Test Methods

##### Main Test Case
```typescript
'should launch Settings app, navigate to General > About and verify Songs count is 0'
```

**Test Flow:**
1. Verify Settings app launch
2. Navigate to General settings
3. Navigate to About page
4. Verify Songs count equals "0"
5. Get device information
6. Navigate back through pages

##### Additional Test Cases
- `'should verify General page options are available'`
- `'should verify Settings main page has expected options'`

---

## WebdriverIO Configuration

### wdio.conf.ts
Complete WebdriverIO configuration with Mocha framework.

#### Key Configuration

```typescript
// Framework and runner
runner: 'local'
framework: 'mocha'

// Test files
specs: ['./test/specs/**/*.ts']

// Capabilities
capabilities: [TestConfiguration.getIOSCapabilities()]

// Services
services: [['appium', { /* appium config */ }]]

// Mocha options
mochaOpts: {
  ui: 'bdd',
  timeout: 30000,
  require: ['ts-node/register']
}
```

---

## TypeScript Types

### Global Types
Available in `src/types/global.d.ts`

#### IOSCapabilities
```typescript
interface IOSCapabilities {
  platformName: 'iOS';
  'appium:deviceName': string;
  'appium:platformVersion': string;
  'appium:bundleId'?: string;
  'appium:automationName': 'XCUITest';
  'appium:newCommandTimeout': number;
  'appium:noReset': boolean;
}
```

#### TestConfig
```typescript
interface TestConfig {
  capabilities: IOSCapabilities;
  appiumServerUrl: string;
  timeout: {
    implicit: number;
    page: number;
    script: number;
  };
  screenshot: {
    enabled: boolean;
    path: string;
  };
}
```

#### SettingsTestData
```typescript
interface SettingsTestData {
  expectedSongsCount: string;
  deviceName: string;
  iosVersion: string;
}
```

---

## Usage Examples

### Basic Test Execution
```bash
# Run all tests
npm test

# Run specific suite
npm test -- --suite=settings

# Run in debug mode
npm run test:debug
```

### Using Page Objects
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

// Take screenshot at specific step
await ScreenshotUtils.takeStepScreenshot('TestName', 'step_description');

// Take failure screenshot
await ScreenshotUtils.takeFailureScreenshot('FailedTestName');

// Cleanup old screenshots
await ScreenshotUtils.cleanupOldScreenshots(7);
```

---

## Error Handling

### Common Error Scenarios

1. **Element Not Found**
   - All page objects use proper wait strategies
   - Timeouts are configurable in TestConfig

2. **App Launch Issues**
   - Verify iOS Simulator is running
   - Check Appium server status
   - Confirm bundle ID is correct

3. **Screenshot Failures**
   - Directory permissions
   - Disk space availability

### Debugging Tips

1. **Enable Debug Mode**
   ```bash
   npm run test:debug
   ```

2. **Check Appium Logs**
   ```bash
   tail -f logs/appium.log
   ```

3. **View Screenshots**
   - All screenshots saved to `./screenshots/`
   - Timestamped for easy identification

---

## Framework Architecture

```
SettingsAppAutomation/
├── src/
│   ├── pages/          # Page Object Model
│   ├── utils/          # Utility functions
│   ├── config/         # Configuration
│   └── types/          # TypeScript definitions
├── test/
│   └── specs/          # Test specifications
├── scripts/            # Setup and execution scripts
└── Configuration files (package.json, tsconfig.json, wdio.conf.ts)
```

This API reference provides complete documentation for all classes, methods, and configuration options in the Settings App Automation framework.
