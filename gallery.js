const preview = document.getElementById("preview");
const links = document.querySelectorAll(".gallery-link");
const defaultBackground = getComputedStyle(preview).backgroundImage;
const defaultContent = preview.innerHTML;

function upDate(img) {
  preview.style.backgroundImage = 'url("' + img.src + '")';
  preview.innerHTML = img.alt;
}

function unDo() {
  preview.style.backgroundImage = defaultBackground;
  preview.innerHTML = defaultContent;
}

links.forEach(function (link) {
  const img = link.querySelector("img");
  link.addEventListener("mouseenter", function () { upDate(img); });
  link.addEventListener("mouseleave", unDo);
  link.addEventListener("focus", function () { upDate(img); });
  link.addEventListener("blur", unDo);
});
