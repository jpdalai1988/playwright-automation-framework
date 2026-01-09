import { LoginPage } from '../pages/loginPage';

export async function loginAsValidUser(page) {
  await page.goto('https://demoqa.com/login');

  const login = new LoginPage(page);
  await login.login(
    process.env.DEMOQA_USERNAME,
    process.env.DEMOQA_PASSWORD
  );

  return login;
}
