import { Page } from "@playwright/test";

export class LoginPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Selectors
  emailInput = "#user_login";
  passwordInput = "#user_password";
  rememberMeCheckbox = "#user_remember_me";
  loginButton = '[value="Log in"]';

  // Methods
  async open() {
    await this.page.goto("/");
  }

  async login(email: string, password: string, keepLoggedIn: boolean = false) {
    await this.open();
    await this.page.fill(this.emailInput, email);
    await this.page.fill(this.passwordInput, password);
    if (keepLoggedIn) {
      await this.page.check(this.rememberMeCheckbox);
    }
    await this.page.click(this.loginButton);
  }
}

