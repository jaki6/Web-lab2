function updateKategorija(item) {
  setCurrentCategory(item);
  setActive();
  updateProizvodi();
}

async function postaviKategorije() {
  const kategorijeWrapper = document.getElementById("kategorije");

  //makni stare kategorije

  // postavi imena kategorija
  const res = await fetch("/home/getCategories");
  const categories = await res.json();
  kategorijeWrapper.replaceChildren();
  categories.forEach((element) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.textContent = element.name;
    a.href = "#";
    li.appendChild(a);
    kategorijeWrapper.appendChild(li);
  });
}

//promijeni naslov
const naslovElem = document.querySelector("#naslov h1");
naslovElem.textContent = "Music Shop";
//if(!loadCart()) saveCart([]);
updateCart();
async function setup() {
  await postaviKategorije();
  setCurrentCategory();
  updateProizvodi();
  setActive();
  document.querySelectorAll("#kategorije li").forEach((item) => {
    item.addEventListener("click", () => updateKategorija(item));
  });

  window.addEventListener("resize", () => {
    document.querySelectorAll(".card").forEach(resizeCard);
  });
}
setup();
