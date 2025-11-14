import { Locator, Page } from "@playwright/test";
import { Button } from "../../components/buttonComponent";

export class CookiesComponent {
    private readonly cookiesSettingsButton: Button;
    private readonly allowAllCookiesButton: Button;

    constructor(private page: Page) {
        this.cookiesSettingsButton = new Button(this.page.getByRole('button', { name: 'Adjust my preferences' }));
        this.allowAllCookiesButton = new Button(this.page.getByRole('button', { name: 'Allow all' }));
    }

    async openCookiesSettings(): Promise<void> {
        await this.cookiesSettingsButton.locator.click();
    }

    async allowAllCookies(): Promise<void> {
        await this.allowAllCookiesButton.locator.click();
    }




}
