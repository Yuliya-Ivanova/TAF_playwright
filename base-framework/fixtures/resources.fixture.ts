import { test as base } from '@playwright/test';
import { ResourcesPage } from '../pages/resourcesPage';
import { CookiesComponent } from '../pages/dialogs/cookiesBunnerComponent';

export type TestOptions = {
    resourcesPage: ResourcesPage
    cookiesComponent: CookiesComponent
}

export const test = base.extend<TestOptions>({

    //TODO: maybe it's better to save actions in test.beforeEach ?
    resourcesPage: async ({ page }, use) => {
        const resourcesPage = new ResourcesPage(page);
        const cookiesComponent = new CookiesComponent(page);
        await resourcesPage.navigate();
        await cookiesComponent.allowAllCookies();
        await use(resourcesPage)

    }

})