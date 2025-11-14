import { expect, Locator } from '@playwright/test';
import { Component } from './Component';

export class Label extends Component {

    constructor(locator: Locator) {
        super(locator);
    }

}
