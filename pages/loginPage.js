export class LoginPage {
  constructor(page) {
    this.page = page;
    this.username = page.locator('#userName');
    this.password = page.locator('#password');
    this.loginBtn = page.locator('#login');
    this.logoutBtn = page.getByRole('button', { name: 'Log out' });
    this.userLabel = page.locator('#userName-value');
  }

  async login(user, pass) {
  if (!user || !pass) {
    throw new Error('Username or Password is missing');
  }
  await this.username.fill(user);
  await this.password.fill(pass);
  await this.loginBtn.click();
 }

}
