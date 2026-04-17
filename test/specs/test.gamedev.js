import MainPage from "../pages/main.page.js"
import GameDevPage from "../pages/gamedev.page.js";
import GameDevTopRatesPage from "../pages/gamedev.Toprates.page.js";

describe.skip ("Webdriverio main page", () => {

    it("done", async () => {
        await browser.url('https://dou.ua');
        console.log('started gamedev test')

        await MainPage.clickOnBandBtn()
        console.log('clicked band btn')
        // await browser.pause(2000)

        await MainPage.clickOnForumBtn()
        console.log('clicked forum btn')
        // await browser.pause(2000)

        await MainPage.clickOnGameDevBtn()
        console.log('clicked game dev btn')
        // await browser.pause(2000)

        await GameDevPage.clickOnTopGamesRateLink()
        console.log('clicked top games rate link')

        expect(GameDevTopRatesPage.title).toHaveValue("Матеріали на тему «ігри місяця»")
        console.log('title is correct')
    });
});
