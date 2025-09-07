import { expect } from '@wdio/globals';
import { SettingsPage } from '../../src/pages/SettingsPage';
import { SettingPage } from '../../src/pages/SettingPage';
import { ScreenshotUtils } from '../../src/utils/ScreenshotUtils';
import { TestConfiguration } from '../../src/config/TestConfig';
import { SettingsTestData } from '../../src/types/global';

/**
 * Settings Page Test Suite
 * Tests the iOS Settings app navigation and Songs count verification
 */
describe('Settings App Automation Tests', () => {
  
  let settingsPage: SettingsPage;
  let settingPage: SettingPage;
  let testData: SettingsTestData;

  /**
   * Setup before all tests
   */
  before(async () => {
    console.log('🚀 Starting Settings App Test Suite...');
    
    // Initialize page objects
    settingsPage = new SettingsPage();
    settingPage = new SettingPage();
    
    // Setup test data
    testData = {
      expectedSongsCount: '0',
      deviceName: 'iPhone 15 Pro Max',
      iosVersion: '17.0'
    };
    
    // Reset screenshot counter for new test run
    ScreenshotUtils.resetCounter();
    
    console.log('✅ Test setup completed');
  });

  /**
   * Cleanup after all tests
   */
  after(async () => {
    console.log('🧹 Cleaning up after test suite...');
    
    // Clean up old screenshots (keep last 7 days)
    await ScreenshotUtils.cleanupOldScreenshots(7);
    
    console.log('✅ Test cleanup completed');
  });

  /**
   * Setup before each test
   */
  beforeEach(async () => {
    console.log('📱 Setting up individual test...');
    
    // Take initial screenshot
    await ScreenshotUtils.takeStepScreenshot('SettingPageTest', 'test_start');
  });

  /**
   * Cleanup after each test
   */
  afterEach(async function() {
    // Take screenshot on test failure
    if (this.currentTest?.state === 'failed') {
      console.log('❌ Test failed, taking failure screenshot...');
      await ScreenshotUtils.takeFailureScreenshot(this.currentTest.title);
    }
    
    console.log('📱 Individual test cleanup completed');
  });

  /**
   * Main test case: Settings App Navigation and Songs Count Verification
   */
  describe('SettingPageTest', () => {
    
    it('should launch Settings app, navigate to General > About and verify Songs count is 0', async () => {
      console.log('🎯 Starting main test: Settings app navigation and Songs count verification');
      
      // Step 1: Verify Settings app is launched and main page is displayed
      console.log('📋 Step 1: Verifying Settings app is launched...');
      await settingsPage.waitForPageLoad();
      
      const isSettingsDisplayed = await settingsPage.isSettingsPageDisplayed();
      expect(isSettingsDisplayed).toBe(true);
      console.log('✅ Settings app launched successfully');
      
      await ScreenshotUtils.takeStepScreenshot('SettingPageTest', 'settings_main_page');
      
      // Step 2: Click on General option
      console.log('📋 Step 2: Clicking on General option...');
      await settingsPage.clickGeneral();
      
      // Step 3: Verify General page is displayed
      console.log('📋 Step 3: Verifying General page is displayed...');
      await settingPage.waitForGeneralPageLoad();
      
      const isGeneralDisplayed = await settingPage.isGeneralPageDisplayed();
      expect(isGeneralDisplayed).toBe(true);
      console.log('✅ General page displayed successfully');
      
      await ScreenshotUtils.takeStepScreenshot('SettingPageTest', 'general_page');
      
      // Step 4: Click on About option
      console.log('📋 Step 4: Clicking on About option...');
      await settingPage.clickAbout();
      
      // Step 5: Verify About page is displayed
      console.log('📋 Step 5: Verifying About page is displayed...');
      await settingPage.waitForAboutPageLoad();
      
      const isAboutDisplayed = await settingPage.isAboutPageDisplayed();
      expect(isAboutDisplayed).toBe(true);
      console.log('✅ About page displayed successfully');
      
      await ScreenshotUtils.takeStepScreenshot('SettingPageTest', 'about_page');
      
      // Step 6: Get and verify Songs count
      console.log('📋 Step 6: Getting and verifying Songs count...');
      const actualSongsCount = await settingPage.getSongsCount();
      
      console.log(`🎵 Songs count retrieved: ${actualSongsCount}`);
      console.log(`🎯 Expected Songs count: ${testData.expectedSongsCount}`);
      
      // Verify Songs count matches expected value
      const isSongsCountCorrect = await settingPage.verifySongsCount(testData.expectedSongsCount);
      expect(isSongsCountCorrect).toBe(true);
      
      // Additional assertion for explicit verification
      expect(actualSongsCount).toBe(testData.expectedSongsCount);
      
      console.log('✅ Songs count verification PASSED');
      
      await ScreenshotUtils.takeStepScreenshot('SettingPageTest', 'songs_count_verified');
      
      // Step 7: Get device information for logging
      console.log('📋 Step 7: Getting device information...');
      const deviceInfo = await settingPage.getDeviceInfo();
      
      console.log('📱 Device Information:');
      console.log(`   - Name: ${deviceInfo.name}`);
      console.log(`   - iOS Version: ${deviceInfo.iosVersion}`);
      console.log(`   - Model: ${deviceInfo.modelName}`);
      
      // Step 8: Navigate back to General page
      console.log('📋 Step 8: Navigating back to General page...');
      await settingPage.goBackToGeneral();
      
      const isBackToGeneral = await settingPage.isGeneralPageDisplayed();
      expect(isBackToGeneral).toBe(true);
      console.log('✅ Successfully navigated back to General page');
      
      // Step 9: Navigate back to Settings main page
      console.log('📋 Step 9: Navigating back to Settings main page...');
      await settingPage.goBackToSettings();
      
      const isBackToSettings = await settingsPage.isSettingsPageDisplayed();
      expect(isBackToSettings).toBe(true);
      console.log('✅ Successfully navigated back to Settings main page');
      
      await ScreenshotUtils.takeStepScreenshot('SettingPageTest', 'test_completed');
      
      console.log('🎉 Test completed successfully!');
    });
  });
});
