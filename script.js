const menuButton = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('#primary-navigation');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('main section[id]');
const inquiryForm = document.querySelector('#inquiryForm');

function setMenuOpen(isOpen) {
    if (!menuButton || !navMenu) return;

    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    navMenu.classList.toggle('is-open', isOpen);
}

if (menuButton && navMenu) {
    menuButton.addEventListener('click', () => {
        setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
            setMenuOpen(false);
            menuButton.focus();
        }
    });

    document.addEventListener('click', event => {
        if (!event.target.closest('.navbar')) setMenuOpen(false);
    });

    window.matchMedia('(min-width: 761px)').addEventListener('change', event => {
        if (event.matches) setMenuOpen(false);
    });
}

function setActiveLink(sectionId) {
    navLinks.forEach(link => {
        if (link.getAttribute('href') === `#${sectionId}`) {
            link.setAttribute('aria-current', 'location');
        } else {
            link.removeAttribute('aria-current');
        }
    });
}

if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(entries => {
        const visibleSections = entries
            .filter(entry => entry.isIntersecting)
            .sort((first, second) => second.intersectionRatio - first.intersectionRatio);

        if (visibleSections.length) setActiveLink(visibleSections[0].target.id);
    }, {
        rootMargin: '-30% 0px -55% 0px',
        threshold: [0, 0.15, 0.35, 0.6]
    });

    sections.forEach(section => sectionObserver.observe(section));
}

if (inquiryForm) {
    const fieldNames = [
        'fullName',
        'email',
        'phone',
        'projectType',
        'description',
        'budget',
        'deadline',
        'source'
    ];
    const formMessage = document.querySelector('#formMessage');
    const submitButton = inquiryForm.querySelector('button[type="submit"]');
    const deadlineField = document.querySelector('#deadline');

    inquiryForm.noValidate = true;

    function localDateString(date) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    if (deadlineField) deadlineField.min = localDateString(new Date());

    function fieldError(fieldName, value) {
        switch (fieldName) {
            case 'fullName':
                return value.trim().length >= 2 ? '' : 'Please enter your name (at least 2 characters).';
            case 'email': {
                const emailField = document.querySelector('#email');
                return emailField.validity.valid && value.trim()
                    ? ''
                    : 'Enter a valid email address, for example name@example.com.';
            }
            case 'phone': {
                const digits = value.replace(/\D/g, '');
                const allowedCharacters = /^[0-9\s()+.-]+$/.test(value);
                return allowedCharacters && digits.length >= 7 && digits.length <= 15
                    ? ''
                    : 'Enter a phone number with 7 to 15 digits.';
            }
            case 'projectType':
            case 'budget':
            case 'source':
                return value ? '' : 'Please choose an option.';
            case 'description':
                return value.trim().length >= 10
                    ? ''
                    : 'Please add at least 10 characters about your project.';
            case 'deadline':
                return value && value >= localDateString(new Date())
                    ? ''
                    : 'Choose today or a future date.';
            default:
                return '';
        }
    }

    function showFieldError(field, message) {
        const errorElement = document.querySelector(`#${field.id}Error`);
        field.setAttribute('aria-invalid', String(Boolean(message)));
        if (errorElement) errorElement.textContent = message;
        return !message;
    }

    function validateField(fieldName) {
        const field = document.getElementById(fieldName);
        if (!field) return true;
        return showFieldError(field, fieldError(fieldName, field.value));
    }

    function validateServices() {
        const checkboxes = inquiryForm.querySelectorAll('input[name="services"]');
        const errorElement = document.querySelector('#servicesError');
        const hasSelection = Array.from(checkboxes).some(checkbox => checkbox.checked);

        checkboxes.forEach(checkbox => {
            checkbox.setAttribute('aria-invalid', String(!hasSelection));
        });
        if (errorElement) {
            errorElement.textContent = hasSelection ? '' : 'Select at least one service.';
        }
        return hasSelection;
    }

    fieldNames.forEach(fieldName => {
        const field = document.getElementById(fieldName);
        if (!field) return;

        field.addEventListener('blur', () => validateField(fieldName));
        field.addEventListener('input', () => {
            if (field.hasAttribute('aria-invalid')) validateField(fieldName);
        });
        field.addEventListener('change', () => validateField(fieldName));
    });

    inquiryForm.querySelectorAll('input[name="services"]').forEach(checkbox => {
        checkbox.addEventListener('change', validateServices);
    });

    inquiryForm.addEventListener('submit', async event => {
        event.preventDefault();
        if (submitButton.disabled) return;

        const honeypot = inquiryForm.elements.namedItem('_honey');
        if (honeypot && honeypot.value) return;

        const validFields = fieldNames.map(validateField);
        const servicesAreValid = validateServices();
        const isFormValid = validFields.every(Boolean) && servicesAreValid;

        if (!isFormValid) {
            formMessage.textContent = 'Please review the highlighted fields and try again.';
            formMessage.classList.add('error');
            formMessage.classList.remove('success');

            const firstInvalidField = inquiryForm.querySelector('[aria-invalid="true"]');
            if (firstInvalidField) firstInvalidField.focus();
            return;
        }

        const originalButtonText = submitButton.textContent;
        submitButton.disabled = true;
        submitButton.textContent = 'Sending…';
        formMessage.textContent = 'Sending your inquiry…';
        formMessage.classList.remove('success', 'error');

        try {
            const formData = new FormData(inquiryForm);
            const selectedServices = Array.from(
                inquiryForm.querySelectorAll('input[name="services"]:checked')
            ).map(checkbox => checkbox.value);
            formData.set('services_selected', selectedServices.join(', '));

            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData
            });
            const result = await response.json();

            if (!response.ok || !result || (result.success !== true && result.success !== 'true')) {
                const serviceMessage = result && typeof result.message === 'string'
                    ? result.message
                    : 'The form service could not accept the inquiry.';
                throw new Error(serviceMessage);
            }

            inquiryForm.reset();
            fieldNames.forEach(fieldName => {
                const field = document.getElementById(fieldName);
                if (field) showFieldError(field, '');
            });
            inquiryForm.querySelectorAll('input[name="services"]').forEach(checkbox => {
                checkbox.setAttribute('aria-invalid', 'false');
            });
            document.querySelector('#servicesError').textContent = '';
            formMessage.textContent = 'Thank you — your inquiry has been sent. I’ll get back to you soon.';
            formMessage.classList.add('success');
            formMessage.classList.remove('error');
        } catch (error) {
            const serviceMessage = error instanceof Error ? error.message : '';
            formMessage.textContent = serviceMessage
                ? `Your inquiry could not be sent: ${serviceMessage} Please try again or email me directly.`
                : 'Your inquiry could not be sent. Please try again or email me directly.';
            formMessage.classList.add('error');
            formMessage.classList.remove('success');
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = originalButtonText;
        }
    });
}
