import { $ } from '@wdio/globals'
import Page from './page.js';

class formPage extends Page {
    // definte multiple selectors using accessor methods
    get header() {
        return $('#wb-cont'); // uses element with certain text selector
    }
    // email selector for the first (likely example) email input
    get inputEmail() {
        return $("#email1"); // uses CSS query selector
    }
    get submit()
    // submit button towards bottom of page
    {
        return $("input[value='Submit']");
    }
    // Main validation error summary heading
    get errorText()
    {
        return $('#errors-validation-example > h2:nth-child(1)');
    }

    // --- INDIVIDUAL ERROR MESSAGE SELECTORS ---

    // Name and contact fields
    get fNameOneError()
    {
        return $('#fname1-error'); // First Name error message
    }
    get lNameOneError()
    {
        return $('#lname1-error'); // Last Name error message
    }
    get telOneError()
    {
        return $('#tel1-error'); // Telephone number error message
    }
    get pcodecaOneError()
    {
        return $('#pcodeca1-error'); // Canadian Postal Code error message
    }
    get emailOneError()
    {
        return $("//label[@for='email1']//span[@class='label label-danger']"); // Email address error message
    }
    get urlOneError()
    {
        return $('#url1-error'); // Website URL error message
    }

    // Date, Time, and Number fields
    get dateOneError()
    {
        return $('#date1-error'); // Date field error message
    }
    get numberOneError()
    {
        return $('#number1-error'); // Number field error message
    }

    // Complex text and string fields
    get anOneError()
    {
        return $('#an1-error'); // Alphanumeric field error message
    }
    get numericOneError()
    {
        return $('#numeric1-error'); // Numeric digits only error message
    }
    get lettersOneError()
    {
        return $('#letters1-error'); // Letters only field error message
    }
    get textOneError()
    {
        return $('#text1-error'); // Letters with punctuation field error message
    }
    get wordOneError()
    {
        return $('#word1-error'); // Max 10 words field error message
    }
    get wordTwoError()
    {
        return $('#word2-error'); // Min 2 words field error message
    }
    get noWhitespaceOneError()
    {
        return $('#nowhitespace1-error'); // No whitespace field error message
    }

    // Password fields
    get passwordOneError()
    {
        return $('#password1-error'); // Password field error message
    }
    get passwordTwoError()
    {
        return $('#password2-error'); // Confirm Password field error message (Note: input is 'passwordconfirm')
    }

    // Checkboxes and radio buttons
    get agreeOneError()
    {
        return $('#agree1-error'); // I Agree checkbox error message
    }
    get animalOneError()
    {
        return $('#animal1-error'); // Favourite Pet radio button error message (specific option)
    }
    get statusError()
    {
        return $('#status-error'); // Citizenship Status radio group error message
    }
    get fileOneError()
    {
        return $('#file1-error'); // File upload error message
    }


    /**
     * Getter for the Title dropdown and the nested 'esq' option.
     * Structured to support FormPage.title.esq access.
     */
    get title() {
        const titleElement = $('#title1');
        // Define the nested 'esq' property directly on the element object
        titleElement.esq = $('option[value="esq"]');
        return titleElement;
    }
    /**
     * a method to encapsule automation code to interact with the page
     * e.g. to enter in a valid email
     */
    async emailInput(input) { // uses inputEmail selector and accepts an 'input' argument
        await this.inputEmail.setValue(input);
        await this.submit.click();
    }
    /**
     * overwrite specific options to adapt it to page object
     */
    open() {
        return super.open('');
    }

    // --- NEW SELECTORS ADDED BELOW (Input Fields) ---

    // Text Input Fields
    get inputFirstName() {
        return $("input#fname1"); // First name selector
    }
    get inputLastName() {
        return $("input#lname1"); // Last name selector
    }
    get inputTelNumber() {
        return $("input#tel1"); // Telephone number (w/ area code) selector
    }
    get inputPostalCode() {
        return $("input#pcodeca1"); // Postcode (Canada) selector
    }
    get inputWebsiteURL() {
        return $("input#url1"); // Website URL selector
    }
    get inputDate() {
        return $("input#date1"); // Date selector
    }
    get inputTime() {
        return $("input#time1"); // Time selector
    }
    get inputNumberStep() {
        return $("input#number1"); // Number between -1 and 1 by step 0.1 selector
    }
    get inputAlphanumeric() {
        return $("input#an1"); // Alphanumeric (at least 4 characters) string selector
    }
    get inputNumeric() {
        return $("input#numeric1"); // Numeric digits only selector
    }
    get inputLettersOnly() {
        return $("input#letters1"); // Letters only selector
    }
    get inputLettersPunctuation() {
        return $("input#text1"); // Letters with punctuation selector
    }

    get inputMax10Words() {
        return $("input[@name='word1']"); // input of max 10 words selector (XPath style)
    }

    get inputMin2Words() {
        return $("input[@name='word2']"); // input of min 2 words selector (XPath style)
    }
    get inputBetween2and10Words() {
        return $("input[@name='word3']"); // input of between 2 and 10 words selector
    }
    get inputNoWhitespace() {
        return $("input#nowhitespace1"); // no whitespace selector
    }
    get inputPassword() {
        return $("input#password1"); // Password selector
    }
    get inputConfirmPassword() {
        return $("input#passwordconfirm"); // Password confirmation selector
    }

    // Checkboxes, Radio Buttons, and File Input
    get checkboxIAgree() {
        return $("input#agree1"); // 'I Agree' checkbox selector
    }
    get radioFavouritePets() {
        return $("input#animal"); // Selector for the Favourite Pets radio group
    }
    get radioPetDog() {
        return $("input#animal1"); // Specific 'Dog' option
    }
    get radioCitizenshipStatus() {
        return $("input#status"); // Selector for the Citizenship Status radio group
    }
    get radioCitizenshipCanadian() {
        return $("input#status1"); // Specific 'Canadian' option
    }
    get inputFileUpload() {
        return $("input#file1"); // File input selector
    }
}
export default new formPage();
