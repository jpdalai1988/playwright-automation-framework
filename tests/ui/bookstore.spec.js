import { test, expect } from '@playwright/test';
import { loginAsValidUser } from '../../utils/loginHelper';
import { BookStorePage } from '../../pages/bookstorePage';
import { writeBookDetails } from '../../utils/fileUtils';

let login; 

test.beforeEach(async ({ page }) => {
  login = await loginAsValidUser(page); 
});

test('Book Store UI Automation', async ({ page }) => {
  await expect(login.userLabel).toHaveText(process.env.DEMOQA_USERNAME);
  await expect(login.logoutBtn).toBeVisible();

  await page.getByText('Book Store', { exact: true }).click();

  const store = new BookStorePage(page);
  await store.searchBox.fill('Learning JavaScript Design Patterns');
  await expect(store.bookTitle).toBeVisible();

  const title = await store.bookTitle.textContent();
  const author = await store.authorValue.textContent();
  const publisher = await store.publisherValue.textContent();
 
  writeBookDetails(title, author, publisher);

  await login.logoutBtn.click();
});
