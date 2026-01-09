import { test, expect } from '@playwright/test';
import { loginAsValidUser } from '../../utils/loginHelper';

test('Validate login and logout', async ({ page }) => {
  const login = await loginAsValidUser(page);

  await expect(login.userLabel).toHaveText(process.env.DEMOQA_USERNAME);
  await expect(login.logoutBtn).toBeVisible();

  await login.logoutBtn.click();
});
