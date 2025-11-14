import { Page, Locator } from '@playwright/test'
import { Input } from '../components/inputComponent';
import { Label } from '../components/labelComponent';
import { Button } from '../components/buttonComponent';

export class ResourcesPage {

    readonly searchInput: Input;
    readonly mainHeader: Label;
    readonly contactUsButton: Button;

    constructor(private page: Page) {
        this.searchInput = new Input(this.page.locator('#resources-input'));
        this.mainHeader = new Label(this.page.getByRole('heading', { name: 'All our resources in one place' }));
        this.contactUsButton = new Button(this.page.getByRole('button', { name: 'Contact Us' }));
    }

    async navigate() {
        //TODO: move to baseURL  and use  "..page.goto('/') ..". 
        // Or create 'global-setup.ts' and navigate inside of it
        await this.page.goto('https://codilime.com/resources/');
    }

    async fillSearchInput(text: string) {
        await this.searchInput.fill(text);
    }

    async clickMainHeader() {
        await this.mainHeader.locator.click()
    }

    async getDisplayedResources() {
        return this.page.locator('#our-resources [rel~="nofollow"]');
    }

    async isAllResourceTitlesContsinsText(expectedText: string) {
        const titles = await (await this.getDisplayedResources())
            .getByRole('heading')
            .allInnerTexts();
        return titles.every(t => t.includes(expectedText));
    }

    async clickContactUsButton() {
        await this.contactUsButton.locator.click()
    }


}