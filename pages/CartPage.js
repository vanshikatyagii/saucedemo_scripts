import { expect } from '@playwright/test';

class CartPage {
    constructor(page) {
        this.page=page;
        this.cartItems=page.locator('.cart_item');
        this.cartItemName=page.locator('.inventory_item_name');
        this.cartItemDesc=page.locator('.inventory_item_desc');
        this.cartItemPrice=page.locator('.inventory_item_price');
        this.cartItemImage=page.locator('.inventory_item_img img');
        this.removeBtn=page.locator('button:has-text("Remove")');
        this.continueShoppingBtn=page.locator('#continue-shopping');
        this.checkoutBtn=page.locator('#checkout');
        this.cartBadge=page.locator('.shopping_cart_badge');
        this.socialLinks=page.locator('.social a');
    }

    async verifyItemsListedWithDetails() {
        await expect(this.cartItems.first()).toBeVisible();
        await expect(this.cartItemName.first()).toBeVisible();
        await expect(this.cartItemDesc.first()).toBeVisible();
        await expect(this.cartItemPrice.first()).toBeVisible();
    }

    async removeItem() {
        await this.removeBtn.first().click();
    }

    async verifyCartEmpty() {
        await expect(this.cartItems).toHaveCount(0);
    }

    async verifyProductImageVisible() {
        await expect(this.cartItemImage.first()).toBeVisible();
    }

    async clickProductName() {
        await this.cartItemName.first().click();
    }

    async verifyCheckoutButton() {
        await expect(this.checkoutBtn).toBeVisible();
        await this.checkoutBtn.click();
    }

    async verifyContinueShoppingNavigation() {
        await this.continueShoppingBtn.click();
        await expect(this.page).toHaveURL(/inventory/);
    }

    async refreshPage() {
        await this.page.reload();
    }

    async verifyMultipleItems(count) {
        await expect(this.cartItems).toHaveCount(count);
    }

    async verifyBadgeCount(value) {
        await expect(this.cartBadge).toHaveText(value);
    }

    async verifySocialLinks() {
        await expect(this.socialLinks).toHaveCount(3);
    }
    
    async clickCheckoutWhenCartEmpty() {
        await this.checkoutBtn.click();
    }

    async verifyCheckoutBlocked() {
        await expect(this.page).toHaveURL(/cart/);
    }

    async verifyRemoveButtonNotPresent() {
        await expect(this.removeBtn).toHaveCount(0);
    }

    async verifyNoCrashOnRefresh() {
        await this.page.reload();
        await expect(this.page).toHaveURL(/cart/);
    }

    async verifyCartEmptyMessage() {
        await expect(this.cartItems).toHaveCount(0);
    }
}

export default CartPage;
