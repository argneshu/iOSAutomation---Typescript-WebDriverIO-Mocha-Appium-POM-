import * as fs from 'fs';
import * as path from 'path';
import { TestConfiguration } from '../config/TestConfig';

/**
 * Screenshot Utilities for capturing and managing screenshots during test execution
 */
export class ScreenshotUtils {
  
  private static screenshotCounter: number = 0;
  
  /**
   * Take a screenshot and save it with timestamp
   * @param testName - Name of the test for screenshot naming
   * @param stepDescription - Description of the step
   * @returns Promise<string> - Path to the saved screenshot
   */
  public static async takeScreenshot(testName: string, stepDescription: string = ''): Promise<string> {
    const config = TestConfiguration.getTestConfig();
    
    if (!config.screenshot.enabled) {
      console.log('Screenshots are disabled in configuration');
      return '';
    }

    try {
      // Ensure screenshot directory exists
      await this.ensureDirectoryExists(config.screenshot.path);
      
      // Generate unique filename
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      this.screenshotCounter++;
      const filename = `${testName}_${stepDescription}_${timestamp}_${this.screenshotCounter}.png`
        .replace(/[^a-zA-Z0-9._-]/g, '_'); // Clean filename
      
      const screenshotPath = path.join(config.screenshot.path, filename);
      
      // Take screenshot using WebdriverIO
      await browser.saveScreenshot(screenshotPath);
      
      console.log(`Screenshot saved: ${screenshotPath}`);
      return screenshotPath;
      
    } catch (error) {
      console.error('Failed to take screenshot:', error);
      return '';
    }
  }

  /**
   * Take screenshot on test failure
   * @param testName - Name of the failed test
   * @returns Promise<string> - Path to the saved screenshot
   */
  public static async takeFailureScreenshot(testName: string): Promise<string> {
    return await this.takeScreenshot(testName, 'FAILURE');
  }

  /**
   * Take screenshot at specific test step
   * @param testName - Name of the test
   * @param stepName - Name of the step
   * @returns Promise<string> - Path to the saved screenshot
   */
  public static async takeStepScreenshot(testName: string, stepName: string): Promise<string> {
    return await this.takeScreenshot(testName, `step_${stepName}`);
  }

  /**
   * Ensure directory exists, create if it doesn't
   * @param dirPath - Directory path to create
   */
  private static async ensureDirectoryExists(dirPath: string): Promise<void> {
    try {
      if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
        console.log(`Created screenshot directory: ${dirPath}`);
      }
    } catch (error) {
      console.error(`Failed to create directory ${dirPath}:`, error);
      throw error;
    }
  }

  /**
   * Clean up old screenshots (older than specified days)
   * @param days - Number of days to keep screenshots
   */
  public static async cleanupOldScreenshots(days: number = 7): Promise<void> {
    const config = TestConfiguration.getTestConfig();
    const screenshotDir = config.screenshot.path;
    
    if (!fs.existsSync(screenshotDir)) {
      return;
    }

    try {
      const files = fs.readdirSync(screenshotDir);
      const cutoffDate = new Date();
      cutoffDate.setDate(cutoffDate.getDate() - days);

      let deletedCount = 0;
      
      for (const file of files) {
        if (file.endsWith('.png')) {
          const filePath = path.join(screenshotDir, file);
          const stats = fs.statSync(filePath);
          
          if (stats.mtime < cutoffDate) {
            fs.unlinkSync(filePath);
            deletedCount++;
          }
        }
      }
      
      console.log(`Cleaned up ${deletedCount} old screenshots older than ${days} days`);
      
    } catch (error) {
      console.error('Failed to cleanup old screenshots:', error);
    }
  }

  /**
   * Reset screenshot counter (useful for new test runs)
   */
  public static resetCounter(): void {
    this.screenshotCounter = 0;
  }
}
