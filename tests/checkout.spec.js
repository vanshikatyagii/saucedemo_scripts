import { test } from '@playwright/test';
import InventoryPage from '../pages/inventoryPage';
import CartPage from '../pages/CartPage';
import CheckoutPage from '../pages/CheckoutPage';

test.beforeEach(async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  const inventory = new InventoryPage(page);
  await inventory.addItemToCart();
  await page.locator('.shopping_cart_link').click();

  const cart = new CartPage(page);
  await cart.verifyCheckoutButton();
});

test('placeholders-visible', async ({ page }) => {
  const checkout = new CheckoutPage(page);
  await checkout.verifyPlaceholders();
});

test('continue-button-validation', async ({ page }) => {
  const checkout = new CheckoutPage(page);
  await checkout.verifyContinueDisabled();
  await checkout.fillUserDetails('Vanshika', 'Tyagi', '560001');
  await checkout.clickContinue();
});

test('cancel-button-works', async ({ page }) => {
  const checkout = new CheckoutPage(page);
  await checkout.clickCancel();
});

test('summary-and-total-visible', async ({ page }) => {
  const checkout = new CheckoutPage(page);
  await checkout.fillUserDetails('Vanshika', 'Tyagi', '560001');
  await checkout.clickContinue();
  await checkout.verifySummaryInfoVisible();
});

test('finish-button-completes-order', async ({ page }) => {
  const checkout = new CheckoutPage(page);
  await checkout.fillUserDetails('Vanshika', 'Tyagi', '560001');
  await checkout.clickContinue();
  await checkout.clickFinish();
  await checkout.verifyThankYouPage();
});

test('back-home-button-works', async ({ page }) => {
  const checkout = new CheckoutPage(page);
  await checkout.fillUserDetails('Vanshika', 'Tyagi', '560001');
  await checkout.clickContinue();
  await checkout.clickFinish();
  await checkout.clickBackHome();
});

test('refresh-during-checkout', async ({ page }) => {
  const checkout = new CheckoutPage(page);
  await checkout.fillUserDetails('Vanshika', 'Tyagi', '560001');
  await page.reload();
  await checkout.fillUserDetails('Vanshika', 'Tyagi', '560001');
  await checkout.clickContinue();
});

test('session-persistence-after-logout-login', async ({ page }) => {
  await page.locator('#react-burger-menu-btn').click();
  await page.locator('#logout_sidebar_link').click();
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page.locator('.shopping_cart_badge')).toBeVisible();
});

test('social-links-visible', async ({ page }) => {
  const checkout = new CheckoutPage(page);
  await checkout.verifySocialLinks();
});
