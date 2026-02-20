# 📝 Contact Form with JavaScript Validation

A comprehensive contact form with client-side validation using vanilla JavaScript, HTML5, and CSS3.

## 🎯 Project Overview

This project demonstrates professional form handling and validation techniques including:
- Real-time input validation
- Regex pattern matching
- User-friendly error messages
- Success feedback
- Character counting
- Loading states
- Responsive design

## ✨ Features

### Form Fields
- **Name** - Required, 2-50 characters, letters only
- **Email** - Required, valid email format
- **Phone** - Optional, 10-15 digits with flexible formatting
- **Subject** - Required, 5-100 characters
- **Message** - Required, 10-500 characters with counter
- **Terms & Conditions** - Required checkbox

### Validation Features
✅ Real-time validation on input and blur events  
✅ Regex pattern matching for email, phone, and name  
✅ Character counting with warning indicators  
✅ Visual feedback (green for valid, red for invalid)  
✅ Detailed error messages for each validation rule  
✅ Prevention of form submission if invalid  
✅ Success modal on successful submission  
✅ Form statistics tracking  

### User Experience
🎨 Modern gradient background  
🎨 Smooth animations and transitions  
🎨 Loading state during submission  
🎨 Success confirmation modal  
🎨 Clear validation messages  
🎨 Mobile-responsive design  

## 🛠️ Technologies Used

- **HTML5** - Semantic form structure
- **CSS3** - Modern styling with CSS variables, Flexbox, Grid
- **Vanilla JavaScript** - No frameworks, pure JS
- **Regular Expressions** - Pattern matching for validation

## 📁 Project Structure

```
contact-form/
│
├── index.html          # Main HTML file with form structure
├── styles.css          # CSS styling and animations
├── script.js           # JavaScript validation logic
├── README.md           # Project documentation
├── TESTING-GUIDE.md    # Comprehensive testing guide
└── VALIDATION-RULES.md # Detailed validation rules
```

## 🚀 Getting Started

### Method 1: Open Directly
1. Download all files
2. Open `index.html` in your browser
3. Start using the form!

### Method 2: Live Server (Recommended)
1. Install VS Code Live Server extension
2. Right-click on `index.html`
3. Select "Open with Live Server"
4. Form opens at `http://localhost:5500`

### Method 3: Python Server
```bash
# Navigate to project directory
cd contact-form

# Python 3
python -m http.server 8000

# Open browser to http://localhost:8000
```

## 📋 Validation Rules

### Name Field
- ✅ Required field
- ✅ Minimum 2 characters
- ✅ Maximum 50 characters
- ✅ Letters, spaces, hyphens, apostrophes only
- ❌ No numbers allowed
- ❌ No special characters like `< > { } [ ]`

**Valid Examples:**
- John Doe
- Mary-Jane Smith
- O'Brien
- Jean-Pierre

**Invalid Examples:**
- J (too short)
- John123 (contains numbers)
- <script> (special characters)

### Email Field
- ✅ Required field
- ✅ Must contain exactly one @ symbol
- ✅ Valid domain with dot (.)
- ✅ Standard email format
- ❌ No spaces allowed
- ❌ No consecutive dots

**Valid Examples:**
- user@example.com
- john.doe@company.co.uk
- info_contact@domain.org

**Invalid Examples:**
- user@com (no dot in domain)
- user @example.com (space)
- user..name@example.com (consecutive dots)
- @example.com (no local part)

### Phone Field (Optional)
- ⚠️ Optional - can be left empty
- ✅ If provided, must have 10-15 digits
- ✅ Flexible format (accepts +, -, (), spaces)

**Valid Examples:**
- 1234567890
- +1 (555) 123-4567
- +44 20 7123 4567
- (555) 123-4567

### Subject Field
- ✅ Required field
- ✅ Minimum 5 characters
- ✅ Maximum 100 characters
- ❌ No special characters like `< > { } [ ]`

