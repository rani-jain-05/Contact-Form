// ===================================
// FORM VALIDATION - JavaScript
// ===================================

// Get form elements
const form = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const subjectInput = document.getElementById('subject');
const messageInput = document.getElementById('message');
const termsCheckbox = document.getElementById('terms');
const submitBtn = document.getElementById('submitBtn');
const resetBtn = document.getElementById('resetBtn');
const successModal = document.getElementById('successModal');
const closeModalBtn = document.getElementById('closeModal');

// Get error/success message elements
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const phoneError = document.getElementById('phoneError');
const subjectError = document.getElementById('subjectError');
const messageError = document.getElementById('messageError');
const termsError = document.getElementById('termsError');

const nameSuccess = document.getElementById('nameSuccess');
const emailSuccess = document.getElementById('emailSuccess');
const phoneSuccess = document.getElementById('phoneSuccess');
const subjectSuccess = document.getElementById('subjectSuccess');
const messageSuccess = document.getElementById('messageSuccess');

// Stats counters
let validationAttempts = 0;
let validSubmissions = 0;
let errorCount = 0;

// ===================================
// REGEX PATTERNS
// ===================================
const patterns = {
    // Email: standard email format
    email: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    
    // Name: letters, spaces, hyphens, apostrophes (2-50 characters)
    name: /^[a-zA-Z\s'-]{2,50}$/,
    
    // Phone: flexible format (10-15 digits, optional +, -, (), spaces)
    phone: /^[\d\s\-\+\(\)]{10,15}$/,
    
    // Subject: at least 5 characters
    subject: /^.{5,100}$/,
    
    // Special characters check
    specialChars: /[<>{}[\]]/
};

// ===================================
// VALIDATION FUNCTIONS
// ===================================

/**
 * Validate Name Field
 */
function validateName() {
    const value = nameInput.value.trim();
    
    // Clear previous messages
    clearMessages(nameInput, nameError, nameSuccess);
    
    // Check if empty
    if (value === '') {
        showError(nameInput, nameError, 'Name is required');
        return false;
    }
    
    // Check length
    if (value.length < 2) {
        showError(nameInput, nameError, 'Name must be at least 2 characters');
        return false;
    }
    
    if (value.length > 50) {
        showError(nameInput, nameError, 'Name must be less than 50 characters');
        return false;
    }
    
    // Check format (letters, spaces, hyphens, apostrophes only)
    if (!patterns.name.test(value)) {
        showError(nameInput, nameError, 'Name can only contain letters, spaces, hyphens, and apostrophes');
        return false;
    }
    
    // Check for numbers
    if (/\d/.test(value)) {
        showError(nameInput, nameError, 'Name cannot contain numbers');
        return false;
    }
    
    // Check for special characters
    if (patterns.specialChars.test(value)) {
        showError(nameInput, nameError, 'Name contains invalid special characters');
        return false;
    }
    
    // Valid
    showSuccess(nameInput, nameSuccess, 'Valid name');
    return true;
}

/**
 * Validate Email Field
 */
function validateEmail() {
    const value = emailInput.value.trim();
    
    // Clear previous messages
    clearMessages(emailInput, emailError, emailSuccess);
    
    // Check if empty
    if (value === '') {
        showError(emailInput, emailError, 'Email is required');
        return false;
    }
    
    // Check format
    if (!patterns.email.test(value)) {
        showError(emailInput, emailError, 'Please enter a valid email address (e.g., user@example.com)');
        return false;
    }
    
    // Additional checks
    const parts = value.split('@');
    
    // Check if @ exists
    if (parts.length !== 2) {
        showError(emailInput, emailError, 'Email must contain exactly one @ symbol');
        return false;
    }
    
    // Check local part (before @)
    if (parts[0].length < 1) {
        showError(emailInput, emailError, 'Email must have characters before @');
        return false;
    }
    
    // Check domain part (after @)
    if (parts[1].length < 3) {
        showError(emailInput, emailError, 'Email domain is too short');
        return false;
    }
    
    // Check if domain has a dot
    if (!parts[1].includes('.')) {
        showError(emailInput, emailError, 'Email domain must contain a dot (.)');
        return false;
    }
    
    // Check for consecutive dots
    if (value.includes('..')) {
        showError(emailInput, emailError, 'Email cannot contain consecutive dots');
        return false;
    }
    
    // Check for spaces
    if (value.includes(' ')) {
        showError(emailInput, emailError, 'Email cannot contain spaces');
        return false;
    }
    
    // Valid
    showSuccess(emailInput, emailSuccess, 'Valid email address');
    return true;
}

/**
 * Validate Phone Field (Optional)
 */
function validatePhone() {
    const value = phoneInput.value.trim();
    
    // Clear previous messages
    clearMessages(phoneInput, phoneError, phoneSuccess);
    
    // If empty, it's valid (optional field)
    if (value === '') {
        phoneInput.classList.remove('valid', 'invalid');
        return true;
    }
    
    // Remove all non-digit characters for counting
    const digitsOnly = value.replace(/\D/g, '');
    
    // Check minimum length
    if (digitsOnly.length < 10) {
        showError(phoneInput, phoneError, 'Phone number must have at least 10 digits');
        return false;
    }
    
    // Check maximum length
    if (digitsOnly.length > 15) {
        showError(phoneInput, phoneError, 'Phone number is too long');
        return false;
    }
    
    // Check format
    if (!patterns.phone.test(value)) {
        showError(phoneInput, phoneError, 'Invalid phone number format');
        return false;
    }
    
    // Valid
    showSuccess(phoneInput, phoneSuccess, 'Valid phone number');
    return true;
}

/**
 * Validate Subject Field
 */
function validateSubject() {
    const value = subjectInput.value.trim();
    
    // Clear previous messages
    clearMessages(subjectInput, subjectError, subjectSuccess);
    
    // Check if empty
    if (value === '') {
        showError(subjectInput, subjectError, 'Subject is required');
        return false;
    }
    
    // Check minimum length
    if (value.length < 5) {
        showError(subjectInput, subjectError, 'Subject must be at least 5 characters');
        return false;
    }
    
    // Check maximum length
    if (value.length > 100) {
        showError(subjectInput, subjectError, 'Subject must be less than 100 characters');
        return false;
    }
    
    // Check for special characters that might be malicious
    if (patterns.specialChars.test(value)) {
        showError(subjectInput, subjectError, 'Subject contains invalid special characters');
        return false;
    }
    
    // Valid
    showSuccess(subjectInput, subjectSuccess, 'Valid subject');
    return true;
}

/**
 * Validate Message Field
 */
function validateMessage() {
    const value = messageInput.value.trim();
    
    // Clear previous messages
    clearMessages(messageInput, messageError, messageSuccess);
    
    // Check if empty
    if (value === '') {
        showError(messageInput, messageError, 'Message is required');
        return false;
    }
    
    // Check minimum length
    if (value.length < 10) {
        showError(messageInput, messageError, `Message must be at least 10 characters (current: ${value.length})`);
        return false;
    }
    
    // Check maximum length
    if (value.length > 500) {
        showError(messageInput, messageError, 'Message must be less than 500 characters');
        return false;
    }
    
    // Check for special characters
    if (patterns.specialChars.test(value)) {
        showError(messageInput, messageError, 'Message contains invalid special characters');
        return false;
    }
    
    // Valid
    showSuccess(messageInput, messageSuccess, 'Valid message');
    return true;
}

/**
 * Validate Terms Checkbox
 */
function validateTerms() {
    // Clear previous messages
    clearMessages(null, termsError, null);
    
    if (!termsCheckbox.checked) {
        showError(null, termsError, 'You must agree to the terms and conditions');
        return false;
    }
    
    return true;
}

// ===================================
// HELPER FUNCTIONS
// ===================================

/**
 * Show error message
 */
function showError(input, errorElement, message) {
    if (input) {
        input.classList.remove('valid');
        input.classList.add('invalid');
    }
    
    errorElement.textContent = message;
    errorElement.classList.add('show');
    
    errorCount++;
    updateStats();
}

/**
 * Show success message
 */
function showSuccess(input, successElement, message) {
    if (input) {
        input.classList.remove('invalid');
        input.classList.add('valid');
    }
    
    successElement.textContent = message;
    successElement.classList.add('show');
}

/**
 * Clear messages
 */
function clearMessages(input, errorElement, successElement) {
    if (input) {
        input.classList.remove('valid', 'invalid');
    }
    
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.classList.remove('show');
    }
    
    if (successElement) {
        successElement.textContent = '';
        successElement.classList.remove('show');
    }
}

