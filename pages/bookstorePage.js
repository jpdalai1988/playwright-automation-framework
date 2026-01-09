export class BookStorePage {
  constructor(page) {
    this.searchBox = page.locator('#searchBox');
    this.bookTitle = page.locator('a:has-text("Learning JavaScript Design Patterns")');
    this.authorValue = page.locator('.rt-tr-group').first().locator('.rt-td').nth(2);
    this.publisherValue = page.locator('.rt-tr-group').first().locator('.rt-td').nth(3);
  }
}
