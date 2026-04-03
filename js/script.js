const hour = document.querySelector(".h"); // Часовая стрелка
const min = document.querySelector(".m"); // Минутная стрелка
const sec = document.querySelector(".s"); // Секундная стрелка
const numberHour = document.querySelector(".hours"); // Часы в цифрах
const numberMin = document.querySelector(".minutes"); // Минуты в цифрах

// рекурсия это функция которая вызывает саму себя внутри себя

// new Date() - это функция которая возвращает текущую дату и время
// getHours() - это метод который возвращает текущий час
// getMinutes() - это метод который возвращает текущие минуты
// getSeconds() - это метод который возвращает текущие секунды
function clock() {
  let time = new Date();
  let hours = time.getHours() * 30;
  let minutes = time.getMinutes() * 6;
  let seconds = time.getSeconds() * 6;

  hour.style.transform = `rotate(${hours}deg)`;
  hour.style.transition = "1s linear";
  min.style.transform = `rotate(${minutes}deg)`;
  min.style.transition = "1s linear";
  sec.style.transform = `rotate(${seconds}deg)`;
  sec.style.transition = "1s linear";

  numberHour.innerHTML =
    time.getHours() < 10 ? `0${time.getHours()}` : time.getHours();
  numberMin.innerHTML =
    time.getMinutes() < 10 ? `0${time.getMinutes()}` : time.getMinutes();

  setTimeout(() => clock(), 1000);
}
clock();

// setTimeout - это функция которая вызывает функцию через определенное время один раз
// setInterval - это функция которая вызывает функцию через определенное время постоянно
// если setTimeout или setInterval положить в переменную
// то мы можем очистить таймер и остановить его выполнение
// clearInterval();  - очищает таймер
// clearTimeout(clock);  - очищает таймер




const tabLink = document.querySelectorAll(".tabsItem");
const tabsContent = document.querySelectorAll(".tabsContentItem");

tabLink.forEach((item, i, arr) => {
  item.addEventListener("click", () => {

    arr.forEach((item, ix) => {
      console.log(item, ix);
      //   console.log(item.classList);
        item.classList.remove("active");
        tabsContent[ix].classList.remove("active");
    });
    item.classList.add("active");
    tabsContent[i].classList.add("active");
  });
});




const stopWatchBtn = document.querySelector('.stopwatch__btn'),
      stopWatchHours = document.querySelector('.stopwatch__hours'),
      stopWatchMinutes = document.querySelector('.stopwatch__minutes'),
      stopWatchSeconds = document.querySelector('.stopwatch__seconds'),
      stopWatchSpan = document.querySelector('.tabsLink__span');

stopWatchBtn.addEventListener('click', function() {
    if (this.innerHTML === 'start') {
        this.innerHTML = 'stop';
        stopWatchSpan.classList.add('active');
        stopWatch();
    } else if (this.innerHTML === 'stop') {
        this.innerHTML = 'clear';
        stopWatchSpan.classList.remove('active');
        stopWatchSpan.classList.add('active_clear');
    } else {
        this.innerHTML = 'start';
        stopWatchSpan.classList.remove('active_clear');
      
        stopWatchHours.innerHTML = 0;
        stopWatchMinutes.innerHTML = 0;
        stopWatchSeconds.innerHTML = 0;
    }
});

function stopWatch() {
    if (stopWatchBtn.innerHTML === 'stop') {
        let sec = +stopWatchSeconds.innerHTML;
        let min = +stopWatchMinutes.innerHTML;
        let hour = +stopWatchHours.innerHTML;

        sec++;

        if (sec === 60) {
            sec = 0;
            min++;
        }
        if (min === 60) {
            min = 0;
            hour++;
        }

        stopWatchSeconds.innerHTML = sec;
        stopWatchMinutes.innerHTML = min;
        stopWatchHours.innerHTML = hour;

        setTimeout(() => stopWatch(), 1000);
    }
}