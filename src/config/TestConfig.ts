import { TestConfig, IOSCapabilities } from '../types/global';

/**
 * Test Configuration for Settings App Automation
 * Centralizes all configuration settings for the framework
 */
export class TestConfiguration {
  
  /**
   * iOS Capabilities for iPhone 15 Pro Max Simulator
   */
  public static getIOSCapabilities(): IOSCapabilities {
    return {
      platformName: 'iOS',
      'appium:deviceName': 'iPhone 15 Pro Max',
      'appium:platformVersion': '17.0',
      'appium:bundleId': 'com.apple.Preferences',
      'appium:automationName': 'XCUITest',
      'appium:newCommandTimeout': 300,
      'appium:noReset': false
    };
  }

  /**
   * Complete test configuration
   */
  public static getTestConfig(): TestConfig {
    return {
      capabilities: this.getIOSCapabilities(),
      appiumServerUrl: 'http://localhost:4723',
      timeout: {
        implicit: 10000,
        page: 30000,
        script: 30000
      },
      screenshot: {
        enabled: true,
        path: './screenshots'
      }
    };
  }

  /**
   * Get timeout values
   */
  public static getTimeouts() {
    return {
      IMPLICIT_WAIT: 10000,
      EXPLICIT_WAIT: 15000,
      PAGE_LOAD: 30000,
      ELEMENT_WAIT: 20000
    };
  }
}
