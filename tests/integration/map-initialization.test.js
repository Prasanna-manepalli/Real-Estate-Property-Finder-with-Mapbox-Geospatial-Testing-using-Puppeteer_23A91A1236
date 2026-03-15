const APP_URL = process.env.APP_URL || 'http://localhost:3006';

describe('Map Initialization', () => {
  it('should load the properties map and markers', async () => {
    await page.goto(`${APP_URL}/properties`);
    await page.waitForSelector('[data-testid="map-loaded"]');

    const markers = await page.$$('[data-testid^="map-marker-"]');
    expect(markers.length).toBeGreaterThan(0);
  });
});
