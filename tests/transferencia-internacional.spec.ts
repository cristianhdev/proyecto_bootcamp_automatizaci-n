import { test, expect } from '../src/fixtures/testFixture';

test.describe('Transferencia internacional', () => {
   test.beforeEach(async ({ authenticatedHome }) => {
    await expect(authenticatedHome.page).toBeDefined();
  });

  test('envía transferencia internacional a destinatario guardado', async ({ page }) => {

    await test.step('Y se encuentra en la pantalla principal "Mis productos"', async () => {
      await expect(page.getByText('xxx')).toBeVisible();
    });
    await test.step('Dado que inicia una "Nueva Transferencia" internacional', async () => {
      await page.getByText('xxx').click();
    });
    await test.step('Cuando selecciona Estados Unidos, la cuenta origen, el monto y acepta los términos', async () => {
      await page.getByText('xxx').click();
      await page.getByText('xxx').click();
      await page.getByTestId('xxx').fill('xxx');
    });
    await test.step('Y selecciona un destinatario guardado, completa los detalles y firma con la coordenada solicitada', async () => {
      await page.getByText('xxx').click();
      await page.getByText('xxx').click();
    });
    await test.step('Entonces el sistema genera el comprobante con el importe y su equivalente en COP', async () => {
      await expect(page.getByText('xxx')).toBeVisible();
    });
    await test.step('Y muestra el número de operación en estado "En proceso por BBVA" y permite descargar el comprobante', async () => {
      await expect(page.getByText('En proceso por BBVA')).toBeVisible();
    });
  });

  test('bloquea envío internacional con coordenada vacía o inválida', async ({ page }) => {
    await test.step('Y se encuentra en la pantalla principal "Mis productos"', async () => {
      await expect(page.getByText('xxx')).toBeVisible();
    });
    await test.step('Cuando el usuario completa una transferencia internacional', async () => {
      await page.getByText('xxx').click();
      await page.getByText('xxx').click();
    });
    await test.step('Y en el paso de confirmación intenta confirmar sin ingresar la coordenada o con un código erróneo', async () => {
      await page.getByTestId('xxx').fill('xxx');
      await page.getByText('xxx').click();
    });
    await test.step('Entonces el sistema impide finalizar la transferencia al exterior', async () => {
      await expect(page.getByText('xxx')).toBeVisible();
    });
    await test.step('Y mantiene la operación sin procesar notificando el error de validación de seguridad', async () => {
      await expect(page.getByText('xxx')).toBeVisible();
    });
  });
});
