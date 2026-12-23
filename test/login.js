
const { Builder, By, until } = require("selenium-webdriver");
const assert = require("assert");

describe("Belajar Bareng - Login Testing", function () {

    let driver;

    // Membuka browser sebelum test
    beforeEach(async function () {
        driver = await new Builder()
            .forBrowser("chrome")
            .build();
    });

    it("Should login successfully with valid credentials", async function () {

        // 1. Buka halaman Login
        await driver.get("https://belajar-bareng.onrender.com/");

        // 2. Tunggu sampai halaman Login siap
        let usernameInput = await driver.wait(
            until.elementLocated(By.id("username")),
            15000
        );

        let passwordInput = await driver.findElement(
            By.id("password")
        );

        let loginButton = await driver.findElement(
            By.id("sign-in-submit")
        );

        // 3. Masukkan username dan password
        await usernameInput.sendKeys("belajarbareng");
        await passwordInput.sendKeys("belajarbareng");

        // 4. Klik tombol Sign In
        await loginButton.click();

        // 5. Tunggu sampai halaman List Users muncul
        let listUsersTitle = await driver.wait(
            until.elementLocated(By.id("list-users-title")),
            15000
        );

        await driver.wait(
            until.elementIsVisible(listUsersTitle),
            10000
        );

        // 6. Assertion 1: Periksa apakah judul List Users tampil
        assert.strictEqual(
            await listUsersTitle.isDisplayed(),
            true
        );

        // 7. Assertion 2: Periksa teks judul halaman
        let title = await listUsersTitle.getText();

        assert.strictEqual(
            title,
            "List Users"
        );

    });

    // Menutup browser setelah test
    afterEach(async function () {
        if (driver) {
            await driver.quit();
        }
    });

});
