const form = document.getElementById("drinksForm");
const message = document.getElementById("formMessage");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const guest = form.guest.value.trim();
  const drinks = Array.from(form.querySelectorAll('input[name="drink"]:checked'))
                      .map(el => el.value);

  if(!guest) {
    message.textContent = "Пожалуйста, введите имя";
    return;
  }
  if(drinks.length === 0) {
    message.textContent = "Пожалуйста, выберите хотя бы один напиток";
    return;
  }

  fetch("https://script.google.com/macros/s/AKfycbwvlYY51XXGzSUEfmhMwo3__MpUtyH-MCdHLE3HekY0AwyN8rIT3sKODsALKPedCY6J/exec", {   // Вставьте сюда свой URL
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ guest, drinks })
  })
  .then(res => res.json())
  .then(data => {
    if(data.result === "success") {
      message.textContent = "Спасибо! Ваш выбор сохранён 💛";
      form.reset();
    } else {
      message.textContent = "Ошибка отправки: " + (data.message || "неизвестная ошибка");
    }
  })
  .catch(err => {
    message.textContent = "Ошибка отправки. Попробуйте позже.";
    console.error(err);
  });
});