import { test, expect } from '../src/fixtures/testFixture';

test.describe('Pago de productos de otros bancos', () => {
  test.beforeEach(async ({ authenticatedHome }) => {
    await expect(authenticatedHome.page).toBeDefined();
  });

  test('inscribe y paga producto de otro banco con doble firma', async ({ page }) => {
   
    await test.step('Y accede a la opción "Paga" en acciones destacadas', async () => {
      await page.getByText('xxx').click();
    });
    await test.step('Dado que inscribe y configura el pago de un producto de otro banco', async () => {
      await page.getByText('xxx').click();
      await page.getByText('xxx').click();
    });
    await test.step('Cuando confirma la inscripción y el pago con Tarjeta de Coordenadas', async () => {
      await page.getByTestId('xxx').fill('xxx');
      await page.getByText('xxx').click();
      await page.getByTestId('xxx').fill('xxx');
      await page.getByText('xxx').click();
    });
    await test.step('Entonces el sistema muestra "Pago realizado correctamente" y el comprobante de la operación', async () => {
      await expect(page.getByText('Pago realizado correctamente')).toBeVisible();
    });
    await test.step('Y presenta el valor pagado, la cuenta origen, el producto destino y el número de operación', async () => {
      await expect(page.getByText('xxx')).toBeVisible();
    });
  });

  test('bloquea inscripción de producto con coordenada errónea', async ({ page }) => {
    
    await test.step('Y accede a la opción "Paga" en acciones destacadas', async () => {
      await page.getByRole('button', { name: /Paga/i }).click();
    });
    await test.step('Cuando diligencia los datos de inscripción de un producto de otro banco y acepta los términos', async () => {
      await page.getByText('xxx').click();
      await page.getByText('xxx').click();
      await page.getByTestId('xxx').fill('xxx');
    });
    await test.step('Y digita una coordenada incorrecta en el modal "Tarjeta de coordenadas"', async () => {
      await page.getByTestId('xxx').fill('xxx');
    });
    await test.step('Y hace clic en "Confirmar y continuar"', async () => {
      await page.getByRole('button', { name: /Confirmar y continuar/i }).click();
    });
    await test.step('Entonces el sistema bloquea la inscripción del producto', async () => {
      await expect(page.getByText('xxx')).toBeVisible();
    });
    await test.step('Y notifica que la coordenada es incorrecta', async () => {
      await expect(page.getByText('xxx')).toBeVisible();
    });
  });
});
