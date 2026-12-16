 export class CatalogPage {
  constructor(page) {
    this.page = page;
  }

  async search(query) {
    // BEGIN
    await this.page.getByRole('textbox').fill(query);
    // END
  }

  async selectBrand(brand) {
    // BEGIN
    await this.page.getByRole('checkbox', { name: brand, exact: true }).check();
    // END
  }

  async openProduct(name) {
    // BEGIN
    await this.page.locator('.card', { hasText: name }).click();
    await this.page.getByRole('heading', { name }).waitFor();
    // END
  }

  async nextPage() {
    // BEGIN
    await this.page.getByRole('link', { name: 'Next' }).first().click();
    // END
  }
}