import { chromium, test } from '@playwright/test';

test('HandsOn 01', async () => {

    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();
    function getNextDate(currentDate: Date): Date {
        const nextDate = new Date(currentDate);
        nextDate.setDate(currentDate.getDate() + 1);
        return nextDate;
    }

    const today = new Date();
    const tomorrow = getNextDate(today);
    const day = tomorrow.getDate();

    await page.goto("https://www.easemytrip.com/");
    await page.locator("a[class*=_actvrmenu]").click();

    await page.locator("input#FromSector_show").click();
    await page.locator("input#a_FromSector_show").pressSequentially("Coimbatore");
    await page.getByText("Coimbatore(CJB)").click();


    await page.locator("#a_Editbox13_show").click();
    await page.locator("#a_Editbox13_show").pressSequentially("Chennai");
    await page.getByText("Chennai(MAA)").click();

    await page.locator("//div[@class='box']").getByText(`${day}`, { exact: true }).click();
    await page.locator(".srchBtnSe").click();

    const firstAvailableFlightName = await page.locator("div.air_nmm_txt").first().locator("h6").textContent();
    const firstAvailableFlightNumber = await page.locator("div.air_nmm_txt").first().locator("span").textContent();
    console.log(`First Flight Detail For Normal Citizen : ${firstAvailableFlightName}-${firstAvailableFlightNumber}`);

    await page.locator(".ng-star-inserted .container_ckbx").nth(2).click();
    await page.getByRole('button', { name: 'SEARCH' }).click();

    const count = await page.locator("div.air_nmm_txt").count();

    const lastAvailableFlightName = await page.locator("div.air_nmm_txt").last().locator("h6").textContent();
    const lastAvailableFlightNumber = await page.locator("div.air_nmm_txt").last().locator("span").textContent();
    console.log(`Last Flight Detail For Senior Citizen : ${lastAvailableFlightName}-${lastAvailableFlightNumber}`);

});
