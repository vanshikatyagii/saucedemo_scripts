import { expect } from '@playwright/test';

class CheckoutPage {
    constructor(page) {
        this.page = page;

        this.firstName = page.locator('#first-name');
        this.lastName = page.locator('#last-name');
        this.zipCode = page.locator('#postal-code');

        this.cancelBtn = page.locator('#cancel');
        this.continueBtn = page.locator('#continue');
        this.finishBtn = page.locator('#finish');
        this.backHomeBtn = page.locator('#back-to-products');

        this.paymentInfo = page.locator('.summary_info_label').nth(0);
        this.shippingInfo = page.locator('.summary_info_label').nth(1);
        this.totalAmount = page.locator('.summary_total_label');

        this.socialLinks = page.locator('.social a');
        this.thankYouHeader = page.locator('.complete-header');
    }

    async verifyPlaceholders() {
        await expect(this.firstName).toHaveAttribute('placeholder', 'First Name');
        await expect(this.lastName).toHaveAttribute('placeholder', 'Last Name');
        await expect(this.zipCode).toHaveAttribute('placeholder', 'Zip/Postal Code');
    }

    async fillUserDetails(first, last, zip) {
        await this.firstName.fill(first);
        await this.lastName.fill(last);
        await this.zipCode.fill(zip);
    }

    async verifyContinueDisabled() {
        await expect(this.continueBtn).toBeDisabled();
    }

    async clickContinue() {
        await this.continueBtn.click();
    }

    async clickCancel() {
        await this.cancelBtn.click();
    }

    async verifySummaryInfoVisible() {
        await expect(this.paymentInfo).toBeVisible();
        await expect(this.shippingInfo).toBeVisible();
        await expect(this.totalAmount).toBeVisible();
    }

    async clickFinish() {
        await this.finishBtn.click();
    }

    async verifyThankYouPage() {
        await expect(this.thankYouHeader).toHaveText('Thank you for your order!');
    }

    async clickBackHome() {
        await this.backHomeBtn.click();
        await expect(this.page).toHaveURL(/inventory/);
    }

    async verifySocialLinks() {
        await expect(this.socialLinks).toHaveCount(3);
    }
}

export default CheckoutPage;
