import { TestConfiguration } from '../config/TestConfig';

/**
 * Wait Utilities for handling different wait strategies
 * Focused on waiting for element states, not gestures
 */
export class WaitUtils {
  
  /**
   * Wait for element to be displayed
   * @param element - WebdriverIO element
   * @param timeout - Optional timeout, defaults to config timeout
   */
  public static async waitForDisplayed(element: WebdriverIO.Element, timeout?: number): Promise<void> {
    const waitTimeout = timeout || TestConfiguration.getTimeouts().ELEMENT_WAIT;
    await element.waitForDisplayed({ 
      timeout: waitTimeout,
      timeoutMsg: `Element not displayed within ${waitTimeout}ms`
    });
  }

  /**
   * Wait for element to be clickable (mobile compatible)
   * For mobile, we just wait for displayed and enabled
   * @param element - WebdriverIO element
   * @param timeout - Optional timeout
   */
  public static async waitForClickable(element: WebdriverIO.Element, timeout?: number): Promise<void> {
    const waitTimeout = timeout || TestConfiguration.getTimeouts().ELEMENT_WAIT;
    
    // For mobile, wait for displayed first
    await element.waitForDisplayed({ 
      timeout: waitTimeout,
      timeoutMsg: `Element not displayed within ${waitTimeout}ms`
    });
    
    // Then wait for enabled (mobile compatible way to check if clickable)
    await element.waitForEnabled({ 
      timeout: waitTimeout,
      timeoutMsg: `Element not enabled/clickable within ${waitTimeout}ms`
    });
  }

  /**
   * Wait for element to exist
   * @param element - WebdriverIO element
   * @param timeout - Optional timeout
   */
  public static async waitForExist(element: WebdriverIO.Element, timeout?: number): Promise<void> {
    const waitTimeout = timeout || TestConfiguration.getTimeouts().ELEMENT_WAIT;
    await element.waitForExist({ 
      timeout: waitTimeout,
      timeoutMsg: `Element does not exist within ${waitTimeout}ms`
    });
  }

  /**
   * Wait for element to be enabled
   * @param element - WebdriverIO element
   * @param timeout - Optional timeout
   */
  public static async waitForEnabled(element: WebdriverIO.Element, timeout?: number): Promise<void> {
    const waitTimeout = timeout || TestConfiguration.getTimeouts().ELEMENT_WAIT;
    await element.waitForEnabled({ 
      timeout: waitTimeout,
      timeoutMsg: `Element not enabled within ${waitTimeout}ms`
    });
  }

  /**
   * Generic sleep/wait
   * @param milliseconds - Time to wait in milliseconds
   */
  public static async sleep(milliseconds: number): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, milliseconds));
  }

  /**
   * Wait for text to appear in element
   * @param element - WebdriverIO element
   * @param expectedText - Text to wait for
   * @param timeout - Optional timeout
   */
  public static async waitForText(element: WebdriverIO.Element, expectedText: string, timeout?: number): Promise<void> {
    const waitTimeout = timeout || TestConfiguration.getTimeouts().ELEMENT_WAIT;
    const startTime = Date.now();
    
    while (Date.now() - startTime < waitTimeout) {
      try {
        const actualText = await element.getText();
        if (actualText === expectedText) {
          return;
        }
      } catch (error) {
        // Element might not be available yet
      }
      await this.sleep(500);
    }
    
    throw new Error(`Expected text '${expectedText}' not found within ${waitTimeout}ms`);
  }

  /**
   * Wait for element to disappear
   * @param element - WebdriverIO element
   * @param timeout - Optional timeout
   */
  public static async waitForNotDisplayed(element: WebdriverIO.Element, timeout?: number): Promise<void> {
    const waitTimeout = timeout || TestConfiguration.getTimeouts().ELEMENT_WAIT;
    await element.waitForDisplayed({ 
      timeout: waitTimeout,
      reverse: true,
      timeoutMsg: `Element still displayed after ${waitTimeout}ms`
    });
  }

  /**
   * Wait for element to not exist
   * @param element - WebdriverIO element
   * @param timeout - Optional timeout
   */
  public static async waitForNotExist(element: WebdriverIO.Element, timeout?: number): Promise<void> {
    const waitTimeout = timeout || TestConfiguration.getTimeouts().ELEMENT_WAIT;
    await element.waitForExist({ 
      timeout: waitTimeout,
      reverse: true,
      timeoutMsg: `Element still exists after ${waitTimeout}ms`
    });
  }
}
