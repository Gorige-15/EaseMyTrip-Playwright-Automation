import { test } from '@playwright/test';

test("HandsON 5", async ({ page }) => {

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
    await page.locator('#a').waitFor();
    await page.locator('#a').click();
    const FirstTrain1 = await page.locator('#divList > .trlist  .tr-no').first().textContent();
    const FirstTrainName1 = await page.locator('.tr-name').first().textContent();
    console.log(`First Train Details After Sorting By Train Name : ${FirstTrain1} -- ${FirstTrainName1}`);

    await page.locator('#d').click();
    const FirstTrain2 = await page.locator('#divList > .trlist  .tr-no').first().textContent();
    const FirstTrainName2 = await page.locator('.tr-name').first().textContent();
    console.log(`First Train Details After Sorting By Depart : ${FirstTrain2} -- ${FirstTrainName2}`);

    await page.waitForSelector('li#e', { state: 'visible' });
    await page.locator('li#e').click();
    const FirstTrain3 = await page.locator('#divList > .trlist  .tr-no').first().textContent();
    const FirstTrainName3 = await page.locator('.tr-name').first().textContent();
    console.log(`First Train Details After Sorting By Duration : ${FirstTrain3} -- ${FirstTrainName3}`);

    await page.waitForSelector('li#h', { state: 'visible' });
    await page.locator('li#h').click();
    const FirstTrain4 = await page.locator('#divList > .trlist  .tr-no').first().textContent();
    const FirstTrainName4 = await page.locator('.tr-name').first().textContent();
    console.log(`First Train Details After Sorting By Arrival : ${FirstTrain4} -- ${FirstTrainName4}`);

})