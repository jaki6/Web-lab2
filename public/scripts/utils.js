function setCurrentCategory(a) {
  if (!a) a = document.querySelector("#kategorije li");
  console.log("[setCurrentCategory] A: ", a);
  const kategorija = document.querySelector("#kategorija p");
  kategorija.textContent = a.textContent;
}
function setActive() {
  const trenutnaKategorija = document.getElementById("kategorija");
  document.querySelectorAll("#kategorije li").forEach((item) => {
    item.classList.remove("active");
    if (item.firstChild.textContent === trenutnaKategorija.textContent) {
      item.classList.add("active");
    }
  });
}
async function updateProizvodi() {
  const trenutnaKategorija = document.getElementById("kategorija").textContent;

  const proizvodiWrapper = document.getElementById("proizvodi");
  proizvodiWrapper.replaceChildren();

  const res = await fetch(`/home/getProducts/${trenutnaKategorija}`);
  const products = await res.json();
  const catRes = await fetch(`/home/getCategories`);
  const categories = await catRes.json();
  const kategorija = categories.find(checkCurrentCategory);
  console.log("[updateProizvodi] Kategorija: ", kategorija);
  /* (const product of products){
    const card = await createCard(product);
    proizvodiWrapper.appendChild(card);
  }*/
  products.forEach(async (product) => {
    const card = await createCard(product);
    proizvodiWrapper.appendChild(card);
    resizeCard(card);
  });

  const img = document.createElement("img");
  img.src = `./assets/images/${kategorija.image}`;

  const naslovnaSlika = document.getElementById("naslovna-slika");
  naslovnaSlika.replaceChildren(img);
}
function checkCurrentCategory(cat) {
  return cat.name == document.getElementById("kategorija").textContent;
}

const container = document.getElementById("proizvodi");
function resizeCard(card) {
  console.log("[Resize card] resizing: ", card);
  const styles = getComputedStyle(container);

  const rowHeight = parseInt(styles.gridAutoRows);
  const gap = parseInt(styles.gap);

  const content = card.querySelector(".card__content");
  const height = content.getBoundingClientRect().height;

  const span = Math.ceil((height + gap) / (rowHeight + gap));

  card.style.gridRowEnd = `span ${span}`;
}

async function createCard(item) {
  const trenutnaKategorija = document.getElementById("kategorija");
  const card = document.createElement("div");
  card.className = "card";

  const content = document.createElement("div");
  content.className = "card__content";

  const imgContainer = document.createElement("div");
  imgContainer.className = "card__img__container";

  const img = document.createElement("img");
  img.src = `./assets/images/${trenutnaKategorija.innerText}/${item.image}`;
  img.className = "card__img";

  const textContainer = document.createElement("div");
  textContainer.className = "card__text__container";

  const title = document.createElement("h2");
  title.textContent = item.name;

  const price = document.createElement("p");
  price.textContent = item.price;

  const basketImg = document.createElement("img");
  basketImg.src = "/assets/images/basket.png";
  basketImg.className = "card__basket";
  const basketLink = document.createElement("a");
  basketLink.appendChild(basketImg);
  basketLink.href = "#";
  basketLink.addEventListener("click", (e) => {
    addToCart(e);
  });

  let cart = await loadCart();
  let count = cart.find((x) => x.name === item.name);
  //let count = item.count;
  console.log("count: ", count);
  if (count) {
    const counter = document.createElement("p");
    counter.className = "counter";
    const counterContainer = document.createElement("div");
    counterContainer.className = "counter__container";
    if (!item.categoryName) {
      counter.classList.add("counter-top");
    } else {
      counter.classList.add("counter-left");
      counter.classList.remove("counter");
    }

    counter.textContent = count.count;
    counterContainer.appendChild(counter);
    imgContainer.appendChild(counterContainer);
  }
  if (item.categoryName) {
    img.src = `./assets/images/${item.categoryName}/${item.image}`;
    imgContainer.appendChild(img);
  } else {
    imgContainer.append(img, basketLink);
  }

  textContainer.append(title, price);
  content.append(imgContainer, textContainer);
  card.append(content);
  //card.style.transform = `rotate(${Math.random() - 0.5}deg)`;
  if (!img.complete) {
    img.onload = () => resizeCard(card);
  }

  return card;
}

