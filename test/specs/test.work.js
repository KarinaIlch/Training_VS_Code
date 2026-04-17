import WorkPageHomework from "../pages/work.page.homework";

describe ('Webdriverio work page', () => {
    it ('should show work page, check search button and number of vacancies', async () => {
    console.log('1 start')

    await browser.url('https://dou.ua/')
    console.log('2 open dou')

    await WorkPageHomework.clickOnWorkBtn()
    console.log('3 clicked work')

    await expect(browser).toHaveUrl(expect.stringContaining('jobs.dou.ua'))
    console.log('4 url ok')

    await WorkPageHomework.clickOnSearchBtn()
    console.log('5 clicked search')

    await WorkPageHomework.isVisibleNumberOfVacancies()
    console.log('6 vacancies visible')
})
})