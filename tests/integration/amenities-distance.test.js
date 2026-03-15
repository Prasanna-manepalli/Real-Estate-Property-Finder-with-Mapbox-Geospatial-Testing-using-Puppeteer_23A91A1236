const APP_URL = process.env.APP_URL || 'http://localhost:3006';

describe('Nearby Amenities Distance', () => {
  it('shows correct distance for a known property-amenity pair', async () => {
    await page.goto(`${APP_URL}/property/2`);

    await page.waitForSelector('[data-testid="nearby-amenities"]');

    const text = await page.$eval(
      '[data-testid="amenity-distance-2"]',
      (el) => el.textContent
    );

    expect(text).toMatch(/0.00\s*km/);
  });
});
