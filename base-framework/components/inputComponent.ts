import { expect, Locator } from '@playwright/test';
import { Component } from './Component';

export class Input extends Component {

    constructor(locator: Locator) {
        super(locator);
    }

    async fill(value: string) {
        await this.locator.fill(value);
        await this.expectValue(value)
    }

    async clear() {
        await this.locator.fill('');
    }

    async expectValue(value: string) {
        await expect(this.locator).toHaveValue(value);
    }
}
