import type { Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly SelectTipoDocumento: Locator = this.page.locator('#data_type_document')
  readonly InputUser: Locator = this.page.getByTestId('doc-number')
  readonly InputPassword: Locator = this.page.getByTestId('doc-pass');
  readonly ButtonIngresar: Locator = this.page.getByTestId('btn-login');

  async open(): Promise<void> {
    await this.navigate('#!/');
  }

  async fillForm(documentType: string, user: string, password: string): Promise<void> {
    await this.SelectTipoDocumento.selectOption(documentType);
    await this.InputUser.clear();
    await this.InputUser.fill(user);
    await this.InputPassword.clear();
    await this.InputPassword.fill(password);
    await this.ButtonIngresar.click();
  }
}
