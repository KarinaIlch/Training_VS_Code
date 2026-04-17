class SalaryPageHomework {
    
    get salariesBtn() { return $('a[href="https://jobs.dou.ua/salaries/"]') }
    get allSpecialization() { return $('//div[contains(text(),"Усі спеціалізації")]')
}
    async clickOnSalariesBtn() {
        await this.salariesBtn.waitForExist({ timeout: 10000 })
        await this.salariesBtn.waitForClickable({ timeout: 10000 })
        await this.salariesBtn.click()
    }
}

export default new SalaryPageHomework()


