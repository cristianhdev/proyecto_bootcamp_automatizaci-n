
import { test, expect } from '../src/fixtures/testFixture';
import { bbvaCredentials } from '../src/data/bbvaData';

test.describe('BBVA Net por capas', () => {
   test.beforeEach(async ({ authenticatedHome }) => {
    await expect(authenticatedHome.page).toBeDefined();
  });

  test('carga correctamente la página principal', async ({ home }) => {
    await expect(home.page).toHaveTitle('BBVA Net Colombia');
  });
});

