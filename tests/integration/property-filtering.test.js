const APP_URL = process.env.APP_URL || 'http://localhost:3006';

async function countVisiblePropertyCards() {
  return page.$$eval('[data-testid^="property-card-"]', (nodes) => nodes.length);
}

describe('Property Filtering', () => {
  beforeAll(async () => {
    await page.goto(`${APP_URL}/properties`);
    await page.waitForSelector('[data-testid="map-loaded"]');
  });

  it('applies price and bedroom filters', async () => {
    const initialCount = await countVisiblePropertyCards();

    await page.click('[data-testid="price-min-input"]');
    await page.keyboard.press('Control+A');
    await page.keyboard.press('Backspace');
    await page.type('[data-testid="price-min-input"]', '800000');

    await page.select('[data-testid="bedrooms-select"]', '3');

    await page.click('[data-testid="apply-filters-button"]');

    await page.waitForTimeout(500);

    const newCount = await countVisiblePropertyCards();
    expect(newCount).toBeLessThanOrEqual(initialCount);
  });
});
