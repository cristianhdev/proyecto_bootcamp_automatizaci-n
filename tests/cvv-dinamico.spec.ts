import { test, expect } from '../src/fixtures/testFixture';

test.describe('CVV dinámico', () => {
  test.beforeEach(async ({ authenticatedHome }) => {
    await expect(authenticatedHome.page).toBeDefined();
  });

  test('genera CVV dinámico con tarjeta de coordenadas', async ({ page }) => {
    await test.step('Y posee al menos una tarjeta de crédito activa en "Mis productos"', async () => {
      await expect(page.getByText('xxx')).toBeVisible();
    });
    await test.step('Dado que abre el detalle de una tarjeta de crédito y selecciona "Ver CVV"', async () => {
      await page.getByText('xxx').click();
      await page.getByText('xxx').click();
    });
    await test.step('Cuando genera el CVV dinámico e ingresa la coordenada solicitada', async () => {
      await page.getByTestId('xxx').fill('xxx');
    });
    await test.step('Y confirma la operación', async () => {
      await page.getByText('xxx').click();
    });
    await test.step('Entonces el sistema muestra el CVV de 3 dígitos con una vigencia de 3 minutos', async () => {
      await expect(page.getByText(/xxx/)).toBeVisible();
    });
    await test.step('Y habilita las opciones "Copiar número de tarjeta" y "Generar nuevo CVV"', async () => {
      await expect(page.getByText('Copiar número de tarjeta')).toBeVisible();
      await expect(page.getByText('Generar nuevo CVV')).toBeVisible();
    });
  });

  test('no revela CVV dinámico con coordenada incorrecta', async ({ page }) => {
    await test.step('Y posee al menos una tarjeta de crédito activa en "Mis productos"', async () => {
      await expect(page.getByText('xxx')).toBeVisible();
    });
    await test.step('Cuando solicita generar un CVV dinámico para su tarjeta de crédito', async () => {
      await page.getByText('xxx').click();
    });
    await test.step('Y digita una coordenada incorrecta en el campo "Ingrese las coordenadas"', async () => {
      await page.getByTestId('xxx').fill('xxx');
    });
    await test.step('Y hace clic en "Confirmar"', async () => {
      await page.getByRole('button', { name: /Confirmar/i }).click();
    });
    await test.step('Entonces el sistema no revela el código CVV dinámico', async () => {
      await expect(page.getByText(/xxx/)).not.toBeVisible();
    });
    await test.step('Y muestra una alerta de validación de coordenada inválida', async () => {
      await expect(page.getByText('xxx')).toBeVisible();
    });
  });
});
