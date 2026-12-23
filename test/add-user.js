
const { Builder, By, until } = require("selenium-webdriver");
const assert = require("assert");

describe("Belajar Bareng - Add User Testing", function () {

    let driver;

    // Membuka browser sebelum test
    beforeEach(async function () {
        driver = await new Builder()
            .forBrowser("chrome")
            .build();
    });

    it("Should add a new user successfully", async function () {

        // 1. Buka halaman Login
        await driver.get("https://belajar-bareng.onrender.com/");

        // 2. Login terlebih dahulu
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

        await usernameInput.sendKeys("belajarbareng");
        await passwordInput.sendKeys("belajarbareng");
        await loginButton.click();

        // 3. Tunggu halaman List Users tampil
        await driver.wait(
            until.elementLocated(By.id("list-users-title")),
            15000
        );

        // 4. Klik tombol Add
        let addButton = await driver.wait(
            until.elementLocated(By.id("add-user-button")),
            10000
        );

        await addButton.click();

        // 5. Tunggu form Add User tampil
        let addUsername = await driver.wait(
            until.elementLocated(By.id("add-username")),
            10000
        );

        let addAge = await driver.findElement(
            By.id("add-user-age")
        );

        let submitButton = await driver.findElement(
            By.id("submit-new-user")
        );

        // 6. Siapkan data user baru
        const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

        const randomLetters = Array.from(
            { length: 8 },
            () => letters[Math.floor(Math.random() * letters.length)]
        ).join("");

        const newUsername = "QA" + randomLetters;
        const newAge = "25";

        // 7. Isi form Add User
        await addUsername.sendKeys(newUsername);
        await addAge.sendKeys(newAge);

        // 8. Klik Submit
        await submitButton.click();
        
        // 9. Tunggu notifikasi berhasil muncul
        let successToast = await driver.wait(
            until.elementLocated(
                By.css('[data-testid="toast-content"]')
            ),
            10000
        );

        // Tunggu notifikasi terlihat
        await driver.wait(
            until.elementIsVisible(successToast),
            5000
        );

        // 10. Assertion 1: Pastikan notifikasi tampil
        assert.strictEqual(
            await successToast.isDisplayed(),
            true
        );

        // 11. Assertion 2: Pastikan pesan berhasil sesuai
        let toastMessage = await successToast.getText();

        assert.strictEqual(
            toastMessage,
            `User successfully added, Hi ${newUsername}!`
        );

    });

});
