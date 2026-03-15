const APP_URL = process.env.APP_URL || 'http://localhost:3006';

async function countVisiblePropertyCards() {
  return page.$$eval('[data-testid^="property-card-"]', (nodes) => nodes.length);
}

describe('Geospatial Search', () => {
  beforeAll(async () => {
    await page.goto(`${APP_URL}/properties`);
    await page.waitForSelector('[data-testid="map-loaded"]');
  });

  it('filters properties by radius from map center', async () => {
    await page.evaluate(() => {
      if (window.mapboxMap) {
        window.mapboxMap.setCenter([-122.4194, 37.7749]);
      }
    });

    const initialCount = await countVisiblePropertyCards();

    await page.focus('[data-testid="search-radius-slider"]');
    await page.$eval('[data-testid="search-radius-slider"]', (el) => {
      el.value = 5;
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    });

    await page.click('[data-testid="apply-filters-button"]');

    await page.waitForTimeout(500);

    const newCount = await countVisiblePropertyCards();
    expect(newCount).toBeLessThanOrEqual(initialCount);
  });

  it('filters properties inside a drawn polygon boundary', async () => {
    const mapHandle = await page.$('#map');
    const box = await mapHandle.boundingBox();

    await page.click('[data-testid="draw-boundary-button"]');

    const startX = box.x + box.width * 0.3;
    const startY = box.y + box.height * 0.3;
    const midX = box.x + box.width * 0.7;
    const midY = box.y + box.height * 0.7;

    await page.mouse.move(startX, startY);
    await page.mouse.down();
    await page.mouse.move(midX, startY);
    await page.mouse.move(midX, midY);
    await page.mouse.move(startX, midY);
    await page.mouse.move(startX, startY);
    await page.mouse.up();

    await page.waitForSelector('[data-testid="boundary-active"]', {
      timeout: 15000
    });

    const countWithin = await countVisiblePropertyCards();
    expect(countWithin).toBeGreaterThan(0);
  });
});
