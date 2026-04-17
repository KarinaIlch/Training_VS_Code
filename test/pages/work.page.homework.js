class WorkPageHomework {

    get workBtn() { return $('a[href="https://jobs.dou.ua/"]')}
    get workSearchBtn() { return $('input.dui-button.btn-search[value="Знайти"]') }
    get numberOfVacancies() { return $('.b-inner-page-header h1') }

    async clickOnWorkBtn() {
    await this.workBtn.waitForClickable({ timeout: 10000 })
    await this.workBtn.click()
    }

    async clickOnSearchBtn() {
    await this.workSearchBtn.waitForExist({ timeout: 10000 })
    await this.workSearchBtn.waitForClickable({ timeout: 10000 })
    await this.workSearchBtn.click()
    }

    async isVisibleNumberOfVacancies() {
    await this.numberOfVacancies.waitForExist({ timeout: 10000 })
    await this.numberOfVacancies.waitForDisplayed({ timeout: 10000 })
    await expect(this.numberOfVacancies).toBeDisplayed()
    }
}

export default new WorkPageHomework()