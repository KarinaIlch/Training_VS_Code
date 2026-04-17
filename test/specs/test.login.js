import LoginPage from '../pages/login.page.js'

describe('Webdriverio login page', () => {
    xit('should show addValue command', async () => {
        await browser.url('https://the-internet.herokuapp.com/login')

        await LoginPage.setUsernameInput('123')
        await LoginPage.addUsernameInput('hello')

        await expect(LoginPage.username).toHaveValue('123hello')

        await LoginPage.setPasswordInput('SuperSecretPassword!')
        await LoginPage.clickOnLoginBtn()
    })
})