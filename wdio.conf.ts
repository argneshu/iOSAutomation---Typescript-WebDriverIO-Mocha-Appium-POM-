import type { Options } from '@wdio/types';
import { TestConfiguration } from './src/config/TestConfig';
import { IOSCapabilities } from './src/types/global';

/**
 * WebdriverIO Configuration for Settings App Automation
 * TypeScript + Appium + WebdriverIO + Mocha framework configuration
 */
const config: Options.Testrunner = {
  //
  // ====================
  // Runner Configuration
  // ====================
  runner: 'local',
  
  //
  // ============
  // Specs & Suites
  // ============
  specs: [
    './test/specs/**/*.ts'
  ],
  
  exclude: [
    // Exclude any files if needed
  ],
  
  suites: {
    settings: [
      './test/specs/SettingPageTest.ts'
    ]
  },
  
  //
  // ============
  // Capabilities
  // ============
  maxInstances: 1,
  capabilities: [TestConfiguration.getIOSCapabilities()],
  
  //
  // ===================
  // Test Configurations
  // ===================
  logLevel: 'info',
  bail: 0,
  baseUrl: '',
  waitforTimeout: TestConfiguration.getTimeouts().ELEMENT_WAIT,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 3,
  
  //
  // =================
  // Services & Ports
  // =================
  services: [
    ['appium', {
      command: 'appium',
      args: {
        address: 'localhost',
        port: 4723,
        basePath: '/',
        relaxedSecurity: true
      },
      logPath: './logs/'
    }]
  ],
  port: 4723,
  path: '/',
  
  //
  // ==================
  // Framework & Reporter - WITH ALLURE
  // ==================
  framework: 'mocha',
  reporters: [
    'spec',
    ['allure', {
      outputDir: 'allure-results',
      disableWebdriverStepsReporting: true,
      disableWebdriverScreenshotsReporting: false,
      useCucumberStepReporter: false,
      disableMochaHooks: false
    }]
  ],
  
  //
  // =============
  // Mocha Options
  // =============
  mochaOpts: {
    ui: 'bdd',
    timeout: TestConfiguration.getTimeouts().PAGE_LOAD
  },
  
  //
  // =====
  // Hooks
  // =====
  
  onPrepare: function(config: any, capabilities: any) {
    console.log('🚀 Starting WebdriverIO test execution...');
    console.log('🔧 Appium service will automatically start Appium server');
    
    const capsArray = Array.isArray(capabilities) ? capabilities : [capabilities];
    const firstCap = capsArray[0] as IOSCapabilities;
    
    if (firstCap) {
      console.log('📱 Target Device:', firstCap['appium:deviceName'] || 'Unknown');
      console.log('🔧 iOS Version:', firstCap['appium:platformVersion'] || 'Unknown');
      console.log('📱 Bundle ID:', firstCap['appium:bundleId'] || 'Unknown');
    }
  },

  onComplete: function(exitCode: number, config: any, capabilities: any, results: any) {
    console.log('✅ Test execution completed');
    console.log('🔧 Appium service will automatically stop Appium server');
    console.log('📊 Exit Code:', exitCode);
    console.log('📈 Test Results Summary:');
    
    const passed = results?.passed || 0;
    const failed = results?.failed || 0;
    
    console.log(`   - Total Tests: ${passed + failed}`);
    console.log(`   - Passed: ${passed}`);
    console.log(`   - Failed: ${failed}`);
    
    // Allure report info
    console.log('📊 Allure results saved to: ./allure-results/');
    console.log('💡 To view report: npm run allure:generate && npm run allure:open');
  },

  beforeSession: function(config: any, capabilities: any, specs: string[], cid: string) {
    console.log('📱 Setting up Appium session...');
    console.log(`🔧 Worker ID: ${cid}`);
    console.log('🎯 Test Specs to run:', specs);
  },

  before: function(capabilities: any, specs: string[], browser: any) {
    console.log('🔧 Configuring test environment...');
    
    const timeouts = TestConfiguration.getTimeouts();
    browser.setTimeout({
      'implicit': timeouts.IMPLICIT_WAIT,
      'pageLoad': timeouts.PAGE_LOAD,
      'script': timeouts.PAGE_LOAD
    });
    
    console.log('⏱️  Timeouts configured:');
    console.log(`   - Implicit Wait: ${timeouts.IMPLICIT_WAIT}ms`);
    console.log(`   - Page Load: ${timeouts.PAGE_LOAD}ms`);
    console.log(`   - Element Wait: ${timeouts.ELEMENT_WAIT}ms`);
  },

  beforeTest: function(test: any, context: any) {
    console.log(`\n🧪 Starting Test: ${test.title || 'Unknown Test'}`);
  },

  afterTest: function(test: any, context: any, result: any) {
    const status = result.passed ? '✅ PASSED' : '❌ FAILED';
    console.log(`\n${status}: ${test.title || 'Unknown Test'}`);
    console.log(`⏱️  Duration: ${result.duration}ms`);
    
    if (result.error) {
      console.log('❌ Error Details:', result.error.message);
    }
  },

  afterSession: function(config: any, capabilities: any, specs: string[]) {
    console.log('🔚 Appium session ended');
  }
};

export { config };
