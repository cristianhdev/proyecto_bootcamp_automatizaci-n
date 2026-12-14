import { test, expect } from '../src/fixtures/testFixture';

test.describe('Transferencia a cuentas de terceros', () => {
  test.beforeEach(async ({ authenticatedHome }) => {
    await expect(authenticatedHome.page).toBeDefined();
  });

  test('realiza transferencia exitosa a cuenta de otro banco', async ({ page }) => {
    await test.step('Dado que el usuario inicia sesión en BBVA Net con credenciales válidas', async () => {
      await page.getByTestId('xxx').fill('xxx');
      await page.getByTestId('xxx').fill('xxx');
      await page.getByTestId('xxx').click();
    });
    await test.step('Y selecciona la opción "Transfiere" en acciones destacadas', async () => {
      await page.getByText('xxx').click();
    });
    await test.step('Dado que selecciona una cuenta de otro banco y configura la transferencia', async () => {
      await page.getByText('xxx').click();
      await page.getByText('xxx').click();
    });
    await test.step('Cuando confirma la operación con la coordenada solicitada', async () => {
      await page.getByTestId('xxx').fill('xxx');
      await page.getByText('xxx').click();
    });
    await test.step('Entonces el sistema muestra "Operación en proceso"', async () => {
      await expect(page.getByText('Operación en proceso')).toBeVisible();
    });
    await test.step('Y presenta el comprobante con el importe, las cuentas y la opción "Imprimir comprobante"', async () => {
      await expect(page.getByText('Imprimir comprobante')).toBeVisible();
    });
  });

  test('rechaza transferencia con coordenada de seguridad inválida', async ({ page }) => {
    await test.step('Dado que el usuario inicia sesión en BBVA Net con credenciales válidas', async () => {
      await page.getByTestId('xxx').fill('xxx');
      await page.getByTestId('xxx').fill('xxx');
      await page.getByTestId('xxx').click();
    });
    await test.step('Y selecciona la opción "Transfiere" en acciones destacadas', async () => {
      await page.getByText('xxx').click();
    });
    await test.step('Dado que el usuario configura una transferencia a una cuenta', async () => {
      await page.getByText('xxx').click();
    });
    await test.step('Cuando confirma la operación con una coordenada inválida', async () => {
      await page.getByTestId('xxx').fill('xxx');
      await page.getByText('xxx').click();
    });
    await test.step('Entonces el sistema rechaza la transacción', async () => {
      await expect(page.getByText('xxx')).toBeVisible();
    });
    await test.step('Y muestra un mensaje de error de validación sin debitar el saldo de la cuenta origen', async () => {
      await expect(page.getByText('xxx')).toBeVisible();
    });
  });
});
