import { test } from '@playwright/test';
import InventoryPage from '../pages/inventoryPage';
import CartPage from '../pages/CartPage';

test.beforeEach(async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
});

test('items-listed-with-details', async ({ page }) => {
  const inventory=new InventoryPage(page);
  const cart=new CartPage(page);
  await inventory.addItemToCart();
  await page.locator('.shopping_cart_link').click();
  await cart.verifyItemsListedWithDetails();
});

test('remove-item-from-cart', async ({ page }) => {
  const inventory=new InventoryPage(page);
  const cart=new CartPage(page);
  await inventory.addItemToCart();
  await page.locator('.shopping_cart_link').click();
  await cart.removeItem();
  await cart.verifyCartEmpty();
});

test('continue-shopping-button-works', async ({ page }) => {
  const inventory=new InventoryPage(page);
  const cart=new CartPage(page);
  await inventory.addItemToCart();
  await page.locator('.shopping_cart_link').click();
  await cart.verifyContinueShoppingNavigation();
});

test('product-image-visible-in-cart', async ({ page }) => {
  const inventory=new InventoryPage(page);
  const cart=new CartPage(page);
  await inventory.addItemToCart();
  await page.locator('.shopping_cart_link').click();
  await cart.verifyProductImageVisible();
});

test('product-name-redirects-to-details-page', async ({ page }) => {
  const inventory=new InventoryPage(page);
  const cart=new CartPage(page);
  await inventory.addItemToCart();
  await page.locator('.shopping_cart_link').click();
  await cart.clickProductName();
});

test('checkout-button-visible-redirects', async ({ page }) => {
  const inventory = new InventoryPage(page);
  const cart = new CartPage(page);
  await inventory.addItemToCart();
  await page.locator('.shopping_cart_link').click();
  await cart.verifyCheckoutButton();
});

test('cart-behaviour-when-empty', async ({ page }) => {
  const cart=new CartPage(page);
  await page.locator('.shopping_cart_link').click();
  await cart.verifyCartEmpty();
});

test('cart-state-after-refresh', async ({ page }) => {
  const inventory=new InventoryPage(page);
  const cart=new CartPage(page);
  await inventory.addItemToCart();
  await page.locator('.shopping_cart_link').click();
  await cart.refreshPage();
  await cart.verifyItemsListedWithDetails();
});

test('multiple-items-in-cart', async ({ page }) => {
  const inventory=new InventoryPage(page);
  const cart=new CartPage(page);
  await inventory.addItemToCart();
  await inventory.addItemToCart();
  await page.locator('.shopping_cart_link').click();
  await cart.verifyMultipleItems(2);
});

test('cart-badge-updates-after-removal', async ({ page }) => {
  const inventory=new InventoryPage(page);
  const cart = new CartPage(page);
  await inventory.addItemToCart();
  await inventory.addItemToCart();
  await page.locator('.shopping_cart_link').click();
  await cart.removeItem();
  await cart.verifyBadgeCount('1');
});

test('browser-back-navigation-from-cart', async ({ page }) => {
  const inventory=new InventoryPage(page);
  await inventory.addItemToCart();
  await page.locator('.shopping_cart_link').click();
  await page.goBack();
});

test('menu-button-visible-clickable', async ({ page }) => {
  const inventory=new InventoryPage(page);
  await inventory.openMenu();
});

test('checkout-with-empty-cart', async ({ page }) => {
  const cart=new CartPage(page);
  await page.locator('.shopping_cart_link').click();
  await cart.clickCheckoutWhenCartEmpty();
  await cart.verifyCheckoutBlocked();
});

test('remove-button-not-visible-when-cart-is-empty', async ({ page }) => {
  const cart=new CartPage(page);
  await page.locator('.shopping_cart_link').click();
  await cart.verifyRemoveButtonNotPresent();
});

test('refresh-empty-cart', async ({ page }) => {
  const cart=new CartPage(page);
  await page.locator('.shopping_cart_link').click();
  await cart.verifyNoCrashOnRefresh();
});

test('removing-item-twice-without-breaking-cart', async ({ page }) => {
  const inventory=new InventoryPage(page);
  const cart=new CartPage(page);
  await inventory.addItemToCart();
  await page.locator('.shopping_cart_link').click();
  await cart.removeItem();
  await cart.verifyRemoveButtonNotPresent();
});

test('cart-badge-should-not-exist-when-cart-is-empty', async ({ page }) => {
  await page.locator('.shopping_cart_link').click();
  await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
});

