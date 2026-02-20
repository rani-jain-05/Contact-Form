# 📖 Validation Rules Reference

Complete reference guide for all validation rules implemented in the contact form.

---

## Table of Contents

1. [Overview](#overview)
2. [Regular Expression Patterns](#regular-expression-patterns)
3. [Field-by-Field Rules](#field-by-field-rules)
4. [Error Messages](#error-messages)
5. [Validation Triggers](#validation-triggers)
6. [Custom Validation Functions](#custom-validation-functions)

---

## Overview

This form implements **client-side validation** using JavaScript. All validation happens in the browser before any data is sent to a server.

**Key Principles:**
- ✅ Immediate feedback on user input
- ✅ Clear, specific error messages
- ✅ Visual indicators (red = invalid, green = valid)
- ✅ Prevention of invalid submissions
- ✅ Accessibility-friendly

---

## Regular Expression Patterns

All regex patterns are defined in `script.js`:

### Email Pattern
```javascript
email: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
```

**Breakdown:**
- `^` - Start of string
- `[a-zA-Z0-9._-]+` - One or more letters, numbers, dots, underscores, or hyphens
- `@` - Exactly one @ symbol
- `[a-zA-Z0-9.-]+` - Domain name (letters, numbers, dots, hyphens)
- `\.` - Literal dot
- `[a-zA-Z]{2,}` - TLD (at least 2 letters)
- `$` - End of string

**Matches:**
- ✅ user@example.com
- ✅ john.doe@company.co.uk
- ✅ test_email@domain.org

**Doesn't Match:**
- ❌ user@com (no dot before TLD)
- ❌ @example.com (no local part)
- ❌ user@.com (starts with dot)

### Name Pattern
```javascript
name: /^[a-zA-Z\s'-]{2,50}$/
```

**Breakdown:**
- `^` - Start of string
- `[a-zA-Z\s'-]` - Letters, spaces, hyphens, or apostrophes
- `{2,50}` - Between 2 and 50 characters
- `$` - End of string

**Matches:**
- ✅ John Doe
- ✅ Mary-Jane
- ✅ O'Brien
- ✅ Jean Pierre

**Doesn't Match:**
- ❌ J (too short)
- ❌ John123 (contains numbers)
- ❌ John@Doe (invalid character)

### Phone Pattern
```javascript
phone: /^[\d\s\-\+\(\)]{10,15}$/
```

**Breakdown:**
- `^` - Start of string
- `[\d\s\-\+\(\)]` - Digits, spaces, hyphens, plus, parentheses
- `{10,15}` - Between 10 and 15 characters total
- `$` - End of string

**Note:** We also check for minimum 10 digits (excluding formatting)

**Matches:**
- ✅ 1234567890
- ✅ +1 (555) 123-4567
- ✅ 555-123-4567

**Doesn't Match:**
- ❌ 123 (too short)
- ❌ ABC123 (letters not in brackets)

### Subject Pattern
```javascript
subject: /^.{5,100}$/
```

**Breakdown:**
- `^` - Start of string
- `.{5,100}` - Any character, 5 to 100 times
- `$` - End of string

**Note:** Additional validation checks for special characters

### Special Characters Pattern
```javascript
specialChars: /[<>{}[\]]/
```

**Detects:**
- `<` and `>` - HTML tags
- `{` and `}` - Curly braces
- `[` and `]` - Square brackets

**Purpose:** Prevent potential XSS attacks and code injection

---

## Field-by-Field Rules

### 1. Name Field

**Type:** Text input (required)

| Rule | Validation | Error Message |
|------|------------|---------------|
| Required | `value !== ''` | "Name is required" |
| Min Length | `value.length >= 2` | "Name must be at least 2 characters" |
| Max Length | `value.length <= 50` | "Name must be less than 50 characters" |
| Format | `/^[a-zA-Z\s'-]{2,50}$/` | "Name can only contain letters, spaces, hyphens, and apostrophes" |
| No Numbers | `!/\d/.test(value)` | "Name cannot contain numbers" |
| No Special Chars | `!patterns.specialChars.test(value)` | "Name contains invalid special characters" |

**Visual Feedback:**
- ✅ Green border + success message when valid
- ❌ Red border + error message when invalid

---

### 2. Email Field

**Type:** Email input (required)

| Rule | Validation | Error Message |
|------|------------|---------------|
| Required | `value !== ''` | "Email is required" |
| Format | `patterns.email.test(value)` | "Please enter a valid email address" |
| One @ | `value.split('@').length === 2` | "Email must contain exactly one @ symbol" |
| Has Local Part | `parts[0].length >= 1` | "Email must have characters before @" |
| Has Domain | `parts[1].length >= 3` | "Email domain is too short" |
| Has Dot | `parts[1].includes('.')` | "Email domain must contain a dot (.)" |
| No Double Dots | `!value.includes('..')` | "Email cannot contain consecutive dots" |
| No Spaces | `!value.includes(' ')` | "Email cannot contain spaces" |

**Additional Checks:**
- Trimmed before validation
- Case-insensitive validation

---

### 3. Phone Field

**Type:** Tel input (optional)

| Rule | Validation | Error Message |
|------|------------|---------------|
| Optional | Can be empty | N/A |
| Min Digits | `digitsOnly.length >= 10` | "Phone number must have at least 10 digits" |
| Max Digits | `digitsOnly.length <= 15` | "Phone number is too long" |
| Format | `patterns.phone.test(value)` | "Invalid phone number format" |

**Notes:**
- If empty, validation passes (optional field)
- Strips non-digits for counting
- Accepts various formats with formatting characters

**Accepted Formats:**
```
1234567890
+1 1234567890
(555) 123-4567
555-123-4567
+44 20 7123 4567
```

---

### 4. Subject Field

**Type:** Text input (required)

| Rule | Validation | Error Message |
|------|------------|---------------|
| Required | `value !== ''` | "Subject is required" |
| Min Length | `value.length >= 5` | "Subject must be at least 5 characters" |
| Max Length | `value.length <= 100` | "Subject must be less than 100 characters" |
| No Special Chars | `!patterns.specialChars.test(value)` | "Subject contains invalid special characters" |

---

### 5. Message Field

**Type:** Textarea (required)

| Rule | Validation | Error Message |
|------|------------|---------------|
| Required | `value !== ''` | "Message is required" |
| Min Length | `value.length >= 10` | "Message must be at least 10 characters (current: X)" |
| Max Length | `value.length <= 500` | "Message must be less than 500 characters" |
| No Special Chars | `!patterns.specialChars.test(value)` | "Message contains invalid special characters" |

**Additional Features:**
- Real-time character counter
- Warning at 450 characters (yellow)
- Error at 500+ characters (red)

**Character Counter States:**
```
0-449 chars:   Gray (normal)
450-500 chars: Yellow (warning)
500+ chars:    Red (error)
```

---

### 6. Terms & Conditions

**Type:** Checkbox (required)

| Rule | Validation | Error Message |
|------|------------|---------------|
| Required | `checkbox.checked === true` | "You must agree to the terms and conditions" |

---

## Error Messages

### Message Types

**Error Messages** (Red)
- Background: Light red (`rgba(239, 68, 68, 0.1)`)
- Border: Red left border (`3px solid #ef4444`)
- Icon: ❌ (implied by styling)

**Success Messages** (Green)
- Background: Light green (`rgba(16, 185, 129, 0.1)`)
- Border: Green left border (`3px solid #10b981`)
- Icon: ✅ (implied by styling)

### Message Display Logic

```javascript
// Show error
function showError(input, errorElement, message) {
    input.classList.add('invalid');
    input.classList.remove('valid');
    errorElement.textContent = message;
    errorElement.classList.add('show');
}

// Show success
function showSuccess(input, successElement, message) {
    input.classList.add('valid');
    input.classList.remove('invalid');
    successElement.textContent = message;
    successElement.classList.add('show');
}
```

---

## Validation Triggers

### When Validation Occurs

1. **On Blur (Leave Field)**
   ```javascript
   nameInput.addEventListener('blur', validateName);
   ```
   - Validates when user leaves the field
   - First validation for each field

2. **On Input (Real-time)**
   ```javascript
   nameInput.addEventListener('input', function() {
       if (hasValidated.name) validateName();
   });
   ```
   - Only after first validation attempt
   - Updates in real-time as user types

3. **On Submit**
   ```javascript
   form.addEventListener('submit', function(e) {
       e.preventDefault();
       // Validate all fields
   });
   ```
   - Final validation before submission
   - Prevents submission if any field invalid

### Validation Flow

```
User fills field
     ↓
User leaves field (blur event)
     ↓
First validation runs
     ↓
hasValidated flag set to true
     ↓
Real-time validation enabled
     ↓
Validates on every keystroke
```

---

## Custom Validation Functions

### validateName()
```javascript
function validateName() {
    const value = nameInput.value.trim();
    
    // Check empty
    if (value === '') return showError(...);
    
    // Check length
    if (value.length < 2) return showError(...);
    if (value.length > 50) return showError(...);
    
    // Check format
    if (!patterns.name.test(value)) return showError(...);
    
    // Check numbers
    if (/\d/.test(value)) return showError(...);
    
    // Check special chars
    if (patterns.specialChars.test(value)) return showError(...);
    
    // Valid
    showSuccess(...);
    return true;
}
```

### validateEmail()
```javascript
function validateEmail() {
    const value = emailInput.value.trim();
    
    // Empty check
    if (value === '') return showError(...);
    
    // Format check
    if (!patterns.email.test(value)) return showError(...);
    
    // Split by @
    const parts = value.split('@');
    
    // Check @ count
    if (parts.length !== 2) return showError(...);
    
    // Check local part
    if (parts[0].length < 1) return showError(...);
    
    // Check domain
    if (parts[1].length < 3) return showError(...);
    if (!parts[1].includes('.')) return showError(...);
    
    // Check double dots
    if (value.includes('..')) return showError(...);
    
    // Check spaces
    if (value.includes(' ')) return showError(...);
    
    // Valid
    showSuccess(...);
    return true;
}
```

### validatePhone()
```javascript
function validatePhone() {
    const value = phoneInput.value.trim();
    
    // Optional - empty is valid
    if (value === '') {
        phoneInput.classList.remove('valid', 'invalid');
        return true;
    }
    
    // Remove non-digits for counting
    const digitsOnly = value.replace(/\D/g, '');
    
    // Check minimum digits
    if (digitsOnly.length < 10) return showError(...);
    
    // Check maximum digits
    if (digitsOnly.length > 15) return showError(...);
    
    // Check format
    if (!patterns.phone.test(value)) return showError(...);
    
    // Valid
    showSuccess(...);
    return true;
}
```

---

## Form Submission Logic

```javascript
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
    
    // Validate all fields
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPhoneValid = validatePhone();
    const isSubjectValid = validateSubject();
    const isMessageValid = validateMessage();
    const areTermsValid = validateTerms();
    
    // Check if all valid
    const isFormValid = isNameValid && isEmailValid && 
                       isPhoneValid && isSubjectValid && 
                       isMessageValid && areTermsValid;
    
    if (isFormValid) {
        // Submit form (show success modal)
        submitForm();
    } else {
        // Scroll to first error
        const firstError = document.querySelector('.invalid');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth' });
            firstError.focus();
        }
    }
});
```

---

## Security Considerations

### XSS Prevention

**Special Character Blocking:**
```javascript
const specialChars = /[<>{}[\]]/;
```

**Why?**
- `<>` - HTML tags
- `{}` - Template literals
- `[]` - Array notation

**Example Attack Prevention:**
```javascript
// These inputs are blocked:
<script>alert('XSS')</script>
{eval('malicious code')}
[constructor]
```

### Input Sanitization

**Trimming:**
```javascript
const value = input.value.trim();
```
- Removes leading/trailing whitespace
- Prevents space-only submissions

**Length Limits:**
- Name: max 50 characters
- Email: validated format
- Subject: max 100 characters
- Message: max 500 characters

### Best Practices

✅ **Always Validate Server-Side Too**
- Client-side validation can be bypassed
- Server must re-validate all inputs

✅ **Use HTTPS**
- Encrypt data in transit
- Prevent man-in-the-middle attacks

✅ **Implement Rate Limiting**
- Prevent spam submissions
- Limit requests per IP/user

✅ **Use CSRF Tokens**
- Prevent cross-site request forgery
- Add token to form

---

## Performance Optimization

### Debouncing (Not Implemented)

For even better performance, consider debouncing real-time validation:

```javascript
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func(...args), wait);
    };
}

// Usage
nameInput.addEventListener('input', 
    debounce(validateName, 300)
);
```

---

## Accessibility Features

### Keyboard Navigation
- ✅ Tab through all fields
- ✅ Enter to submit
- ✅ Space to check checkbox
- ✅ ESC to close modal

### Screen Readers
- ✅ Labels for all inputs
- ✅ Error messages linked to inputs
- ✅ Required fields marked

### Visual Indicators
- ✅ Color (red/green)
- ✅ Icons (via borders)
- ✅ Text messages
- ✅ Focus states

---

**End of Validation Rules Reference** 📖
