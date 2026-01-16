import { test } from '@playwright/test';
import LoginPage from '../pages/loginPage';

test('login-empty-credentials', async ({page}) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('  ', '  ');
  await login.assertLoginFailure();
});

test('login-fail', async ({page}) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('dfghj', 'asdfg');
  await login.assertLoginFailure();
});

test('login-invalid-password', async ({page}) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('standard_user', 'asdfg');
  await login.assertLoginFailure();
});

test('login-invalid-username', async ({page}) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('dfghjk', 'secret_sauce');
  await login.assertLoginFailure();
});

test('login-success', async ({page}) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('standard_user', 'secret_sauce');
  await login.assertLoginSuccess();
});