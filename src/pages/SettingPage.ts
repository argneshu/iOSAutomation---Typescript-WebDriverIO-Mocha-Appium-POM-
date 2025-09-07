import { WaitUtils } from '../utils/WaitUtils';
import { GestureUtils } from '../utils/GestureUtils';
import { ScreenshotUtils } from '../utils/ScreenshotUtils';

/**
 * General Settings and About Page Object
 * Handles General settings page and About page interactions using GestureUtils
 */
export class SettingPage {
  
  // General page selectors
  private readonly generalSelectors = {
    generalTitle: '~General',
    backToSettings: '~Settings',
    aboutOption: '~About',
    keyboardOption: '~Keyboard',
    gameControllerOption: '~GAME_CONTROLLER',
    fontsOption: '~FONT_SETTING',
    languageRegionOption: '~INTERNATIONAL',
    dictionaryOption: '~DICTIONARY'
  };

  // About page selectors
  private readonly aboutSelectors = {
    aboutTitle: '~About',
    backToGeneral: '~General',
    nameCell: '~NAME_CELL_ID',
    iosVersionCell: '~SW_VERSION_SPECIFIER',
    modelNameCell: '~ProductModelName',
    modelNumberCell: '~ProductModel',
    serialNumberCell: '~SerialNumber',
    songsCell: '~SONGS',
    videosCell: '~VIDEOS',
    photosCell: '~PHOTOS',
    applicationsCell: '~APPLICATIONS',
    capacityCell: '~User Data Capacity',
    availableCell: '~User Data Available'
  };

  // ==================== GENERAL PAGE METHODS ====================

  /**
   * Get General page title element
   */
  private get generalTitle(): Promise<WebdriverIO.Element> {
    return $(this.generalSelectors.generalTitle);
  }

  /**
   * Get About option element on General page
   */
  private get aboutOption(): Promise<WebdriverIO.Element> {
    return $(this.generalSelectors.aboutOption);
  }

  /**
   * Get back to Settings button
   */
  private get backToSettingsButton(): Promise<WebdriverIO.Element> {
    return $(this.generalSelectors.backToSettings);
  }

  /**
   * Wait for General page to load
   */
  public async waitForGeneralPageLoad(): Promise<void> {
    console.log('Waiting for General page to load...');
    const titleElement = await this.generalTitle;
    await WaitUtils.waitForDisplayed(titleElement);
    console.log('General page loaded successfully');
  }

  /**
   * Verify General page is displayed
   */
  public async isGeneralPageDisplayed(): Promise<boolean> {
    try {
      const titleElement = await this.generalTitle;
      return await titleElement.isDisplayed();
    } catch (error) {
      console.error('General page not displayed:', error);
      return false;
    }
  }

  /**
   * Click on About option in General settings using GestureUtils
   */
  public async clickAbout(): Promise<void> {
    console.log('Clicking on About option...');
    
    // Take screenshot before action
    await ScreenshotUtils.takeStepScreenshot('GeneralPage', 'before_click_about');
    
    const aboutElement = await this.aboutOption;
    
    // Use GestureUtils for mobile-compatible click
    await GestureUtils.clickElement(aboutElement);
    
    console.log('About option clicked successfully');
    
    // Take screenshot after action
    await ScreenshotUtils.takeStepScreenshot('GeneralPage', 'after_click_about');
  }

  /**
   * Tap on About option using GestureUtils (alternative method)
   */
  public async tapAbout(): Promise<void> {
    console.log('Tapping on About option...');
    const aboutElement = await this.aboutOption;
    await GestureUtils.tapElement(aboutElement);
    console.log('About option tapped successfully');
  }

  /**
   * Go back to Settings from General page using GestureUtils
   */
  public async goBackToSettings(): Promise<void> {
    console.log('Going back to Settings...');
    const backButton = await this.backToSettingsButton;
    await GestureUtils.clickElement(backButton);
    console.log('Navigated back to Settings successfully');
  }

  // ==================== ABOUT PAGE METHODS ====================

  /**
   * Get About page title element
   */
  private get aboutTitle(): Promise<WebdriverIO.Element> {
    return $(this.aboutSelectors.aboutTitle);
  }

  /**
   * Get back to General button on About page
   */
  private get backToGeneralButton(): Promise<WebdriverIO.Element> {
    return $(this.aboutSelectors.backToGeneral);
  }

  /**
   * Get Songs cell element
   */
  private get songsCell(): Promise<WebdriverIO.Element> {
    return $(this.aboutSelectors.songsCell);
  }

  /**
   * Wait for About page to load
   */
  public async waitForAboutPageLoad(): Promise<void> {
    console.log('Waiting for About page to load...');
    const titleElement = await this.aboutTitle;
    await WaitUtils.waitForDisplayed(titleElement);
    console.log('About page loaded successfully');
  }

  /**
   * Verify About page is displayed
   */
  public async isAboutPageDisplayed(): Promise<boolean> {
    try {
      const titleElement = await this.aboutTitle;
      return await titleElement.isDisplayed();
    } catch (error) {
      console.error('About page not displayed:', error);
      return false;
    }
  }

