import { expect, Locator } from '@playwright/test';
import { Component } from './Component';

export class Dropdown extends Component {

    constructor(locator: Locator) {
        super(locator);
    }

    async select(option: string) {
        await this.locator.selectOption({ label: option });
    }

    async expectSelected(option: string) {
        await expect(this.locator).toHaveValue(option);
    }
}
