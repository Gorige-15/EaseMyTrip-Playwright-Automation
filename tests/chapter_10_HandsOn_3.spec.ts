import { test } from '@playwright/test';

test("HandsON 3", async ({ page }) => {

    await page.goto("https://www.easemytrip.com/");
    await page.locator("#chkHotelOpen").click();
    await page.locator(".srchBtnSe").click();
    await page.waitForTimeout(20 * 1000);
    await page.locator('a[href*="https://fph.easemytrip.com/"]').click();
    await page.locator('.inputdiv').first().click();
    await page.locator('#txtAutoOrgLoc').pressSequentially('Coimbatore', { delay: 200 });
    await page.locator('.mflexcol').first().waitFor();
    await page.locator('.mflexcol').first().click();

    await page.locator('.inputdiv').last().click();
    await page.locator('#txtAutoDesLoc').pressSequentially('Chennai', { delay: 200 });
    await page.locator('.mflexcol').first().waitFor();
    await page.locator('.mflexcol').first().click();

    const todaysDate = new Date();
    todaysDate.setDate(todaysDate.getDate() + 1);
    const date = todaysDate.getDate();
    todaysDate.setDate(todaysDate.getDate() + 1);
    const laterdate = todaysDate.getDate();


    await page.locator('#Oneway').click();
    await page.locator('.mat-calendar-table').waitFor();
    await page.locator('.mat-calendar-table').getByText(`${date}`, { exact: true }).click();

    await page.locator('i.Cal-ico').last().click();
    await page.locator('.mat-calendar-table').getByText(`${laterdate}`, { exact: true }).click();

    await page.locator('.bx-4trv').click();
    await page.locator('#addfff').first().click();
    await page.locator('#addfff').first().click();
    await page.locator('a.dn_btn').first().click();

    await page.locator('div.bx-3dt').last().click();
    await page.locator('#addsss').click();
    await page.locator('#addsrs').click();
    await page.locator('#myDropdown_n').getByText(' Business ').click();
    await page.locator('#traveLer').click();
    await page.locator('.srch-btn-c').click();

    const firstHotel = await page.locator('div._lismin_rig > div').first().locator('.htl_ttl').textContent();
    console.log(`First Hotel : ${firstHotel}`);

    await page.locator('div._detparty').first().click();

    const flightCode = await page.locator('.aircode').first().textContent();
    console.log(`First flight : ${flightCode}`);

})