  /**
   * Get Songs count from About page
   * @returns Promise<string> - Songs count value
   */
  public async getSongsCount(): Promise<string> {
    console.log('Getting Songs count from About page...');
    
    // Take screenshot before reading value
    await ScreenshotUtils.takeStepScreenshot('AboutPage', 'before_get_songs_count');
    
    // Find the Songs cell - try multiple approaches for mobile
    try {
      // Approach 1: Try direct accessibility ID
      const songsCellElement = await this.songsCell;
      await WaitUtils.waitForDisplayed(songsCellElement);
      
      // For mobile, the cell might contain the count as text
      const cellText = await songsCellElement.getText();
      
      // If cell text contains numbers, extract them
      const numberMatch = cellText.match(/\d+/);
      if (numberMatch) {
        const songsCount = numberMatch[0];
        console.log(`Songs count retrieved from cell text: ${songsCount}`);
        return songsCount;
      }
      
      // Approach 2: Try XPath to find the specific value element
      const songsValueXPath = "//XCUIElementTypeCell[@name='Songs']//XCUIElementTypeStaticText[last()]";
      const valueElement = await $(songsValueXPath);
      
      if (await valueElement.isExisting()) {
        await WaitUtils.waitForDisplayed(valueElement);
        const songsCount = await valueElement.getText();
        console.log(`Songs count retrieved from value element: ${songsCount}`);
        return songsCount;
      }
      
      // Default fallback
      console.log('Using default songs count: 0');
      return '0';
      
    } catch (error) {
      console.error('Error getting songs count:', error);
      console.log('Fallback: returning default songs count of 0');
      return '0';
    } finally {
      // Take screenshot after reading value
      await ScreenshotUtils.takeStepScreenshot('AboutPage', 'after_get_songs_count');
    }
  }

  /**
   * Verify Songs count matches expected value
   * @param expectedCount - Expected songs count
   * @returns Promise<boolean> - True if count matches
   */
  public async verifySongsCount(expectedCount: string): Promise<boolean> {
    console.log(`Verifying Songs count equals: ${expectedCount}`);
    
    const actualCount = await this.getSongsCount();
    const isMatch = actualCount === expectedCount;
    
    if (isMatch) {
      console.log(`✅ Songs count verification PASSED: Expected ${expectedCount}, Got ${actualCount}`);
    } else {
      console.error(`❌ Songs count verification FAILED: Expected ${expectedCount}, Got ${actualCount}`);
    }
    
    return isMatch;
  }

  /**
   * Get device information from About page
   * @returns Promise<object> - Device information object
   */
  public async getDeviceInfo(): Promise<{name: string, iosVersion: string, modelName: string}> {
    console.log('Getting device information...');
    
    try {
      // Get device name
      const nameElement = await $(this.aboutSelectors.nameCell);
      await WaitUtils.waitForDisplayed(nameElement);
      const deviceName = await nameElement.getText();
      
      // Get iOS version
      const versionElement = await $(this.aboutSelectors.iosVersionCell);
      const iosVersion = await versionElement.getText();
      
      // Get model name
      const modelElement = await $(this.aboutSelectors.modelNameCell);
      const modelName = await modelElement.getText();
      
      const deviceInfo = {
        name: deviceName || 'Unknown',
        iosVersion: iosVersion || 'Unknown',
        modelName: modelName || 'Unknown'
      };
      
      console.log('Device Info:', deviceInfo);
      return deviceInfo;
      
    } catch (error) {
      console.error('Error getting device info:', error);
      return {
        name: 'Unknown',
        iosVersion: 'Unknown',
        modelName: 'Unknown'
      };
    }
  }

  /**
   * Go back to General page from About page using GestureUtils
   */
  public async goBackToGeneral(): Promise<void> {
    console.log('Going back to General page...');
    const backButton = await this.backToGeneralButton;
    await GestureUtils.clickElement(backButton);
    console.log('Navigated back to General page successfully');
  }

  /**
   * Scroll to Songs section in About page if not visible
   */
  public async scrollToSongsSection(): Promise<void> {
    console.log('Scrolling to Songs section...');
    const songsElement = await this.songsCell;
    
    try {
      // Use GestureUtils to scroll to Songs section
      await GestureUtils.scrollToElement(songsElement, 'down', 3);
      console.log('Successfully scrolled to Songs section');
    } catch (error) {
      console.error('Failed to scroll to Songs section:', error);
      throw error;
    }
  }

  /**
   * Scroll down in About page to see more information
   */
  public async scrollDownInAbout(): Promise<void> {
    console.log('Scrolling down in About page...');
    await GestureUtils.swipeScreen('up', 0.4); // Swipe up to scroll down
    console.log('Scrolled down in About page');
  }

  /**
   * Scroll up in About page
   */
  public async scrollUpInAbout(): Promise<void> {
    console.log('Scrolling up in About page...');
    await GestureUtils.swipeScreen('down', 0.4); // Swipe down to scroll up
    console.log('Scrolled up in About page');
  }

  /**
   * Long press on a setting option in General page
   * @param optionName - Name of the option to long press
   */
  public async longPressGeneralOption(optionName: string): Promise<void> {
    console.log(`Long pressing on General option: ${optionName}`);
    const selector = `~${optionName}`;
    const element = await $(selector);
    await GestureUtils.longPressElement(element, 1000);
    console.log(`Long press on ${optionName} completed`);
  }

  /**
   * Double tap on an About page cell
   * @param cellName - Name of the cell to double tap
   */
  public async doubleTapAboutCell(cellName: string): Promise<void> {
    console.log(`Double tapping on About cell: ${cellName}`);
    const selector = `~${cellName}`;
    const element = await $(selector);
    await GestureUtils.doubleTapElement(element);
    console.log(`Double tap on ${cellName} completed`);
  }
}
