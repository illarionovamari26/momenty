// Загрузка фото для альбома.
// Клиент выбирает снимки — они сразу показываются миниатюрами рядом с заказом.
// Фото никуда не отправляются: всё работает в браузере.

let photos = [];

const uploadInput = document.querySelector(".upload__input");
const uploadList = document.querySelector(".upload__list");
const uploadCount = document.querySelector(".upload__count");

function renderPhotos() {
  uploadList.innerHTML = "";

  for (let i = 0; i < photos.length; i++) {
    // Карточка одной фотографии
    let item = document.createElement("div");
    item.className = "upload__item";

    let img = document.createElement("img");
    img.className = "upload__img";
    img.src = photos[i].url;
    img.alt = "Фото " + (i + 1);

    // Крестик, чтобы убрать лишнее фото
    let btn = document.createElement("button");
    btn.className = "upload__remove";
    btn.type = "button";
    btn.textContent = "×";
    btn.title = "Убрать фото";
    btn.addEventListener("click", function () {
      photos.splice(i, 1);
      renderPhotos();
    });

    item.appendChild(img);
    item.appendChild(btn);
    uploadList.appendChild(item);
  }

  uploadCount.textContent = "Выбрано: " + photos.length;
}

if (uploadInput) {
  uploadInput.addEventListener("change", function () {
    for (let i = 0; i < uploadInput.files.length; i++) {
      let file = uploadInput.files[i];

      // Берём только картинки
      if (file.type.indexOf("image") === 0) {
        photos.push({ url: URL.createObjectURL(file), file: file });
      }
    }

    uploadInput.value = "";
    renderPhotos();
  });

  renderPhotos();
}
