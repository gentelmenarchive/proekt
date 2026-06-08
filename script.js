

const olympiadDate = new Date("June 11, 2026 10:00:00").getTime();

const timer = setInterval(() => {

    const now = new Date().getTime();

    const distance = olympiadDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24))
        / (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60))
        / (1000 * 60)
    );

    document.getElementById("timer").innerHTML =
        `${days} дн ${hours} ч ${minutes} мин`;

}, 1000);




function calculateProfit(){

    const money = Number(document.getElementById("money").value);

    const percent = Number(document.getElementById("percent").value);

    const years = Number(document.getElementById("years").value);

    const result = money * Math.pow((1 + percent / 100), years);

    document.getElementById("result").innerHTML =
        `Через ${years} лет вы получите:
         ${result.toFixed(2)} ₽`;
}




function checkAnswer(answer){

    const result = document.getElementById("quiz-result");

    if(answer === 1200){
        result.innerHTML = "Верно!";
        result.style.color = "lightgreen";
    }
    else{
        result.innerHTML = "Неверно!";
        result.style.color = "tomato";
    }
}


const form = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    formMessage.innerHTML = "Сообщение успешно отправлено!";
    formMessage.style.textAlign = "center";
    formMessage.style.color = "lightgreen";
    formMessage.style.fontSize = "18px";
    formMessage.style.fontWeight = "600";


    form.reset();

    setTimeout(() => {
        formMessage.innerHTML = "";
    }, 4000);
});

const contactsBtn = document.querySelector('a[href="#contact"]');
if (contactsBtn) {
    contactsBtn.addEventListener('click', function(e) {
        e.preventDefault();
        const footer = document.getElementById('contacts-footer');
        if (footer) {
            footer.scrollIntoView({ behavior: 'smooth' });
        }
        document.querySelectorAll('nav a, .hero .btn').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();

        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);

        if (targetId === 'contact') {

            const footer = document.getElementById('contacts-footer');
            if (footer) {
                footer.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        } else if (targetElement) {

            targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});
    });
}