/**
 * Update statistics
 */
function updateStats() {
    document.getElementById('validationAttempts').textContent = validationAttempts;
    document.getElementById('validSubmissions').textContent = validSubmissions;
    document.getElementById('errorCount').textContent = errorCount;
}

// ===================================
// CHARACTER COUNTER
// ===================================
messageInput.addEventListener('input', function() {
    const charCount = this.value.length;
    const charCountElement = document.getElementById('charCount');
    const charCountContainer = charCountElement.parentElement;
    
    charCountElement.textContent = charCount;
    
    // Update styling based on character count
    if (charCount > 500) {
        charCountContainer.classList.add('error');
        charCountContainer.classList.remove('warning');
    } else if (charCount > 450) {
        charCountContainer.classList.add('warning');
        charCountContainer.classList.remove('error');
    } else {
        charCountContainer.classList.remove('warning', 'error');
    }
});

// ===================================
// REAL-TIME VALIDATION
// ===================================

// Validate on blur (when user leaves the field)
nameInput.addEventListener('blur', validateName);
emailInput.addEventListener('blur', validateEmail);
phoneInput.addEventListener('blur', validatePhone);
subjectInput.addEventListener('blur', validateSubject);
messageInput.addEventListener('blur', validateMessage);

// Also validate on input after first validation attempt
let hasValidated = {
    name: false,
    email: false,
    phone: false,
    subject: false,
    message: false
};

