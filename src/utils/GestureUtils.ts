import { TestConfiguration } from '../config/TestConfig';

/**
 * Gesture Utilities for mobile-specific interactions
 * Handles tap, click, swipe, and other mobile gestures
 */
export class GestureUtils {
  
  /**
   * Mobile-specific tap action
   * @param element - WebdriverIO element to tap
   * @param timeout - Optional timeout to wait before tap
   */
  public static async tapElement(element: WebdriverIO.Element, timeout?: number): Promise<void> {
    const waitTimeout = timeout || TestConfiguration.getTimeouts().ELEMENT_WAIT;
    
    console.log('Performing mobile tap action...');
    
    // Wait for element to be displayed
    await element.waitForDisplayed({ 
      timeout: waitTimeout,
      timeoutMsg: `Element not displayed for tap within ${waitTimeout}ms`
    });
    
    // Use mobile tap action
    await element.touchAction('tap');
    console.log('Mobile tap completed successfully');
  }

  /**
   * Safe click for mobile (alternative to tap)
   * @param element - WebdriverIO element to click
   * @param timeout - Optional timeout to wait before click
   */
  public static async clickElement(element: WebdriverIO.Element, timeout?: number): Promise<void> {
    const waitTimeout = timeout || TestConfiguration.getTimeouts().ELEMENT_WAIT;
    
    console.log('Performing mobile click action...');
    
    // Wait for element to be displayed and enabled
    await element.waitForDisplayed({ 
      timeout: waitTimeout,
      timeoutMsg: `Element not displayed for click within ${waitTimeout}ms`
    });
    
    // Additional check for enabled state (mobile-compatible way to check if clickable)
    try {
      await element.waitForEnabled({ 
        timeout: 2000,  // Shorter timeout for enabled check
        timeoutMsg: `Element not enabled within 2000ms`
      });
    } catch (error) {
      console.log('Element enabled check failed, proceeding with click anyway');
    }
    
    // Simple click (should work for mobile)
    await element.click();
    console.log('Mobile click completed successfully');
  }

  /**
   * Long press on element (mobile gesture)
   * @param element - WebdriverIO element to long press
   * @param duration - Duration of long press in milliseconds (default: 1000ms)
   * @param timeout - Optional timeout to wait before long press
   */
  public static async longPressElement(element: WebdriverIO.Element, duration: number = 1000, timeout?: number): Promise<void> {
    const waitTimeout = timeout || TestConfiguration.getTimeouts().ELEMENT_WAIT;
    
    console.log(`Performing long press for ${duration}ms...`);
    
    // Wait for element to be displayed
    await element.waitForDisplayed({ 
      timeout: waitTimeout,
      timeoutMsg: `Element not displayed for long press within ${waitTimeout}ms`
    });
    
    // Perform long press
    await element.touchAction([
      { action: 'press' },
      { action: 'wait', ms: duration },
      { action: 'release' }
    ]);
    
    console.log('Long press completed successfully');
  }

  /**
   * Double tap on element (mobile gesture)
   * @param element - WebdriverIO element to double tap
   * @param timeout - Optional timeout to wait before double tap
   */
  public static async doubleTapElement(element: WebdriverIO.Element, timeout?: number): Promise<void> {
    const waitTimeout = timeout || TestConfiguration.getTimeouts().ELEMENT_WAIT;
    
    console.log('Performing double tap...');
    
    // Wait for element to be displayed
    await element.waitForDisplayed({ 
      timeout: waitTimeout,
      timeoutMsg: `Element not displayed for double tap within ${waitTimeout}ms`
    });
    
    // Perform double tap
    await element.touchAction('tap');
    await new Promise(resolve => setTimeout(resolve, 100)); // Small delay between taps
    await element.touchAction('tap');
    
    console.log('Double tap completed successfully');
  }

  /**
   * Swipe on screen in specified direction
   * @param direction - Direction to swipe ('up', 'down', 'left', 'right')
   * @param distance - Distance to swipe (0.1 to 0.9, default: 0.5)
   */
  public static async swipeScreen(direction: 'up' | 'down' | 'left' | 'right', distance: number = 0.5): Promise<void> {
    console.log(`Performing swipe ${direction} with distance ${distance}`);
    
    const { width, height } = await browser.getWindowSize();
    const centerX = width / 2;
    const centerY = height / 2;
    const swipeDistance = Math.min(width, height) * distance;
    
    let startX = centerX;
    let startY = centerY;
    let endX = centerX;
    let endY = centerY;
    
    switch (direction) {
      case 'up':
        startY = centerY + swipeDistance / 2;
        endY = centerY - swipeDistance / 2;
        break;
      case 'down':
        startY = centerY - swipeDistance / 2;
        endY = centerY + swipeDistance / 2;
        break;
      case 'left':
        startX = centerX + swipeDistance / 2;
        endX = centerX - swipeDistance / 2;
        break;
      case 'right':
        startX = centerX - swipeDistance / 2;
        endX = centerX + swipeDistance / 2;
        break;
    }
    
    await browser.touchAction([
      { action: 'press', x: startX, y: startY },
      { action: 'wait', ms: 100 },
      { action: 'moveTo', x: endX, y: endY },
      { action: 'release' }
    ]);
    
    console.log(`Swipe ${direction} completed successfully`);
  }

  /**
   * Scroll to element (mobile-compatible)
   * @param element - WebdriverIO element to scroll to
   * @param direction - Direction to scroll ('up' or 'down')
   * @param maxScrolls - Maximum number of scroll attempts (default: 5)
   */
  public static async scrollToElement(
    element: WebdriverIO.Element, 
    direction: 'up' | 'down' = 'down', 
    maxScrolls: number = 5
  ): Promise<void> {
    console.log(`Scrolling ${direction} to find element...`);
    
    let scrollCount = 0;
    
    while (scrollCount < maxScrolls) {
      try {
        // Check if element is already visible
        if (await element.isDisplayed()) {
          console.log('Element found and is visible');
          return;
        }
      } catch (error) {
        // Element not found yet, continue scrolling
      }
      
      // Perform scroll
      await this.swipeScreen(direction, 0.3);
      scrollCount++;
      
      // Small delay between scrolls
      await new Promise(resolve => setTimeout(resolve, 500));
    }
    
    console.log(`Element not found after ${maxScrolls} scroll attempts`);
    throw new Error(`Element not found after ${maxScrolls} scroll attempts in direction: ${direction}`);
  }

  /**
   * Pinch to zoom (mobile gesture)
   * @param zoomIn - True for zoom in, false for zoom out
   * @param scale - Scale factor (default: 2 for zoom in, 0.5 for zoom out)
   */
  public static async pinchZoom(zoomIn: boolean = true, scale: number = 2): Promise<void> {
    console.log(`Performing pinch ${zoomIn ? 'zoom in' : 'zoom out'} with scale ${scale}`);
    
    const { width, height } = await browser.getWindowSize();
    const centerX = width / 2;
    const centerY = height / 2;
    
    if (zoomIn) {
      // Pinch out (zoom in)
      await browser.execute('mobile: pinch', {
        scale: scale,
        velocity: 1.0
      });
    } else {
      // Pinch in (zoom out)  
      await browser.execute('mobile: pinch', {
        scale: scale,
        velocity: -1.0
      });
    }
    
    console.log('Pinch zoom completed successfully');
  }

  /**
   * Generic sleep/wait utility
   * @param milliseconds - Time to wait in milliseconds
   */
  public static async sleep(milliseconds: number): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, milliseconds));
  }
}
