document.addEventListener('DOMContentLoaded', () => {
    // Елементи DOM
    const regSection = document.getElementById('registrationSection');
    const greetingSection = document.getElementById('greetingSection');
    const form = document.getElementById('registrationForm');
    
    const usernameInput = document.getElementById('username');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    
    const logoutBtn = document.getElementById('logoutBtn');
    const userDisplayName = document.getElementById('userDisplayName');
    const userDisplayEmail = document.getElementById('userDisplayEmail');

    // 1. Перевірка LocalStorage при завантаженні
    checkAuth();

    function checkAuth() {
        const userData = JSON.parse(localStorage.getItem('userData'));
        if (userData) {
            // Якщо користувач є - ховаємо форму, показуємо привітання
            showGreeting(userData);
        } else {
            // Якщо немає - показуємо форму
            showForm();
        }
    }

    function showGreeting(data) {
        regSection.classList.add('hidden');
        greetingSection.classList.remove('hidden');
        userDisplayName.textContent = data.username;
        userDisplayEmail.textContent = data.email;
    }

    function showForm() {
        greetingSection.classList.add('hidden');
        regSection.classList.remove('hidden');
        form.reset();
        resetValidationStyles();
    }

    function resetValidationStyles() {
        [usernameInput, emailInput, passwordInput].forEach(input => {
            input.classList.remove('valid', 'invalid');
            const errorDiv = document.getElementById(`${input.id}Error`);
            if (errorDiv) errorDiv.textContent = '';
        });
    }

    // 2. Валідація (функції перевірки)
    const validators = {
        username: (value) => {
            return value.trim().length > 0 ? '' : "Ім'я не може бути порожнім";
        },
        email: (value) => {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(value) ? '' : "Введіть коректний email";
        },
        password: (value) => {
            return value.length >= 6 ? '' : "Пароль має містити мінімум 6 символів";
        }
    };

    function validateField(input) {
        const fieldName = input.id;
        const value = input.value;
        const errorMsg = validators[fieldName](value);
        const errorDiv = document.getElementById(`${fieldName}Error`);

        if (errorMsg) {
            // Помилка
            input.classList.add('invalid');
            input.classList.remove('valid');
            input.setAttribute('aria-invalid', 'true');
            errorDiv.textContent = errorMsg;
            return false;
        } else {
            // Успіх
            input.classList.remove('invalid');
            input.classList.add('valid');
            input.setAttribute('aria-invalid', 'false');
            errorDiv.textContent = '';
            return true;
        }
    }

    // 3. Обробка подій (Real-time валідація)
    [usernameInput, emailInput, passwordInput].forEach(input => {
        input.addEventListener('input', () => validateField(input));
        input.addEventListener('blur', () => validateField(input)); // Також при втраті фокусу
    });

    // 4. Відправка форми
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Фінальна перевірка всіх полів
        const isNameValid = validateField(usernameInput);
        const isEmailValid = validateField(emailInput);
        const isPassValid = validateField(passwordInput);

        if (isNameValid && isEmailValid && isPassValid) {
            // 5. Збереження в LocalStorage
            const userData = {
                username: usernameInput.value,
                email: emailInput.value
            };
            
            localStorage.setItem('userData', JSON.stringify(userData));
            
            // Оновлення інтерфейсу
            showGreeting(userData);
            // alert('Реєстрація успішна!'); // Можна розкоментувати за бажанням
        }
    });

    // 6. Логаут (Очищення даних)
    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('userData');
        showForm();
    });
});