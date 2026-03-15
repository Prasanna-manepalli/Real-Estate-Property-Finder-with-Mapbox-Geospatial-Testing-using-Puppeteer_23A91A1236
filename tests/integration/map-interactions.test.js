const APP_URL = process.env.APP_URL || 'http://localhost:3006';

describe('Map Interactions', () => {
  it('highlights the property card when its marker is clicked', async () => {
    await page.goto(`${APP_URL}/properties`);
    await page.waitForSelector('[data-testid="map-loaded"]');

    const firstMarker = await page.$('[data-testid^="map-marker-"]');
    const markerTestId = await page.evaluate(
      (el) => el.getAttribute('data-testid'),
      firstMarker
    );
    const id = markerTestId.replace('map-marker-', '');

    await firstMarker.click();

    await page.waitForFunction(
      (pid) => {
        const el = document.querySelector(
          `[data-testid="property-card-${pid}"]`
        );
        return !!el && el.classList.contains('property-card-highlighted');
      },
      {},
      id
    );
  });
});