async function addToCart(e) {
  e.preventDefault();
  let cart = await loadCart();
  const imageContainer = e.target.parentElement.parentElement;
  const card = imageContainer.parentElement;
  const product = card.querySelector(".card__text__container h2").textContent;
  const response = await fetch(`/cart/add/${encodeURIComponent(product)}`, {
    method: "POST",
  });
  //const carta = await response.json();
  //console.log(product, carta);
  let counter = card.querySelector(".counter");
  if (!counter) {
    counter = document.createElement("p");
    counter.className = "counter";
    counter.classList.add("counter-top");
    imageContainer.appendChild(counter);
    counter.textContent = 1;
    //cart.push({ product: product, count: counter.textContent });
  } else {
    counter.textContent = parseInt(counter.textContent) + 1;
    //cart.find((x) => x.product === product).count = counter.textContent;
  }
  //saveCart(cart);
  await updateCart();
  console.log(cart);
}

async function updateCart() {
  let cart = await loadCart();
  console.log(cart);
  let total = 0;
  cart.forEach(({ count }) => {
    //console.log(count);
    total += parseInt(count);
  });
  let kosara = document.getElementById("cart");
  let counter = document.querySelector("#kosara .counter");
  console.log("Total: ", total);
  if (!counter) {
    if (!total) return;
    counter = document.createElement("p");
    counter.className = "counter";
    counter.textContent = total;
    kosara.appendChild(counter);
  } else {
    if (!total) {
      counter.remove();
    }
    counter.textContent = total;
  }
}
async function loadCart() {
  /*
  return JSON.parse(
    localStorage.getItem('damSeKladitDaNitkoNemaOvajNazivLocalStoragea')
  );*/
  let cart = await fetch("/cart/getAll");
  try {
    cart = await cart.json();
  } catch {
    cart = [];
  }
  return cart;
}
function saveCart(cart) {
  localStorage.setItem(
    "damSeKladitDaNitkoNemaOvajNazivLocalStoragea",
    JSON.stringify(cart),
  );
}

async function pronadiInfo(product) {
  let res = await fetch(`/home/getProductCategory/${product.name}`);
  category = await res.text();
  console.log("Categorija:      ", category);
  let article = { ...product, categoryName: category };
  console.log("---------------");
  console.log(article);
  return article;
}

async function incrementCounter(e) {
  //cart = loadCart();
  //console.log(cart);
  //console.log(e.target);
  const cardContent = e.target.parentElement.parentElement.parentElement;
  const prodName = cardContent.querySelector(
    ".card__text__container h2",
  ).textContent;
  let res = await fetch(`/cart/add/${prodName}`, { method: "POST" });
  const counter = cardContent.querySelector(".counter-left");
  counter.textContent = parseInt(counter.textContent) + 1;
  /*let cartProduct = cart.find(x => x.product === prodName);
  cartProduct.count = counter.textContent;
  console.log('Saving cart');
  saveCart(cart);*/
  updateCart();
}

async function decrementCounter(e) {
  //cart = await loadCart();
  //console.log(cart);
  //console.log(e.target);
  const cardContent = e.target.parentElement.parentElement.parentElement;
  const prodName = cardContent.querySelector(
    ".card__text__container h2",
  ).textContent;
  let res = await fetch(`/cart/remove/${prodName}`, { method: "DELETE" });
  const counter = cardContent.querySelector(".counter-left");
  counter.textContent = parseInt(counter.textContent) - 1;
  if (counter.textContent == "0") {
    //const index = cart.findIndex((x) => x.product === prodName);
    //cart.splice(index, 1);
    //saveCart(cart);
    await updateCart();
    renderCart();
    return;
  }
  //let cartProduct = cart.find((x) => x.product === prodName);
  //cartProduct.count = counter.textContent;
  //console.log("Saving cart");
  //saveCart(cart);
  updateCart();
}
