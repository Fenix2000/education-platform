const subjects = [
    {title: 'Физика', description: 'Материалы по физике'},
    {title:'Математика' , description:'Материалы по математике'},
    {title: 'Информатика', description: 'Материалы по информатике'},
];


const {title, description} = subjects[0];


const cardsHtml = subjects.map(function(subject){
    return `
        <article class="subject-card">
            <h3>${subject.title}</h3>
            <p>${subject.description}</p>
            <a href="#">Подробнее</a>
        </article>`

});

document.querySelector('.subjects').innerHTML=cardsHtml.join('');

const burger = document.querySelector('.burger');
const nav = document.querySelector('nav');

if (burger && nav) {
    burger.addEventListener('click', function () {
        nav.classList.toggle('nav-open');
    });
}

const subjectsSection = document.querySelector('.subjects');

if (subjectsSection) {
    subjectsSection.addEventListener('click', function (event) {
        const card = event.target.closest('.subject-card');
        if (!card) return;

        const title = card.querySelector('h3');
        if (title) {
            const subject = subjects.find(function(item){
                return item.title === title.textContent;

            });
            console.log('Найденный предмет:', subject);
        }
        
    });
}

const form = document.querySelector('form');

if (form) {
    form.addEventListener('submit', function (event) {
        event.preventDefault(); // блокируем отправку

        const nameInput = form.querySelector('#name');
        const errorSpan = nameInput.nextElementSibling; // или создавать динамически

        // Убираем предыдущую ошибку
        if (errorSpan && errorSpan.classList.contains('error')) {
            errorSpan.textContent = '';
        }

        const nameValue = nameInput.value.trim();

        if (nameValue.length < 2) {
            // Создаём span ошибки, если его нет
            let error = form.querySelector('.error');
            if (!error) {
                error = document.createElement('span');
                error.classList.add('error');
                error.style.color = 'red';
                nameInput.after(error);
            }
            error.textContent = 'Имя должно содержать минимум 2 символа';
            return; // не даём форме уйти дальше
        }

        // Если всё ок — собираем данные
        const formData = {
            name: nameInput.value.trim(),
            email: form.querySelector('#email').value.trim(),
            phone: form.querySelector('#phone').value.trim(),
            comment: form.querySelector('#comment').value.trim(),
            subject: form.querySelector('#subject').value
        };

        
    });
}




const foundOne = subjects.find(function (subject){
    return subject.title.includes('а');

});

const foundMany = subjects.filter(function (subject){
    return subject.title.includes('а');
});

console.log('find:', foundOne);
console.log('filter',foundMany);