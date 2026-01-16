import { expect } from '@playwright/test';

class LoginPage {

  constructor(page) {
    this.page=page;
    this.usernameInput=page.getByPlaceholder('Username');
    this.passwordInput=page.getByPlaceholder('Password');
    this.loginButton=page.getByRole('button', { name: 'Login' });
    this.errorText=page.getByText('Epic Sadface');
  }

  async goto() {
    await this.page.goto('https://www.saucedemo.com/');
  }

  async login(username,password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async assertLoginFailure() {
    await expect(this.errorText).toBeVisible();
    await expect(this.page).not.toHaveURL(/inventory/);
  }

  async assertLoginSuccess() {
    await expect(this.page).toHaveURL(/inventory/);
  }
}

export default LoginPage;
