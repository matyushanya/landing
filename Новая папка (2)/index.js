let count = 0;
let totalprice = 0;
let carttext = '';
function addtocart(name, price) {
    count = count + 1;
    totalprice = totalprice + price;
    carttext = carttext + name + ' — ' + price + ' руб.<br>';
    document.getElementById('cartcount').innerHTML = count;
    const toast = document.getElementById('toast');
    toast.innerHTML = 'Добавлено: ' + name;
    toast.style.display = 'block';
    setTimeout(function () {
        toast.style.display = 'none';
    }, 2000);
}
function togglecart() {
    const modal = document.getElementById('cartmodal');
    if (modal.style.display === 'block') {
        modal.style.display = 'none';
    } else {
        if (count === 0) {
            document.getElementById('cartitems').innerHTML = 'Корзина пуста';
        } else {
            document.getElementById('cartitems').innerHTML = carttext;
        }
        document.getElementById('carttotal').innerHTML = totalprice;
        modal.style.display = 'block';
    }
}
function clearcart() {
    count = 0;
    totalprice = 0;
    carttext = '';
    document.getElementById('cartcount').innerHTML = 0;
    document.getElementById('cartitems').innerHTML = 'Корзина пуста';
    document.getElementById('carttotal').innerHTML = 0;
}
function filterproducts(category) {
    const cards = document.getElementsByClassName('productcard');
    for (let i = 0; i < cards.length; i++) {
        if (category === 'all' || cards[i].classList.contains(category)) {
            cards[i].style.display = 'block';
        } else {
            cards[i].style.display = 'none';
        }
    }
}
function sendform(event) {
    event.preventDefault();
    document.getElementById('formsuccess').style.display = 'block';
    document.getElementById('callbackform').reset();
}
