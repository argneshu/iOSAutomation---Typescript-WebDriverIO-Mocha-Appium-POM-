// Global TypeScript type definitions for the project

declare global {
  namespace WebdriverIO {
    interface Browser {
      // Custom browser commands can be added here
    }
    
    interface Element {
      // Custom element commands can be added here
    }
  }
}

// iOS specific types
export interface IOSCapabilities {
  platformName: 'iOS';
  'appium:deviceName': string;
  'appium:platformVersion': string;
  'appium:bundleId'?: string;
  'appium:app'?: string;
  'appium:automationName': 'XCUITest';
  'appium:newCommandTimeout': number;
  'appium:noReset': boolean;
}

// Test configuration types
export interface TestConfig {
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

// Page object types
export interface PageElement {
  selector: string;
  strategy: 'id' | 'xpath' | 'accessibility id' | 'class name';
}

// Test data types
export interface SettingsTestData {
  expectedSongsCount: string;
  deviceName: string;
  iosVersion: string;
}

export {};
