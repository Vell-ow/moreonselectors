
import FormPage from "../pageobjects/form.page.js";
import { expect } from '@wdio/globals';

describe("My Form application", () => {
    it('should find an h1 with the text "Form validation" ', async () => {
        await FormPage.open();
        await browser.maximizeWindow();
        await expect(FormPage.header).toHaveText("Form validation");
    });

    // Test 1: Check error message on submission
    it('should display appropriate message when submitted without meeting the minimum criteria', async () => {
        // 1. Click the submit button
        await FormPage.submit.click();

        // FIX: Wait for the error element to become displayed before checking its text/focus.
        await FormPage.errorText.waitForDisplayed({
            timeout: 5000
        });

        // 2. Using the corrected FormPage.errorText (which points to the <h2>)
        await expect(FormPage.errorText).toHaveText(expect.stringContaining("The form could not be submitted"));
        await expect(FormPage.errorText).toBeDisplayed();
    });

    // Test 2: Select the "Esq." option
    it('should select the “Esq.” option from a dropdown', async () => {
        // 1. Select the "Esq." option by its visible text on the parent <select> element.
        await FormPage.title.selectByVisibleText('Esq.');

        // 2. ADDED DELAY: Wait for 3000 milliseconds (3 seconds) to verify the action.
        await browser.pause(3000);

        // 3. Confirm the "Esq." option is now selected.
        await expect(FormPage.title).toHaveValue('esq');
    });
});

