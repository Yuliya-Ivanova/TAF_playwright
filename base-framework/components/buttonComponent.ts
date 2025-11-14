import { expect, Locator } from '@playwright/test';
import { Component } from './Component';

export class Button extends Component {

    constructor(locator: Locator) {
        super(locator);
    }

}
