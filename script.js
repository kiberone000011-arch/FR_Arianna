 function generate() {
    const name = document.getElementById('name').value.trim();
    const role = document.getElementById('role').value;
    
    if (name === '') {
        alert('Введите имя!');
        return;
    }
    
    const messages = {
        мама: [`🌷 С 8 Марта, мамочка ${name}! Ты самая лучшая!`],
        бабушка: [`🌷 Бабушка ${name}, здоровья и радости!`],
        сестра: [`🌷 Сестрёнка ${name}, сияй как весна!`],
        подруга: [`🌷 Подружка ${name}, с праздником!`],
        братишка: [`🌷 И тебе, ${name}, весеннего настроения!`]
    };
    
    const list = messages[role] || [`🌷 ${name}, с 8 Марта!`];
    const randomMsg = list[Math.floor(Math.random() * list.length)];
    document.getElementById('output').innerText = randomMsg;
}
// Функция для генерации случайного поздравления
function generate() {
    const name = document.getElementById('name').value.trim();
    const role = document.getElementById('role').value;

    // Проверка на пустое имя
    if (name === '') {
        alert('Пожалуйста, введите имя!');
        return;
    }

    // База поздравлений для разных ролей (можно расширить)
    const messages = {
        мама: [
            `${name}, с 8 Марта! Твоя забота согревает меня каждый день. Счастья, здоровья и весеннего настроения!`,
            `${name}, ты самая лучшая мама на свете! Пусть этот день подарит тебе море цветов и улыбок.`,
            `${name}, спасибо за твоё тепло и нежность. Оставайся такой же прекрасной!`
        ],
        бабушка: [
            `${name}, с праздником весны! Здоровья тебе, уюта и радости. Ты наше солнышко!`,
            `${name}, пусть в твоей душе всегда цветут тюльпаны, а сердце поёт от счастья. С 8 Марта!`,
            `${name}, спасибо за мудрость и доброту. Ты — наша гордость!`
        ],
        сестра: [
            `${name}, с 8 Марта! Оставайся такой же яркой, весёлой и красивой. Пусть мечты сбываются!`,
            `${name}, ты мой лучик света. С праздником, сестрёнка!`,
            `${name}, пусть каждый день дарит поводы для улыбок. С 8 Марта!`
        ],
        подруга: [
            `${name}, с 8 Марта! Ты — мой источник вдохновения. Пусть всё задуманное сбудется!`,
            `${name}, спасибо за нашу дружбу. С праздником, подружка!`,
            `${name}, сияй ярче весеннего солнца! С 8 Марта!`
        ],
        братишка: [
            `${name}, с 8 Марта! Хоть ты и парень, пусть этот день принесёт тебе много сладостей и хорошего настроения!`,
            `${name}, будь всегда таким же заботливым и классным! С праздником весны!`,
            `${name}, лови порцию весеннего позитива! С 8 Марта!`
        ]
    };

    // Выбираем случайное поздравление из соответствующего массива
    const roleMessages = messages[role] || [`${name}, с 8 Марта! Пусть этот день будет особенным!`];
    const randomIndex = Math.floor(Math.random() * roleMessages.length);
    const greeting = roleMessages[randomIndex];

    // Выводим поздравление в div
    document.getElementById('output').innerText = greeting;

    // Запускаем дождь из сердечек и тюльпанов
    startRain();
}

// Функция для создания падающих элементов
function startRain(count = 20) {
    for (let i = 0; i < count; i++) {
        // Случайно выбираем тип: сердечко или тюльпан
        const type = Math.random() > 0.5 ? 'heart' : 'tulip';
        createFallingElement(type);
    }
}

function createFallingElement(type) {
    const element = document.createElement('div');
    element.className = `falling-item ${type}`;
    
    // Случайное положение по горизонтали
    const left = Math.random() * window.innerWidth;
    element.style.left = left + 'px';
    
    // Случайная длительность падения (от 3 до 7 секунд)
    const duration = 3 + Math.random() * 4;
    element.style.animationDuration = duration + 's';
    
    // Случайная задержка начала (до 2 секунд)
    const delay = Math.random() * 2;
    element.style.animationDelay = delay + 's';
    
    // Размер (немного варьируется)
    const size = 20 + Math.floor(Math.random() * 20);
    element.style.fontSize = size + 'px';
    
    // Для сердечек используем HTML-символ, для тюльпанов — эмодзи
    if (type === 'heart') {
        element.innerHTML = '♥'; // белое сердечко (окрасим через цвет)
        element.style.color = 'white';
        element.style.textShadow = '0 0 5px #ff99cc, 0 0 10px #ff66b2';
    } else {
        element.innerHTML = '🌷'; // тюльпан (эмодзи сам розовый)
        element.style.filter = 'drop-shadow(0 0 5px #ffb6c1)';
    }
    
    document.body.appendChild(element);
    
    // Удаляем элемент после окончания анимации
    element.addEventListener('animationend', () => {
        element.remove();
    });
}