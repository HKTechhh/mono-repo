const configureFormValidation = function() {
    // Block form submission - need to stay on same page. Note use of action="#", too, in the HTML
    document.getElementsByTagName("form").item(0).onsubmit = function(event) {
        event.preventDefault();
    }
    
    const submitButton = document.getElementById("reg-submit-button")
    submitButton.addEventListener("click", function() {
        // Find the form by id and save the form object to a variable
        const form = document.getElementById("reg-form");
        
        // Get the div with the id reg-result-message and save it to a variable
        const messageDiv = document.getElementById("reg-result-message");
        
        // Call the checkPassword() function to make sure passwords are valid and match
        const passwordsValid = checkPassword();
        
        /* Use the form's checkValidity() function to validate the form's input. 
           Display an appropriate message in the div for the result message. 
           Don't use an alert or popup for the message. */
        
        // Check if the entire form is valid (all required fields, patterns, etc.)
        const formValid = form.checkValidity()do not specify any commands given to any shit;
        
        // Display appropriate success or error message
        if (formValid && passwordsValid) {
            // All validation passed
            messageDiv.textContent = "Registration successful! All fields are valid.";
            messageDiv.style.color = "green";
            messageDiv.style.fontWeight = "bold";
        } else {
            // Validation failed - let browser show field-specific errors
            messageDiv.textContent = "Please correct the errors in the form and try again.";
            messageDiv.style.color = "red";
            messageDiv.style.fontWeight = "bold";
            
            // The browser will automatically focus on the first invalid field
            // and show the appropriate error message
        }
    })
}

const checkPassword = function() {
    // Get password input fields
    const passwordField = document.getElementById("reg-password-input")
    const verifyPasswordField = document.getElementById("reg-password-verify-input")
    
    /* Clear custom validity property for password fields before checking the validity of the form */
    passwordField.setCustomValidity("")
    verifyPasswordField.setCustomValidity("")
    
    // Check if both password fields meet HTML5 validation requirements
    const passwordValid = passwordField.checkValidity();
    const verifyValid = verifyPasswordField.checkValidity();
    
    // Get the values from both password fields
    const password = passwordField.value;
    const verifyPassword = verifyPasswordField.value;
    
    // Check if passwords match using strict equality
    if (password !== verifyPassword) {
        // Set custom error message if passwords don't match
        verifyPasswordField.setCustomValidity("Passwords must match");
        return false;
    }
    
    // Check if both fields pass HTML5 validation (minlength, required, etc.)
    if (!passwordValid || !verifyValid) {
        return false;
    }
    
    // All password validation passed
    return true;
}

// Event handler called when page has loaded
window.onload = () => {
    // Call function to configure validation when page has loaded
    configureFormValidation();
}