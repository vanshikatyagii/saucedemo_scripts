import { test } from '@playwright/test';
import InventoryPage from '../pages/inventoryPage';

test.beforeEach(async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
});

test('Logo-visible', async ({ page }) => {
  const inventory = new InventoryPage(page);
  await inventory.verifyLogoVisible();
});

test('menu-visible-clickable', async ({ page }) => {
  const inventory = new InventoryPage(page);
  await inventory.openMenu();
});

test('menu-opens-submenu', async ({ page }) => {
  const inventory = new InventoryPage(page);
  await inventory.openMenu();
});

test('menu-close-works', async ({ page }) => {
  const inventory = new InventoryPage(page);
  await inventory.openMenu();
  await inventory.closeMenu();
});

test('all-items-option', async ({ page }) => {
  const inventory = new InventoryPage(page);
  await inventory.openMenu();
  await inventory.clickMenuOption('#inventory_sidebar_link');
});

test('logout-works', async ({ page }) => {
  const inventory = new InventoryPage(page);
  await inventory.openMenu();
  await inventory.clickMenuOption('#logout_sidebar_link');
});

test('reset-app-state', async ({ page }) => {
  const inventory = new InventoryPage(page);
  await inventory.openMenu();
  await inventory.clickMenuOption('#reset_sidebar_link');
});

test('filter-visible', async ({ page }) => {
  const inventory = new InventoryPage(page);
  await inventory.verifyFilterVisible();
});

test('sort-name-a-z', async ({ page }) => {
  const inventory = new InventoryPage(page);
  await inventory.sort('az');
});

test('sort-name-z-a', async ({ page }) => {
  const inventory = new InventoryPage(page);
  await inventory.sort('za');
});

test('sort-price-lowHigh', async ({ page }) => {
  const inventory = new InventoryPage(page);
  await inventory.sort('lohi');
});

test('sort-price-highLow', async ({ page }) => {
  const inventory = new InventoryPage(page);
  await inventory.sort('hilo');
});

test('add-to-cart', async ({ page }) => {
  const inventory = new InventoryPage(page);
  await inventory.addItemToCart();
});

test('remove-from-cart', async ({ page }) => {
  const inventory = new InventoryPage(page);
  await inventory.addItemToCart();
  await inventory.removeItemFromCart();
});

test('product-open-name', async ({ page }) => {
  const inventory = new InventoryPage(page);
  await inventory.openProductByName();
});

test('product-open-image', async ({ page }) => {
  const inventory = new InventoryPage(page);
  await inventory.openProductByImage();
});

test('back-button', async ({ page }) => {
  const inventory = new InventoryPage(page);
  await inventory.openProductByName();
  await inventory.goBackToInventory();
});

test('cart-state-after-refresh', async ({ page }) => {
  const inventory = new InventoryPage(page);
  await inventory.verifyCartStateAfterRefresh();
});

test('filter-state-after-refresh', async ({ page }) => {
  const inventory = new InventoryPage(page);
  await inventory.verifyFilterStateAfterRefresh();
});

test('social-media-links', async ({ page }) => {
  const inventory = new InventoryPage(page);
  await inventory.verifySocialLinks();
});
