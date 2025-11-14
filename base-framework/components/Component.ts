//base class for all components(all components should expentds Component,ts)
import { Locator } from '@playwright/test';

export class Component {
    constructor(protected _locator: Locator) { }

    get locator(): Locator {
        return this._locator;
    }
}