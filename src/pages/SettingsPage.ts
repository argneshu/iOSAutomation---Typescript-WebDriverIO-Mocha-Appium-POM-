import { WaitUtils } from '../utils/WaitUtils';
import { GestureUtils } from '../utils/GestureUtils';
import { ScreenshotUtils } from '../utils/ScreenshotUtils';

/**
 * Settings Main Page Object
 * Represents the main iOS Settings app page with all the menu options
 */
export class SettingsPage {
  
  // Page elements selectors
  private readonly selectors = {
    settingsTitle: '~Settings',
    generalOption: '~General',
    appleAccountCell: '~APPLE_ACCOUNT',
    vpnOption: '~VPN',
    screenTimeOption: '~SCREEN_TIME',
    actionButtonOption: '~ACTION_BUTTON',
    accessibilityOption: '~ACCESSIBILITY',
    privacyOption: '~Privacy & Security',
    passwordsOption: '~PASSWORDS',
    safariOption: '~Safari'
  };

  /**
   * Get Settings page title element
   */
  private get settingsTitle(): Promise<WebdriverIO.Element> {
    return $(this.selectors.settingsTitle);
  }

  /**
   * Get General option element
   */
  private get generalOption(): Promise<WebdriverIO.Element> {
    return $(this.selectors.generalOption);
  }

  /**
   * Get VPN option element
   */
  private get vpnOption(): Promise<WebdriverIO.Element> {
    return $(this.selectors.vpnOption);
  }

  /**
   * Get Screen Time option element
   */
  private get screenTimeOption(): Promise<WebdriverIO.Element> {
    return $(this.selectors.screenTimeOption);
  }

  /**
   * Wait for Settings page to load
   * @param timeout - Optional timeout in milliseconds
   */
  public async waitForPageLoad(timeout?: number): Promise<void> {
    console.log('Waiting for Settings page to load...');
    const titleElement = await this.settingsTitle;
    await WaitUtils.waitForDisplayed(titleElement, timeout);
    console.log('Settings page loaded successfully');
  }

  /**
   * Verify Settings page is displayed
   * @returns Promise<boolean> - True if page is displayed
   */
  public async isSettingsPageDisplayed(): Promise<boolean> {
    try {
      const titleElement = await this.settingsTitle;
      return await titleElement.isDisplayed();
    } catch (error) {
      console.error('Settings page not displayed:', error);
      return false;
    }
  }

  /**
   * Click on General option using GestureUtils
   */
  public async clickGeneral(): Promise<void> {
    console.log('Clicking on General option...');
    
    // Take screenshot before action
    await ScreenshotUtils.takeStepScreenshot('SettingsPage', 'before_click_general');
    
    const generalElement = await this.generalOption;
    
    // Use GestureUtils for mobile-compatible click
    await GestureUtils.clickElement(generalElement);
    
    console.log('General option clicked successfully');
    
    // Take screenshot after action
    await ScreenshotUtils.takeStepScreenshot('SettingsPage', 'after_click_general');
  }

  /**
   * Click on Screen Time option using GestureUtils
   */
  public async clickScreenTime(): Promise<void> {
    console.log('Clicking on Screen Time option...');
    const screenTimeElement = await this.screenTimeOption;
    await GestureUtils.clickElement(screenTimeElement);
    console.log('Screen Time option clicked successfully');
  }

  /**
   * Click on VPN option using GestureUtils
   */
  public async clickVPN(): Promise<void> {
    console.log('Clicking on VPN option...');
    const vpnElement = await this.vpnOption;
    await GestureUtils.clickElement(vpnElement);
    console.log('VPN option clicked successfully');
  }

  /**
   * Tap on General option using GestureUtils (alternative method)
   */
  public async tapGeneral(): Promise<void> {
    console.log('Tapping on General option...');
    const generalElement = await this.generalOption;
    await GestureUtils.tapElement(generalElement);
    console.log('General option tapped successfully');
  }

  /**
   * Get text of a specific settings option
   * @param optionName - Name of the option (e.g., 'General', 'VPN')
   * @returns Promise<string> - Text of the option
   */
  public async getOptionText(optionName: string): Promise<string> {
    const selector = `~${optionName}`;
    const element = await $(selector);
    await WaitUtils.waitForDisplayed(element);
    return await element.getText();
  }

  /**
   * Check if specific option exists on the page
   * @param optionName - Name of the option to check
   * @returns Promise<boolean> - True if option exists
   */
  public async isOptionAvailable(optionName: string): Promise<boolean> {
    try {
      const selector = `~${optionName}`;
      const element = await $(selector);
      return await element.isExisting();
    } catch (error) {
      console.error(`Option ${optionName} not found:`, error);
      return false;
    }
  }

  /**
   * Scroll to find an option if not visible using GestureUtils
   * @param optionName - Name of the option to scroll to
   */
  public async scrollToOption(optionName: string): Promise<void> {
    console.log(`Scrolling to find option: ${optionName}`);
    
    const selector = `~${optionName}`;
    const element = await $(selector);
    
    try {
      // Use GestureUtils for mobile scrolling
      await GestureUtils.scrollToElement(element, 'down', 5);
      console.log(`Successfully scrolled to option: ${optionName}`);
    } catch (error) {
      console.error(`Failed to scroll to option ${optionName}:`, error);
      throw error;
    }
  }

  /**
   * Swipe down to refresh settings (if supported)
   */
  public async swipeDownToRefresh(): Promise<void> {
    console.log('Swiping down to refresh settings...');
    await GestureUtils.swipeScreen('down', 0.3);
    console.log('Swipe down to refresh completed');
  }

  /**
   * Long press on an option to see additional actions (if supported)
   * @param optionName - Name of the option to long press
   */
  public async longPressOption(optionName: string): Promise<void> {
    console.log(`Long pressing on option: ${optionName}`);
    const selector = `~${optionName}`;
    const element = await $(selector);
    await GestureUtils.longPressElement(element, 1000);
    console.log(`Long press on ${optionName} completed`);
  }
}
