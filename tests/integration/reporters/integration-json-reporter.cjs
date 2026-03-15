const fs = require('fs');
const path = require('path');

class IntegrationJsonReporter {
  onRunComplete(_, results) {
    const outDir = path.resolve(__dirname, '../../../test-results');
    if (!fs.existsSync(outDir)) {
      fs.mkdirSync(outDir, { recursive: true });
    }

    const integrationReport = {
      numTotalTests: results.numTotalTests,
      numPassedTests: results.numPassedTests,
      numFailedTests: results.numFailedTests,
      testResults: results.testResults.map((tr) => ({
        testFilePath: tr.testFilePath,
        numPassingTests: tr.numPassingTests,
        numFailingTests: tr.numFailingTests,
        status: tr.numFailingTests > 0 ? 'failed' : 'passed',
        assertionResults: tr.testResults.map((r) => ({
          fullName: r.fullName,
          status: r.status
        }))
      }))
    };

    fs.writeFileSync(
      path.join(outDir, 'integration-report.json'),
      JSON.stringify(integrationReport, null, 2),
      'utf8'
    );

    const geoFiles = results.testResults.filter((tr) =>
      /geospatial-search|map-interactions|location-autocomplete/.test(tr.testFilePath)
    );

    const geoSummary = {
      numTotalTests: geoFiles.reduce((sum, tr) => sum + tr.testResults.length, 0),
      numPassedTests: geoFiles.reduce((sum, tr) => sum + tr.numPassingTests, 0),
      numFailedTests: geoFiles.reduce((sum, tr) => sum + tr.numFailingTests, 0)
    };

    fs.writeFileSync(
      path.join(outDir, 'geospatial-test-summary.json'),
      JSON.stringify(geoSummary, null, 2),
      'utf8'
    );
  }

  async onTestResult(test, testResult) {
    if (testResult.numFailingTests === 0 || !global.page) return;

    try {
      const screenshotsDir = path.resolve(
        __dirname,
        '../../../test-results/screenshots'
      );
      if (!fs.existsSync(screenshotsDir)) {
        fs.mkdirSync(screenshotsDir, { recursive: true });
      }
      const fileSafeName = path
        .basename(test.path)
        .replace(/[^a-zA-Z0-9_.-]/g, '_');
      const screenshotPath = path.join(
        screenshotsDir,
        `${fileSafeName}.png`
      );
      await global.page.screenshot({ path: screenshotPath, fullPage: true });
    } catch (e) {
      // Ignore screenshot errors
    }
  }
}

module.exports = IntegrationJsonReporter;
