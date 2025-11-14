import { Page } from "@playwright/test";
import { Input } from "../components/inputComponent";

export class ContactUsPage {
    readonly firstNameInput: Input;
    //

    constructor(private page: Page) {
        this.firstNameInput = new Input(this.page.locator('[name="firstname"]'));
        //
    }

    async fillFirstName(text: string) {
        await this.firstNameInput.fill(text);
    }


}