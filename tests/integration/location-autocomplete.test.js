const APP_URL = process.env.APP_URL || 'http://localhost:3006';

describe('Location Autocomplete', () => {
  it('should center the map when an autocomplete suggestion is selected', async () => {
    await page.goto(`${APP_URL}/properties`);
    await page.waitForSelector('[data-testid="map-loaded"]');

    await page.type('[data-testid="location-autocomplete"]', 'San Francisco');

    await page.waitForFunction(
      () =>
        document.querySelector('[data-testid^="autocomplete-suggestion-"]'),
      { timeout: 15000 }
    );

    await page.click('[data-testid="autocomplete-suggestion-0"]');

    const mapCenter = await page.evaluate(() => {
      const center = window.mapboxMap.getCenter();
      return { lng: center.lng, lat: center.lat };
    });

    expect(mapCenter.lng).toBeCloseTo(-122.4194, 2);
    expect(mapCenter.lat).toBeCloseTo(37.7749, 2);
  });
});
