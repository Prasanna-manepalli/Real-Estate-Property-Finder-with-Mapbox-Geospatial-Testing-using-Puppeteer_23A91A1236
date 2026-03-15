const APP_URL = process.env.APP_URL || 'http://localhost:3006';

async function waitForProperties() {
  await page.waitForSelector('[data-testid^="property-card-"]');
}

describe('Saved Searches', () => {
  it('saves and loads search criteria including map state', async () => {
    await page.goto(`${APP_URL}/properties`);
    await page.waitForSelector('[data-testid="map-loaded"]');
    await waitForProperties();

    await page.type('[data-testid="price-min-input"]', '700000');
    await page.select('[data-testid="bedrooms-select"]', '2');

    await page.evaluate(() => {
      if (window.mapboxMap) {
        window.mapboxMap.setCenter([-118.2437, 34.0522]);
      }
    });

    await page.click('[data-testid="save-search-button"]');

    await page.goto(`${APP_URL}/saved-searches`);

    await page.waitForSelector('[data-testid^="saved-search-"]');

    await page.click('[data-testid="load-search-1"]');

    await page.waitForSelector('[data-testid="properties-container"]');

    const priceMinValue = await page.$eval(
      '[data-testid="price-min-input"]',
      (el) => el.value
    );
    expect(priceMinValue).toBe('700000');

    const bedroomsValue = await page.$eval(
      '[data-testid="bedrooms-select"]',
      (el) => el.value
    );
    expect(bedroomsValue).toBe('2');

    const mapCenter = await page.evaluate(() => {
      const center = window.mapboxMap.getCenter();
      return { lng: center.lng, lat: center.lat };
    });

    expect(mapCenter.lng).toBeCloseTo(-118.2437, 2);
    expect(mapCenter.lat).toBeCloseTo(34.0522, 2);
  });
});