### Message Field
- ✅ Required field
- ✅ Minimum 10 characters
- ✅ Maximum 500 characters
- ✅ Real-time character counter
- ❌ No special characters like `< > { } [ ]`

### Terms & Conditions
- ✅ Must be checked to submit

## 🎨 Customization

### Change Colors
Edit CSS variables in `styles.css`:
```css
:root {
    --primary-color: #6366f1;      /* Main color */
    --success-color: #10b981;      /* Valid state */
    --error-color: #ef4444;        /* Error state */
}
```

### Modify Validation Rules
Edit patterns in `script.js`:
```javascript
const patterns = {
    email: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    name: /^[a-zA-Z\s'-]{2,50}$/,
    // ... add your own patterns
};
```

### Add New Fields
1. Add HTML input in `index.html`
2. Create validation function in `script.js`
3. Add event listeners
4. Update form submission logic

## 🧪 Testing

### Test Cases Included

**Empty Fields Test:**
- Submit form with all fields empty
- Each field should show appropriate error

**Invalid Email Test:**
- user@com
- @example.com
- user @example.com
- user..name@example.com

**Invalid Name Test:**
- J (too short)
- John123 (numbers)
- <John> (special chars)

**Character Limit Test:**
- Name: Try 51+ characters
- Subject: Try 101+ characters
- Message: Try 501+ characters

**Phone Number Test:**
- 123 (too short)
- ABC123 (letters)
- Valid: +1 (555) 123-4567

See `TESTING-GUIDE.md` for comprehensive test scenarios.

## 📊 Features Demonstrated

### JavaScript Concepts
- DOM manipulation
- Event listeners
- Regular expressions
- Form validation
- Conditional logic
- Functions and callbacks
- Template literals
- Array methods

### CSS Concepts
- CSS Variables
- Flexbox
- Grid layout
- Animations
- Transitions
- Media queries
- Pseudo-classes
- Pseudo-elements

### HTML Concepts
- Semantic HTML5
- Form elements
- Input types
- ARIA attributes
- Data attributes

## 🔒 Security Considerations

**Client-Side Only:**
This is client-side validation only. In a production environment:
- Always validate on the server side
- Sanitize all inputs
- Use CSRF tokens
- Implement rate limiting
- Use HTTPS

**XSS Prevention:**
- Special characters are blocked
- Input is trimmed
- HTML entities should be escaped (server-side)

## 🐛 Known Limitations

- No server-side validation (client-side only)
- Form doesn't actually send data
- Modal uses vanilla JS (no accessibility library)
- No internationalization support
- Basic regex patterns (can be more sophisticated)

## 🎓 Learning Outcomes

By studying this project, you'll learn:
1. Form handling and validation
2. Regular expressions for pattern matching
3. Event-driven programming
4. DOM manipulation
5. User feedback implementation
6. Error handling
7. Responsive design
8. CSS animations
9. JavaScript best practices
10. Clean code structure

## 🔧 Browser Compatibility

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ⚠️ IE11 (requires polyfills)

## 📝 Future Enhancements

Potential improvements:
- [ ] Backend integration (Node.js, PHP, etc.)
- [ ] Email sending functionality
- [ ] Database storage
- [ ] File upload support
- [ ] Multi-step form
- [ ] Password strength meter
- [ ] Autocomplete suggestions
- [ ] CAPTCHA integration
- [ ] Internationalization
- [ ] Accessibility improvements

## 📚 Resources

**Learn More:**
- [MDN Form Validation](https://developer.mozilla.org/en-US/docs/Learn/Forms/Form_validation)
- [Regex101](https://regex101.com/) - Test regex patterns
- [HTML5 Form Elements](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form)
- [JavaScript Events](https://developer.mozilla.org/en-US/docs/Web/Events)

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork this project and customize it for your needs!

## 📧 Contact

For questions or suggestions, please open an issue on GitHub.

---

**Built with ❤️ using Vanilla JavaScript**
