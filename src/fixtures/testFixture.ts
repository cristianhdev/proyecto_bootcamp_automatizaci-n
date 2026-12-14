import { test as base, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { bbvaCredentials } from '../data/bbvaData';

interface TestFixtures {
  home: HomePage;
  authenticatedHome: HomePage;
}

export const test = base.extend<TestFixtures>({
  home: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  authenticatedHome: async ({ home }, use) => {
    await home.open();
    await expect(home.page).toHaveTitle('BBVA Net Colombia');
    await home.fillForm(
      bbvaCredentials.tipoDocumento,
      bbvaCredentials.user,
      bbvaCredentials.password,
    );
    await home.page.getByRole('button', { name: /Entendido/i }).click();
    await expect(home.page.getByText('Mis productos', { exact: true })).toBeVisible();
    await use(home);
  },
});

export { expect };