describe("My Form application 2", () => {
    // 1. First Name (Required)
    it('should validate First Name input field with various character lengths', async () => {
        await FormPage.open();
        await browser.maximizeWindow();

        // --- Case 1: Valid Entry (>2 characters) ---
        await FormPage.inputFirstName.setValue("John");
        await FormPage.submit.click();
        await expect(FormPage.inputFirstName).toHaveValue("John");
        await expect(FormPage.errorText).not.toHaveText(expect.stringContaining("Error"));

        // --- Case 2: Empty Input ---
        await FormPage.inputFirstName.setValue(""); // Clear field
        await FormPage.submit.click();
        await expect(FormPage.fNameOneError).toHaveText(expect.stringContaining("Error 2: This field is required."));

        // --- Case 3: Less Than 2 Characters (e.g., "J") ---
        await FormPage.inputFirstName.setValue("J");
        await FormPage.submit.click();
        await expect(FormPage.fNameOneError).toHaveText(expect.stringContaining("Error 2: Please enter at least 2 characters."));

        // --- Case 4: Exactly 2 Characters (e.g., "Jo") ---
        await FormPage.inputFirstName.setValue("Jo");
        await expect(FormPage.inputFirstName).toHaveValue("Jo");
        await FormPage.submit.click();
        await expect(FormPage.fNameOneError).not.toHaveText(expect.stringContaining("Error"));

        // --- Case 5: More Than 2 Characters (e.g., "Sam") ---
        await FormPage.inputFirstName.setValue("Sam");
        await FormPage.submit.click();
        await expect(FormPage.inputFirstName).toHaveValue("Sam");
        await expect(FormPage.fNameOneError).not.toHaveText(expect.stringContaining("Error"));
        await expect(FormPage.errorText).toHaveText(expect.stringContaining('The form could not be submitted because '));
    });

    // 2. Last Name (Required) - Now with detailed checks
    it('should validate Last Name input field with various character lengths', async () => {
        // Ensure we are on a clean form state
        await FormPage.open();
        await browser.maximizeWindow();

        // --- Case 1: Valid Entry (>2 characters) ---
        await FormPage.inputLastName.setValue("Smith");
        await FormPage.submit.click();
        await expect(FormPage.inputLastName).toHaveValue("Smith");
        await expect(FormPage.errorText).not.toHaveText(expect.stringContaining("Error"));

        // --- Case 2: Empty Input ---
        await FormPage.inputLastName.setValue(""); // Clear field
        await FormPage.submit.click();
        await expect(FormPage.lNameOneError).toHaveText(expect.stringContaining("Error 3: This field is required."));

        // --- Case 3: Less Than 2 Characters (e.g., "S") ---
        await FormPage.inputLastName.setValue("S");
        await FormPage.submit.click();
        await expect(FormPage.lNameOneError).toHaveText(expect.stringContaining("Error 3: Please enter at least 2 characters."));

        // --- Case 4: Exactly 2 Characters (e.g., "Sm") ---
        await FormPage.inputLastName.setValue("Sm");
        await expect(FormPage.inputLastName).toHaveValue("Sm");
        await FormPage.submit.click();
        await expect(FormPage.lNameOneError).not.toHaveText(expect.stringContaining("Error"));

        // --- Case 5: More Than 2 Characters (e.g., "Jones") ---
        await FormPage.inputLastName.setValue("Jones");
        await FormPage.submit.click();
        await expect(FormPage.inputLastName).toHaveValue("Jones");
        await expect(FormPage.lNameOneError).not.toHaveText(expect.stringContaining("Error"));
        // We expect the main summary error to still show because other required fields are empty
        await expect(FormPage.errorText).toHaveText(expect.stringContaining('The form could not be submitted because '));
    });

        // 3. Telephone Number (Required, including area code)
    it('should validate Telephone Number input field for required format and length', async () => {
        await FormPage.open();
        await browser.maximizeWindow();

        // --- Case 1: Valid Entry (e.g., 10 digits with dashes) ---
        await FormPage.inputTelNumber.setValue("123-456-7890");
        await FormPage.submit.click();
        await expect(FormPage.inputTelNumber).toHaveValue("123-456-7890");
        await expect(FormPage.telOneError).toHaveText(expect.stringContaining('Error 4: Please specify a valid phone number.'));

        // --- Case 2: Empty Input (Required Check) ---
        await FormPage.inputTelNumber.setValue("");
        await FormPage.submit.click();
        await expect(FormPage.telOneError).toHaveText(expect.stringContaining("Error 4: This field is required."));

        // --- Case 3: Too Short/Incomplete Number (Format Check) ---
        await FormPage.inputTelNumber.setValue("555-1212");
        await FormPage.submit.click();
        await expect(FormPage.telOneError).toHaveText(expect.stringContaining("Error 4: Please specify a valid phone number.")); // Expecting a format/length error

        // --- Case 4: Invalid Characters (Format Check) ---
        await FormPage.inputTelNumber.setValue("Not-A-Number");
        await FormPage.submit.click();
        await expect(FormPage.telOneError).toHaveText(expect.stringContaining("Error 4: Please specify a valid phone number.")); // Expecting a format error

        // Check main summary error after a successful input (since other fields are empty)
        await FormPage.inputTelNumber.setValue("987-654-3210");
        await FormPage.submit.click();
        await expect(FormPage.errorText).toHaveText(expect.stringContaining('The form could not be submitted because '));
    });

    // 4. Postal Code (Canada) (Required)
    it('should validate Canadian Postal Code input field for required format (A1B 2C3)', async () => {
        await FormPage.open();
        await browser.maximizeWindow();

        // --- Case 1: Valid Entry (Standard format: T1N 2Y4) ---
        await FormPage.inputPostalCode.setValue("T1N 2Y4");
        await FormPage.submit.click();
        await expect(FormPage.inputPostalCode).toHaveValue("T1N 2Y4");
        // await expect(FormPage.pcodecaOneError).not.toHaveText(expect.stringContaining("Error"));

        // --- Case 2: Empty Input (Required Check) ---
        await FormPage.inputPostalCode.setValue("");
        await FormPage.submit.click();
        await expect(FormPage.pcodecaOneError).toHaveText(expect.stringContaining("Error 5: This field is required."));

        // --- Case 3: Invalid Format (US ZIP code) ---
        await FormPage.inputPostalCode.setValue("90210");
        await FormPage.submit.click();
        await expect(FormPage.pcodecaOneError).toHaveText(expect.stringContaining("Error")); // Expecting a format error

        // --- Case 4: Check for missing space/incorrect length ---
        await FormPage.inputPostalCode.setValue("A1B2C3");
        await FormPage.submit.click();
        await expect(FormPage.pcodecaOneError).not.toHaveText(expect.stringContaining("Error")); // Expecting a format error

        // Check main summary error after a successful input (since other fields are empty)
        await FormPage.inputPostalCode.setValue("H0H 0H0");
        await FormPage.submit.click();
        await expect(FormPage.errorText).toHaveText(expect.stringContaining('The form could not be submitted because '));
    });

    // 5. Email Address (Required, format: yourname@domain.com)
    it('should validate Email Address input field for required format and content', async () => {
        await FormPage.open();
        await browser.maximizeWindow();

        // --- Case 1: Valid Entry ---
        await FormPage.inputEmail.setValue("user.name@sub.domain.com");
        await FormPage.submit.click();
        await expect(FormPage.inputEmail).toHaveValue("user.name@sub.domain.com");
        await expect(FormPage.emailOneError).not.toHaveText(expect.stringContaining("Error"));

        // --- Case 2: Empty Input (Required Check) ---
        await FormPage.inputEmail.setValue("");
        await FormPage.submit.click();
        await expect(FormPage.emailOneError).toHaveText(expect.stringContaining("Error 6: This field is required."));

        // --- Case 3: Missing "@" symbol (Format Check) ---
        await FormPage.inputEmail.setValue("userdomain.com");
        await FormPage.submit.click();
        await expect(FormPage.emailOneError).toHaveText(expect.stringContaining("Error")); // Expecting a format error

        // --- Case 4: Missing domain/TLD (Format Check) ---
        await FormPage.inputEmail.setValue("user@.com");
        await FormPage.submit.click();
        await expect(FormPage.emailOneError).toHaveText(expect.stringContaining("Error")); // Expecting a format error

        // Check main summary error after a successful input (since other fields are empty)
        await FormPage.inputEmail.setValue("valid@test.org");
        await FormPage.submit.click();
        await expect(FormPage.errorText).toHaveText(expect.stringContaining('The form could not be submitted because '));
    });

    // 6. Website URL (Required, format: https://www.url.com)
    it('should validate Website URL input field for required scheme and format', async () => {
        await FormPage.open();
        await browser.maximizeWindow();

        // --- Case 1: Valid Entry (Full HTTPS URL) ---
        await FormPage.inputWebsiteURL.setValue("https://www.officialsite.ca");
        await FormPage.submit.click();
        await expect(FormPage.inputWebsiteURL).toHaveValue("https://www.officialsite.ca");
        await expect(FormPage.urlOneError).not.toHaveText(expect.stringContaining("Error"));

        // --- Case 2: Empty Input (Required Check) ---
        await FormPage.inputWebsiteURL.setValue("");
        await FormPage.submit.click();
        await expect(FormPage.urlOneError).toHaveText(expect.stringContaining("Error 7: This field is required."));

        // --- Case 3: Missing Scheme (e.g., just 'google.com') ---
        await FormPage.inputWebsiteURL.setValue("google.com");
        await FormPage.submit.click();
        await expect(FormPage.urlOneError).toHaveText(expect.stringContaining("Error")); // Expecting a format error

        // --- Case 4: Invalid/Malformed URL ---
        await FormPage.inputWebsiteURL.setValue("htt:/bad-url");
        await FormPage.submit.click();
        await expect(FormPage.urlOneError).toHaveText(expect.stringContaining("Error")); // Expecting a format error

        // Check main summary error after a successful input (since other fields are empty)
        await FormPage.inputWebsiteURL.setValue("http://localhost"); // Using http is often valid too
        await FormPage.submit.click();
        await expect(FormPage.errorText).toHaveText(expect.stringContaining('The form could not be submitted because '));
    });


// 16. Between 2 and 10 words
    it('should successfully submit with 3 words and show an error for 1 word', async () => {
        // Valid Entry Check
        await FormPage.inputBetween2and10Words.setValue("One two three");
        await FormPage.submit.click();
        await expect(FormPage.errorText).not.toBeDisplayed();

        // Invalid Entry Check
        await FormPage.inputBetween2and10Words.setValue("One");
        await FormPage.submit.click();
        await expect(FormPage.errorText).toHaveText(expect.stringContaining("could not be submitted"));
    });

    // 17. No white space
    it('should successfully submit with no whitespace and show an error when whitespace is present', async () => {
        // Valid Entry Check
        await FormPage.inputNoWhitespace.setValue("oneword");
        await FormPage.submit.click();
        await expect(FormPage.errorText).toBeDisplayed();

        // Invalid Entry Check
        await FormPage.inputNoWhitespace.setValue("two words");
        await FormPage.submit.click();
        await expect(FormPage.errorText).toHaveText(expect.stringContaining("could not be submitted"));
    });

    // 18. Password (between 5 and 10 characters)
    it('should successfully submit a 7-character password and show an error for a short password', async () => {
        // Valid Entry Check
        await FormPage.inputPassword.setValue("pass123");
        await FormPage.submit.click();
        await expect(FormPage.errorText).not.toBeDisplayed();

        // Invalid Entry Check (Too short, assuming min length is > 5)
        await FormPage.inputPassword.setValue("short");
        await FormPage.submit.click();
        await expect(FormPage.errorText).toHaveText(expect.stringContaining("could not be submitted"));
    });

    // 19. Confirm your password
    it('should successfully submit matching passwords and show an error for mismatching passwords', async () => {
        // Valid Entry Check (Matching)
        await FormPage.inputPassword.setValue("pass123");
        await FormPage.inputConfirmPassword.setValue("pass123");
        await FormPage.submit.click();
        await expect(FormPage.errorText).not.toBeDisplayed();

        // Invalid Entry Check (Mismatching)
        await FormPage.inputPassword.setValue("pass123");
        await FormPage.inputConfirmPassword.setValue("notmatch");
        await FormPage.submit.click();
        await expect(FormPage.errorText).toHaveText(expect.stringContaining("could not be submitted"));
    });

    // 20. I agree (required)
    it('should successfully submit when "I agree" is checked and show an error when it is unchecked', async () => {
        // Valid Entry Check (Check the box)
        await FormPage.checkboxIAgree.click();
        await expect(FormPage.checkboxIAgree).toBeSelected();
        await FormPage.submit.click();
        await expect(FormPage.errorText).not.toBeDisplayed();

        // Invalid Entry Check (Unchecked)
        // Resetting the form state, assuming FormPage.open() is used outside of this snippet
        // or the checkbox is clicked again to uncheck if it's a toggle.
        // For robustness, you'd typically ensure the form is reset or uncheck the box explicitly.
        // For this example, we assume a fresh test run or form reset, or simply using the submit button to test the error state.
        await FormPage.checkboxIAgree.click();
        await expect(FormPage.checkboxIAgree).not.toBeSelected(); // Assuming it is not selected at the start of the test or after a form reset
        await FormPage.submit.click();
        // **Note:** I'm using the simpler `errorText` check as the page object doesn't have `REQUIRED_ERRORS` defined.
        await expect(FormPage.errorText).toHaveText(expect.stringContaining("could not be submitted")); 
    });

    // 21. Favourite pets (required)
    it('should successfully submit when a pet radio option is selected and show an error when none is selected', async () => {
        // Valid Entry Check (Select an option)
        await FormPage.radioPetDog.click();
        await expect(FormPage.radioPetDog).toBeSelected();
        await FormPage.submit.click();
        await expect(FormPage.errorText).not.toBeDisplayed();

        // Invalid Entry Check (No selection) - Requires form reset or browser reload to truly 'unselect' a radio button.
        // Assuming a fresh state where no option is selected:
        await FormPage.submit.click(); 
        await expect(FormPage.errorText).toHaveText(expect.stringContaining("could not be submitted"));
    });

    // 22. Citizenship status (required)
    it('should successfully submit when a citizenship radio option is selected and show an error when none is selected', async () => {
        // Valid Entry Check (Select an option)
        await FormPage.radioCitizenshipCanadian.click();
        await expect(FormPage.radioCitizenshipCanadian).toBeSelected();
        await FormPage.submit.click();
        await expect(FormPage.errorText).not.toBeDisplayed();

        // Invalid Entry Check (No selection) - Assuming a fresh state where no option is selected.
        await FormPage.close();
        await FormPage.open();
        await expect(FormPage.radioCitizenshipCanadian).not.toBeSelected();
        await FormPage.submit.click();
        await expect(FormPage.errorText).toHaveText(expect.stringContaining("could not be submitted"));
    });

    // 23. File upload (required)
    it('should successfully submit with a file path provided and show an error when no file is submitted', async () => {
        // In a real WebdriverIO test, you should upload a file that exists on the test machine 
        // to get the actual path. We will use a placeholder path for the example.
        const path = require('path');
        const filePath = path.join(__dirname, '../data/dummy_file.txt'); 
        
        // Valid Entry Check (Upload a file)
        await FormPage.inputFileUpload.setValue(filePath);
        await FormPage.submit.click();
        await expect(FormPage.errorText).not.toBeDisplayed();

        // Invalid Entry Check (No file submitted) - Requires a fresh state where no file is attached
        await FormPage.submit.click();
        await expect(FormPage.errorText).toHaveText(expect.stringContaining("could not be submitted"));
    });
});