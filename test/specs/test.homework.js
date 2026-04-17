import { browser, expect } from '@wdio/globals'

describe('Webdriver API page', () => {

xit('should click on API button and go to API page', async () => {
    await browser.url('https://webdriver.io');

    let apiButton = await $('a.navbar__link[href="/docs/api"]')
    await apiButton.click()
    await browser.pause(2000)

    await expect(browser).toHaveUrl('https://webdriver.io/docs/api')

});

xit ('should have correct title', async () => {
await browser.url('https://webdriver.io/docs/api')

const title = await browser.getTitle()
console.log(title);

await expect(browser).toHaveTitle('Introduction | WebdriverIO' ) });

xit ('should have correct title in breadcrumbs', async () => {
    await browser.url('https://webdriver.io/docs/api')
  
    let breadcrumb = await $("(//span[contains(@class,'breadcrumbs__link')])[last()]")
    console.log("Title in breadcrumbs: " + await breadcrumb.getText());
    await expect(breadcrumb).toHaveText('Introduction')

}); 

xit('should check that WebDriver has a link', async () => {
    await browser.url('https://webdriver.io/docs/api')
  
    const webDriverLink = await $('a[href="/docs/api/webdriver"]')
    await expect(webDriverLink).toHaveText('WebDriver')

    await webDriverLink.click()
    await expect(browser).toHaveUrl('https://webdriver.io/docs/api/webdriver')
    await browser.pause(2000)

});

xit('should click SearchButton, add value - all is done and close', async () => {
    await browser.url('https://webdriver.io/docs/api')
    let searchButton = await $('.DocSearch-Button')
    await searchButton.click()
   

    let input = await $(".DocSearch-Input")
    await input.addValue("all is")
    await browser.pause(2000)
    await input.addValue(" done")

    await expect(input).toHaveValue("all is done") 


    let closeButton = await $('.DocSearch-Reset')
    await closeButton.click()
    await browser.pause(2000)

});

xit('getAttribute command, set value - all is done and close', async () => {
await browser.url('https://webdriver.io/docs/api')

let searchButton = await $('.DocSearch-Button-Placeholder')
await searchButton.click()
await browser.pause(2000)  

let inputSearch = await $('.DocSearch-Input')

let attribute = await inputSearch.getAttribute("class")
console.log("Attribute is: " + attribute) // outputs: Search

await inputSearch.setValue("all is done")
attribute = await inputSearch.getValue()
await browser.pause(2000)
console.log("Value is: " + attribute) // outputs: all is done

await expect(inputSearch).toHaveValue("all is done")

let closeButton = await $('.DocSearch-Reset')
await closeButton.click()
await browser.pause(2000)  

});

xit ('getLocation command - INFO', async () => {
    await browser.url('https://webdriver.io/docs/api')

    let textLocation = await $('.admonitionHeading_ZWfq')
    let location = await textLocation.getLocation()
    console.log("Location is: " + location) // outputs: x, y

    let xLocation = await textLocation.getLocation("x")
    console.log("Location by x is: " + xLocation) // outputs: x 
    
});

xit ('getText command - paragraph', async () => {
await browser.url('https://webdriver.io/docs/api')

let paragraph = await $('#contribute + p')
let text = await paragraph.getText()

console.log("Text is: " + text)
await expect(paragraph).toHaveText(
    expect.stringContaining('If you feel like you have a good example')
)
});

xit('check that button is clickable, visible, focused, getHTML', async () => {
    await browser.url('https://webdriver.io/docs/api')

    const protocolLink = await $('a[href="/docs/api/protocols"]')
    await browser.pause(2000)

    await protocolLink.scrollIntoView()
    await browser.pause(2000)

    console.log('Is clickable: ' + await protocolLink.isClickable())
    console.log('Is visible: ' + await protocolLink.isDisplayed())
    console.log('Is focused: ' + await protocolLink.isFocused())

    const html = await protocolLink.getHTML()
    console.log('HTML is: ' + html)

    await protocolLink.click()
    await browser.pause(4000)

    await browser.waitUntil(async () => {
    const header = await $('//h2[@id="webdriver-protocol"]')
    return await header.isDisplayed()
}, 5000, "Expected protocol page to be displayed after clicking the link")
})

xit('should check certain elements', async () => {
    await browser.url('https://webdriver.io/community/support')

    const overflow = await $('a[href="#stack-overflow"]')
    await expect(overflow).toBeExisting()
})

xit('should find element using contains', async () => {
    await browser.url('https://webdriver.io/blog')

    const link = await $('//a[contains(@href, "blog")]')
    await expect(link).toBeExisting()
})

xit('should find element by text', async () => {
    await browser.url('https://webdriver.io')

    const element = await $('//a[contains(text(), "Docs")]')
    await expect(element).toBeDisplayed()
})

xit('should find element using multiple conditions', async () => {
    await browser.url('https://webdriver.io/blog')

    const element = await $('//a[@href and contains(@href, "blog")]')
    await expect(element).toBeExisting()
})

});
