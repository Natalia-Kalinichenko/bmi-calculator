let weight = document.querySelector('#weight');
let height = document.querySelector('#height');
let calculate = document.querySelector('.btn-primary');
let result = document.querySelector('.bmi-value');
let label = document.querySelector('.bmi-label');
let categories = document.querySelectorAll('.bmi-scale li');
let clear = document.querySelector('.btn-outline');


calculate.addEventListener('click', function () {
    if(height.value === '' || weight.value === '') {
        alert('Заполните оба поля!');
        return;
    }

    if(height.value <= 0 || weight.value <= 0) {
        alert('Заполните данные корректно!');
        return;
    }

let hei = height.value / 100;
let res = weight.value / (hei ** 2);
result.textContent = res.toFixed(1);



    let index;

    if (res < 16) {
        index = 0;
    } else if (res < 18.5) {
        index = 1;
    }  else if (res < 25) {
        index = 2;
    }  else if (res < 30) {
        index = 3;
    }  else if (res <= 35) {
        index = 4;
    } else {
        index = 5;
    }

    let str = categories[index].textContent;
    let parts = str.split('—');
    let name = parts[1].trim();

    label.textContent = name;
})

clear.addEventListener('click', function () {
    weight.value = '';
    height.value = '';
    result.textContent = '—';
    label.textContent = 'Your BMI will appear here.';
})

// Git practice

// New feature: BMI history