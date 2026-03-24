import { test } from "@playwright/test";

test.only('Handson 6', async ({ page }) => {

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

    await page.locator('#quotaSelectdd0').selectOption('SS');
    const FirstTrain1 = await page.locator('#divList > .trlist  .tr-no').first().textContent();
    const FirstTrainName1 = await page.locator('.tr-name').first().textContent();
    console.log(`First Train Details After Selcting Quota as Senior Citizen(SS) : ${FirstTrain1} -- ${FirstTrainName1}`);

    await page.locator('#quotaSelectdd0').selectOption('LD');
    const FirstTrain2 = await page.locator('#divList > .trlist  .tr-no').first().textContent();
    const FirstTrainName2 = await page.locator('.tr-name').first().textContent();
    console.log(`First Train Details After Selcting Quota as Senior Citizen(LD) : ${FirstTrain2} -- ${FirstTrainName2}`);

    await page.locator('#quotaSelectdd0').selectOption('DP');
    const FirstTrain3 = await page.locator('#divList > .trlist  .tr-no').first().textContent();
    const FirstTrainName3 = await page.locator('.tr-name').first().textContent();
    console.log(`First Train Details After Selcting Quota as Senior Citizen(DP) : ${FirstTrain3} -- ${FirstTrainName3}`);

    await page.locator('#quotaSelectdd0').selectOption('TQ');
    const FirstTrain4 = await page.locator('#divList > .trlist  .tr-no').first().textContent();
    const FirstTrainName4 = await page.locator('.tr-name').first().textContent();
    console.log(`First Train Details After Selcting Quota as Senior Citizen(TQ) : ${FirstTrain4} -- ${FirstTrainName4}`);

})