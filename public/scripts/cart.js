async function renderCart() {
  //cart = await fetch('/cart/getAll');
  //cart = await cart.json();
  cart = await loadCart();
  console.log(cart);

  const proizvodi = document.getElementById('proizvodi');
  proizvodi.replaceChildren();
  proizvodi.classList.add('vertical');
  cart.forEach(async (element) => {
    console.log(element);
    let article = await pronadiInfo(element);
    /*
    let category = await fetch(`/home/getProductCategory/${element.name}`)
    category = await category.text();
    let article = {...element, categoryName: category};
    */
    console.log(article);
    const card = await createCard(article);
    const price = card.querySelector('.card__text__container p');
    price.textContent = 'Total: ' + (article.price * article.count).toFixed(2);

    card.querySelectorAll('img').forEach(img => {img.remove()});


    const plus = document.createElement('img');
    plus.src = './assets/images/plus.png';
    plus.classList.add('button');
    plus.classList.add('btn-right');
    plus.onclick = (e) => {
      incrementCounter(e);
    };

    const minus = document.createElement('img');
    minus.src = './assets/images/minus.png';
    minus.classList.add('button');
    minus.classList.add('btn-left');
    minus.onclick = (e) => {
      decrementCounter(e);
    };
    const counterContainer = card.querySelector('.counter__container');
    counterContainer.insertBefore(minus, counterContainer.firstChild);
    counterContainer.append(plus);
    proizvodi.append(card);
  });
}
const naslovElem = document.querySelector('#naslov h1');
naslovElem.textContent = 'MusicShop';

updateCart();

renderCart();
