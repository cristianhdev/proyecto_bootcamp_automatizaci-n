import { test, expect } from '../src/fixtures/testFixture';

test.describe('Transferencia Plus a celulares', () => {
   test.beforeEach(async ({ authenticatedHome }) => {
    await expect(authenticatedHome.page).toBeDefined();
  });

  test('transferencia Plus exitosa firmada con tarjeta de coordenadas', async ({ page }) => {
  
    await test.step('Y selecciona la opción "Transfiere" en acciones destacadas', async () => {
      await page.getByText('xxx').click();
    });
    await test.step('Dado que selecciona "Celulares" y elige un contacto válido', async () => {
      await page.getByText('xxx').click();
      await page.getByText('xxx').click();
    });
    await test.step('Cuando configura la transferencia como "Transferencia Plus"', async () => {
      await page.getByText('xxx').click();
    });
    await test.step('Y confirma la operación con la coordenada solicitada', async () => {
      await page.getByTestId('xxx').fill('xxx');
      await page.getByText('xxx').click();
    });
    await test.step('Entonces el sistema muestra "Transferencia proceso" y "Tu transferencia se ha realizado con éxito"', async () => {
      await expect(page.getByText('Transferencia proceso')).toBeVisible();
      await expect(page.getByText('Tu transferencia se ha realizado con éxito')).toBeVisible();
    });
    await test.step('Y presenta el comprobante con el importe, la cuenta origen, el celular destino y el número de comprobante', async () => {
      await expect(page.getByText('xxx')).toBeVisible();
    });
  });

  test('rechaza transferencia a celular con coordenada inválida', async ({ page,home }) => {
    
    await test.step('Y selecciona la opción "Transfiere" en acciones destacadas', async () => {
      await page.getByText('xxx').click();
    });
    await test.step('Cuando el usuario llega al paso de confirmación de "Transfiere a celulares"', async () => {
      await page.getByText('xxx').click();
      await page.getByText('xxx').click();
    });
    await test.step('Y digita un valor incorrecto para la coordenada solicitada', async () => {
      await page.getByTestId('xxx').fill('xxx');
    });
    await test.step('Y hace clic en "Confirmar y continuar"', async () => {
      await page.getByText('xxx').click();
    });
    await test.step('Entonces el sistema deniega la ejecución de la transferencia móvil', async () => {
      await expect(page.getByText('xxx')).toBeVisible();
    });
    await test.step('Y muestra una notificación de error por coordenada inválida', async () => {
      await expect(page.getByText('xxx')).toBeVisible();
    });
  });
});
