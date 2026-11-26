let form = document.getElementById('dataForm');
let message = document.getElementById('message');

let fields = [
    { id: 'name', label: 'ПІБ', pattern: /^[А-ЯІЇЄҐ][а-яіїєґ’'-]+ [А-ЯІЇЄҐ]\.[А-ЯІЇЄҐ]\.$/u },
    { id: 'group', label: 'Група', pattern: /^[А-ЯІЇЄҐ]{2}-\d{2}$/u },
    { id: 'phone', label: 'Телефон', pattern: /^\(\d{3}\)-\d{3}-\d{2}-\d{2}$/ },
    { id: 'card', label: 'ID-card', pattern: /^[А-ЯІЇЄҐ]{2} №\d{6}$/u },
    { id: 'faculty', label: 'Факультет', pattern: /^[А-ЯІЇЄҐ]{4}$/u }
];

form.addEventListener('submit', function (event) {
    event.preventDefault();
    let correct = true;
    let result = '';

    for (let field of fields) {
        let input = document.getElementById(field.id);
        let value = input.value.trim();

        if (field.pattern.test(value)) {
            input.classList.remove('error');
            result += field.label + ': ' + value + '\n';
        } else {
            input.classList.add('error');
            correct = false;
        }
    }

    if (correct) {
        message.textContent = '';
        let resultWindow = window.open('', '_blank', 'width=420,height=300');
        if (resultWindow) {
            resultWindow.document.title = 'Введені дані';
            let heading = resultWindow.document.createElement('h2');
            heading.textContent = 'Введені дані';
            resultWindow.document.body.appendChild(heading);
            let text = resultWindow.document.createElement('pre');
            text.textContent = result;
            resultWindow.document.body.appendChild(text);
        } else {
            message.textContent = 'Дозвольте відкриття нового вікна.';
        }
    } else {
        message.textContent = 'Перевірте виділені поля.';
    }
});

let cell = document.getElementById('cell2');
let color = document.getElementById('color');

cell.addEventListener('mouseover', function () {
    let randomColor = '#' + Math.floor(Math.random() * 16777216).toString(16).padStart(6, '0');
    cell.style.backgroundColor = randomColor;
});

cell.addEventListener('click', function () {
    cell.style.backgroundColor = color.value;
});

cell.addEventListener('dblclick', function () {
    let cells = document.querySelectorAll('#numberTable tr td:nth-child(2)');
    for (let item of cells) {
        item.style.backgroundColor = color.value;
    }
});
