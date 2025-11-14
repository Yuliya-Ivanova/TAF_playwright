import { expect } from '@playwright/test';
import { test } from '../base-framework/fixtures/resources.fixture';
import { ContactUsPage } from '../base-framework/pages/contactUsPage';


// TODO: to remove after discussion?

// let resourcesPage: ResourcesPage;
// let cookiesComponent: CookiesComponent;

// test.beforeEach(async ({ page }) => {
//   resourcesPage = new ResourcesPage(page);
//   cookiesComponent = new CookiesComponent(page);
//   await resourcesPage.navigate();
//   await cookiesComponent.allowAllCookies();
// });



test('Search resources with search bar and validate relevant results', async ({ resourcesPage }) => {
    await resourcesPage.fillSearchInput('AI for Networks');
    await resourcesPage.clickMainHeader();

    expect(await (await resourcesPage.getDisplayedResources()).count()).toEqual(3)
    expect(await resourcesPage.isAllResourceTitlesContsinsText('AI for Networks')).toBeTruthy()
});


test('Contact us page - fill in form', async ({ resourcesPage, page }) => {
    await resourcesPage.clickContactUsButton();

    //TODO: create smth like PageManager?
    const contactUsPage = new ContactUsPage(page)
    await contactUsPage.fillFirstName('TestName');
    //todo



});



