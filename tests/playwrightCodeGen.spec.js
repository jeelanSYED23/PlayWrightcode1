import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.flipkart.com/');
  await page.getByRole('link', { name: 'Minutes', exact: true }).click();
  await page.locator('.jCH_7O').click();
  await page.locator('.jCH_7O').click();
  await page.getByRole('button', { name: '✕' }).click();
  await page.getByRole('link', { name: 'Mobiles & Tablets' }).click();
  await page.getByText('TVs & Appliances').click();
  await page.getByText('TVs & Appliances').click();
  await page.getByRole('link', { name: 'realme', exact: true }).click();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'realme 108 cm (43 inch) Full HD LED Smart Android TV with Android 11 Add to' }).click();
  const page1 = await page1Promise;
  await page1.getByText('Men', { exact: true }).click();
  await page1.getByText('₹').first().click();
  await page1.getByRole('heading').getByText('realme 108 cm (43 inch) Full').click();
  await page1.getByRole('button', { name: 'Add to cart' }).click();
  await page1.getByRole('button', { name: 'Place Order' }).click();
  await page1.getByText('Enter Email/Mobile numberBy').click();
  await page1.getByRole('textbox').click();
  await page1.getByRole('textbox').fill('6304376978');
  await page1.getByRole('button', { name: 'CONTINUE' }).click();
  await page1.locator('div').nth(5).click();
  await expect(page1.getByRole('button')).toContainText('Login');
});