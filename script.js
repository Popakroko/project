document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. ПЕРЕКЛЮЧЕНИЕ ТЕМЫ (ТЕМНАЯ / СВЕТЛАЯ) ---
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', newTheme);
        });
    }

    // --- 2. ИНТЕРАКТИВНЫЙ ФИЛЬТР (Страница Персонажей) ---
    const roleFilter = document.getElementById('role-filter');
    if (roleFilter) {
        roleFilter.addEventListener('change', (e) => {
            const selectedRole = e.target.value;
            const cards = document.querySelectorAll('.char-card');
            
            cards.forEach(card => {
                if (selectedRole === 'all' || card.getAttribute('data-role') === selectedRole) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }

    // --- 3. КАЛЬКУЛЯТОР МЕХАНИК (Страница Механик) ---
    const calcBtn = document.getElementById('calc-btn');
    if (calcBtn) {
        calcBtn.addEventListener('click', () => {
            const baseDmg = parseFloat(document.getElementById('base-dmg').value) || 0;
            const critChance = parseFloat(document.getElementById('crit-chance').value) || 0;
            const critDmg = parseFloat(document.getElementById('crit-dmg').value) || 0;

            // Конвертируем проценты в коэффициенты (макс шанс крита ограничим 100%)
            const chanceCoef = Math.min(critChance, 100) / 100;
            const dmgCoef = critDmg / 100;

            // Формула математического ожидания среднего крит. урона
            const averageDamage = Math.round(baseDmg * (1 + (chanceCoef * dmgCoef)));
            
            document.getElementById('calc-result').textContent = averageDamage;
        });
    }

    // --- 4. ВАЛИДАЦИЯ ФОРМЫ (Страница Обратной Связи) ---
    const feedbackForm = document.getElementById('feedback-form');
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const username = document.getElementById('username').value.trim();
            const email = document.getElementById('email').value.trim();
            const nameError = document.getElementById('name-error');
            const emailError = document.getElementById('email-error');
            const successBox = document.getElementById('form-success');
            
            let isValid = true;

            // Валидация имени
            if (username.length < 3) {
                nameError.style.display = 'block';
                isValid = false;
            } else {
                nameError.style.display = 'none';
            }

            // Простая валидация Email регулярным выражением
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                emailError.style.display = 'block';
                isValid = false;
            } else {
                emailError.style.display = 'none';
            }

            // Если все валидно, симулируем отправку
            if (isValid) {
                successBox.style.display = 'block';
                feedbackForm.reset();
                setTimeout(() => {
                    successBox.style.display = 'none';
                }, 5000);
            }
        });
    }
});
