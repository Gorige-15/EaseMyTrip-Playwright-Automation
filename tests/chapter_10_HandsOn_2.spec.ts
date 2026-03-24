import { test } from '@playwright/test';

test("HandsON 2", async ({ page }) => {

    await page.goto("https://www.easemytrip.com/");

    await page.locator("//a[@href='/hotels/']").click();
    await page.locator("span.hp_city").click();
    await page.locator("#txtCity").pressSequentially("Pune", { delay: 200 });
    await page.locator("#autohotelCTPNQcity0").first().click();

    const todaysDate = new Date();
    const date = todaysDate.getDate();
    console.log(date);
    todaysDate.setDate(todaysDate.getDate() + 1);
    const laterdate = todaysDate.getDate();
    console.log(laterdate);

    await page.locator(".htl_dates p.fnt13").first().click();
    const calender = page.locator("#ui-datepicker-div");

    await calender.getByText(`${date}`, { exact: true }).first().click();
    await calender.getByText(`${laterdate}`, { exact: true }).first().click();

    await page.locator("#Adults_room_1_1_plus").click();
    await page.locator("#exithotelroom").click();
    await page.locator("#btnSearch").click();
    await page.waitForTimeout(20 * 1000);

    const firstHotelLocator = page.locator(".htl-nm").first();
    const firstHotel = await firstHotelLocator.textContent();
    console.log(`First Hotel Name :${firstHotel}`);

    await page.locator(".uparr").click();
    await page.locator("#lth").click();

    await page.waitForTimeout(20 * 1000);

    const tenthHotelLocator = page.locator(".htl-nm").nth(9);
    const tenthHotel = await tenthHotelLocator.textContent();
    console.log(`Tenth Hotel Name :${tenthHotel}`);

    //await page.pause();

})