import { expect } from '@playwright/test';

class InventoryPage {
    constructor(page) {
        this.page=page;
        this.logo=page.locator('.app_logo');
        this.menuBtn=page.locator('#react-burger-menu-btn');
        this.closeMenuBtn=page.locator('#react-burger-cross-btn');
        this.menuPanel=page.locator('.bm-menu');
        this.filterDropdown=page.locator('.product_sort_container');
        this.inventoryItem=page.locator('.inventory_item').first();
        this.inventoryItemName=this.inventoryItem.locator('.inventory_item_name');
        this.inventoryItemImage=this.inventoryItem.locator('img');
        this.addToCartBtn=this.inventoryItem.locator('button:has-text("Add to cart")');
        this.removeBtn=this.inventoryItem.locator('button:has-text("Remove")');
        this.cartBadge=page.locator('.shopping_cart_badge');
        this.productName=page.locator('.inventory_details_name');
        this.productDesc=page.locator('.inventory_details_desc');
        this.productImage=page.locator('.inventory_details_img');
        this.backBtn=page.locator('#back-to-products');
        this.socialLinks=page.locator('.social a');
    }

    async verifyLogoVisible() {
        await expect(this.logo).toBeVisible();
    }

    async openMenu() {
        await this.menuBtn.click();
        await expect(this.menuPanel).toBeVisible();
    }

    async closeMenu() {
        await this.closeMenuBtn.click();
        await expect(this.menuPanel).not.toBeVisible();
    }

    async clickMenuOption(optionSelector) {
        await this.page.locator(optionSelector).click();
    }

    async verifyFilterVisible() {
        await expect(this.filterDropdown).toBeVisible();
    }

    async sort(optionValue) {
        await this.filterDropdown.selectOption(optionValue);
    }

    async addItemToCart() {
        await this.addToCartBtn.click();
        await expect(this.cartBadge).toBeVisible();
    }

    async removeItemFromCart() {
        await this.removeBtn.click();
    }

    async verifyProductNameAndDescriptionVisible() {
        await expect(this.inventoryItemName).toBeVisible();
    }

    async openProductByName() {
        await this.inventoryItemName.click();
        await expect(this.productName).toBeVisible();
    }

    async openProductByImage() {
        await this.inventoryItemImage.click();
        await expect(this.productName).toBeVisible();
    }

    async verifyProductImageVisible() {
        await expect(this.inventoryItemImage).toBeVisible();
    }

    async goBackToInventory() {
        await this.backBtn.click();
        await expect(this.page).toHaveURL(/inventory/);
    }

    async verifyRemoveNotVisibleWhenNotInCart() {
        await expect(this.removeBtn).not.toBeVisible();
    }

    async openAndCloseMenuMultipleTimes() {
        await this.openMenu();
        await this.closeMenu();
        await this.openMenu();
        await this.closeMenu();
    }

    async verifyDefaultFilterState() {
        await expect(this.filterDropdown).toHaveValue('az');
    }

    async verifyCartStateAfterRefresh() {
        await this.addItemToCart();
        await this.page.reload();
        await expect(this.cartBadge).toBeVisible();
    }

    async verifyFilterStateAfterRefresh() {
        await this.sort('za');
        await this.page.reload();
        await expect(this.filterDropdown).toHaveValue('az');
    }

    async verifySocialLinks() {
        await expect(this.socialLinks).toHaveCount(3);
    }
}

export default InventoryPage;