nameInput.addEventListener('input', function() {
    if (hasValidated.name) validateName();
});

emailInput.addEventListener('input', function() {
    if (hasValidated.email) validateEmail();
});

phoneInput.addEventListener('input', function() {
    if (hasValidated.phone) validatePhone();
});

subjectInput.addEventListener('input', function() {
    if (hasValidated.subject) validateSubject();
});

messageInput.addEventListener('input', function() {
    if (hasValidated.message) validateMessage();
});

// ===================================
// FORM SUBMISSION
// ===================================
form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Mark all fields as validated
    hasValidated = {
        name: true,
        email: true,
        phone: true,
        subject: true,
        message: true
    };
    
    // Increment validation attempts
    validationAttempts++;
    updateStats();
    
    // Validate all fields
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPhoneValid = validatePhone();
    const isSubjectValid = validateSubject();
    const isMessageValid = validateMessage();
    const areTermsValid = validateTerms();
    
    // Check if all validations passed
    const isFormValid = isNameValid && isEmailValid && isPhoneValid && 
                       isSubjectValid && isMessageValid && areTermsValid;
    
    if (isFormValid) {
        // Show loading state
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
        
        // Simulate form submission delay
        setTimeout(function() {
            // Hide loading state
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
            
            // Increment valid submissions
            validSubmissions++;
            updateStats();
            
            // Show success modal
            successModal.classList.add('show');
            
            // Log form data to console (for demonstration)
            console.log('Form submitted successfully!');
            console.log({
                name: nameInput.value.trim(),
                email: emailInput.value.trim(),
                phone: phoneInput.value.trim() || 'Not provided',
                subject: subjectInput.value.trim(),
                message: messageInput.value.trim(),
                termsAccepted: termsCheckbox.checked
            });
            
            // Reset form
            form.reset();
            
            // Clear all validation states
            document.querySelectorAll('input, textarea').forEach(input => {
                input.classList.remove('valid', 'invalid');
            });
            
            // Clear all messages
            document.querySelectorAll('.error-message, .success-message').forEach(msg => {
                msg.classList.remove('show');
            });
            
            // Reset character count
            document.getElementById('charCount').textContent = '0';
            
            // Reset validation flags
            hasValidated = {
                name: false,
                email: false,
                phone: false,
                subject: false,
                message: false
            };
        }, 1500);
    } else {
        // Scroll to first error
        const firstError = document.querySelector('.invalid');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            firstError.focus();
        }
    }
});

// ===================================
// RESET BUTTON
// ===================================
resetBtn.addEventListener('click', function() {
    // Confirm before reset
    if (confirm('Are you sure you want to clear the form?')) {
        // Reset form
        form.reset();
        
        // Clear all validation states
        document.querySelectorAll('input, textarea').forEach(input => {
            input.classList.remove('valid', 'invalid');
        });
        
        // Clear all messages
        document.querySelectorAll('.error-message, .success-message').forEach(msg => {
            msg.classList.remove('show');
        });
        
        // Reset character count
        document.getElementById('charCount').textContent = '0';
        
        // Reset validation flags
        hasValidated = {
            name: false,
            email: false,
            phone: false,
            subject: false,
            message: false
        };
        
        console.log('Form reset');
    }
});

// ===================================
// CLOSE MODAL
// ===================================
closeModalBtn.addEventListener('click', function() {
    successModal.classList.remove('show');
});

// Close modal when clicking outside
successModal.addEventListener('click', function(e) {
    if (e.target === successModal) {
        successModal.classList.remove('show');
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && successModal.classList.contains('show')) {
        successModal.classList.remove('show');
    }
});

// ===================================
// INITIALIZE
// ===================================
console.log('Form validation script loaded successfully!');
console.log('Regex patterns:', patterns);

// Update initial stats
updateStats();
