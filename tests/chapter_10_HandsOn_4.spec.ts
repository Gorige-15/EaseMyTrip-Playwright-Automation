import { test } from '@playwright/test';

test("HandsON 4", async ({ page }) => {

    await page.goto("https://www.easemytrip.com/");

    await page.locator("a[href*='/railways/']").first().click();

    //From logic 
    await page.locator('input#txtfromcity').click();
    await page.locator('input#txtfromcity').pressSequentially('Coimbatore', { delay: 300 });

    //To Logic
    await page.locator('input#txtdesticity').click();
    await page.locator('input#txtdesticity').pressSequentially('Chennai', { delay: 300 });

    //Date Logic
    const todaysDate = new Date();
    todaysDate.setDate(todaysDate.getDate() + 1);
    const date = todaysDate.getDate();

    await page.locator('input#txtDate').click();
    await page.locator('div#ui-datepicker-div td').getByText(`${date}`).first().click();
    await page.locator('input#SearchAll').click();

    const FirstTrainName = await page.locator('.tr-name').first().textContent();
    const FirstTrainNumber = await page.locator('.tr-no').first().textContent();
    console.log(`First Train Details : ${FirstTrainNumber} -- ${FirstTrainName}`);

    await page.locator('#divList > .trlist').first().getByText('View Route').click();

    await page.waitForTimeout(10 * 1000);
    await page.screenshot({ path: 'route_details.png' });
})