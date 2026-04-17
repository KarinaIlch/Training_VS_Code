import SalaryPageHomework from "../pages/salary.page.homework";

describe ('Webdriverio salary page', () => {
    xit('should show salary page and check text', async () => {
    console.log('started salary test')

    await browser.url('https://dou.ua/')
    await SalaryPageHomework.clickOnSalariesBtn()
    console.log('click on salary btn')

    await expect(SalaryPageHomework.allSpecialization).toHaveText('Усі спеціалізації')
    console.log('text is correct')
    })
})