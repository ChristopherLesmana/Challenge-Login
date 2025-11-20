const LoginPage = require('../pageobjects/login.page');
const SecurePage = require('../pageobjects/secure.page');

describe('Practice Test Automation Login Challenge', () => {

    it('TC1: Should login with valid credentials', async () => {
        await LoginPage.open();

        await LoginPage.login('student', 'Password123');

        await expect(browser).toHaveUrl(expect.stringContaining('logged-in-successfully'));

        await expect(SecurePage.messageElement).toBeExisting();
        await expect(SecurePage.messageElement).toHaveText('Logged In Successfully');

        await expect(SecurePage.btnLogout).toBeDisplayed();
    });

    it('TC2: Should show error for incorrect username', async () => {
        await LoginPage.open();

        await LoginPage.login('incorrectUser', 'Password123');

        await expect(LoginPage.errorMessage).toBeDisplayed();
        
        await expect(LoginPage.errorMessage).toHaveText('Your username is invalid!');
    });

   
    it('TC3: Should show error for incorrect password', async () => {
        await LoginPage.open();
        await LoginPage.login('student', 'incorrectPassword');
        await expect(LoginPage.errorMessage).toBeDisplayed();
        await expect(LoginPage.errorMessage).toHaveText('Your password is invalid!');
    });
});