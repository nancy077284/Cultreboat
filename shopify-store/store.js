const cards = [...document.querySelectorAll('.product-card')];
const chosen = new Set();
const boxTotal = 1620;
const addBoxButton = document.querySelector('.add-box');
const countLabel = document.querySelector('.selection-count b');
const cartCount = document.querySelector('.cart-count');
const drawerCount = document.querySelector('.drawer-count');
const drawer = document.querySelector('.cart-drawer');
const scrim = document.querySelector('.drawer-scrim');
const cartLines = document.querySelector('.cart-lines');
const cartEmpty = document.querySelector('.cart-empty');
const drawerBottom = document.querySelector('.drawer-bottom');
const toast = document.querySelector('.toast');
let toastTimer;
let boxInBag = false;
function showToast(message) {
 toast.textContent = message;
 toast.classList.add('visible');
 clearTimeout(toastTimer);
 toastTimer = setTimeout(() => toast.classList.remove('visible'), 2400);
}
function updateBuilder() {
 const count = chosen.size;
 countLabel.textContent = count;
 addBoxButton.disabled = count !== 3;
 document.querySelector('.steps .step:last-child')?.classList.toggle('active', count === 3 || boxInBag);
 document.querySelector('.box-price b').textContent = `₹${boxTotal.toLocaleString('en-IN')}`;
}
cards.forEach((card) => {
 const button = card.querySelector('.product-select');
 button.addEventListener('click', () => {
 const name = card.dataset.product;
 if (chosen.has(name)) chosen.delete(name);
 else chosen.add(name);
 const selected = chosen.has(name);
 button.setAttribute('aria-pressed', String(selected));
 card.classList.toggle('selected', selected);
 card.querySelector('.select-note').textContent = selected ? '✓ In your box' : '+ Add to your box';
 updateBuilder();
 });
});
function setDrawer(open) {
 drawer.classList.toggle('open', open);
 drawer.setAttribute('aria-hidden', String(!open));
 scrim.hidden = !open;
 document.body.classList.toggle('drawer-open', open);
 if (open) drawer.querySelector('.drawer-close').focus();
}
function renderCart() {
 const quantity = boxInBag ? 1 : 0;
 cartCount.textContent = quantity;
 drawerCount.textContent = `(${quantity})`;
 cartEmpty.hidden = boxInBag;
 drawerBottom.hidden = !boxInBag;
 cartLines.innerHTML = boxInBag ? `<article class="cart-line"><div class="cart-box-art"><span>Sunday<br /><i>box</i></span></div><div class="cart-line-copy"><div><h3>The Sunday 
box</h3><strong>₹${boxTotal.toLocaleString('en-IN')}</strong></div><p>${[...chosen].join(' · ')}</p><button class="remove-box">Remove</button></div></article>` : '';
 if (boxInBag) drawerBottom.querySelector('.subtotal strong').textContent = `₹${boxTotal.toLocaleString('en-IN')}`;
 cartLines.querySelector('.remove-box')?.addEventListener('click', () => {
 boxInBag = false;
 cards.forEach((card) => { card.classList.remove('selected'); card.querySelector('.product-select').setAttribute('aria-pressed', 'false'); card.querySelector('.select-note').textContent = '+ Add to your box'; });
 chosen.clear();
 updateBuilder();
 renderCart();
 });
}
addBoxButton.addEventListener('click', () => {
 if (chosen.size !== 3) return;
 boxInBag = true;
 renderCart();
 setDrawer(true);
 showToast('Your Sunday box is in the bag.');
});
document.querySelector('.cart-trigger').addEventListener('click', () => { renderCart(); setDrawer(true); });
document.querySelector('.drawer-close').addEventListener('click', () => setDrawer(false));
scrim.addEventListener('click', () => setDrawer(false));
document.querySelector('.continue-shopping').addEventListener('click', () => { setDrawer(false); document.querySelector('#ritual').scrollIntoView({ behavior: 'smooth' }); });
document.querySelector('.checkout-button').addEventListener('click', () => showToast('Checkout preview — connect this theme to your Shopify store to take payment.'));
const menuButton = document.querySelector('.menu-button');
menuButton.addEventListener('click', () => {
 const open = menuButton.getAttribute('aria-expanded') === 'true';
 menuButton.setAttribute('aria-expanded', String(!open));
 document.querySelector('.store-nav').classList.toggle('open', !open);
});
document.querySelectorAll('.store-nav a').forEach((link) => link.addEventListener('click', () => {
 menuButton.setAttribute('aria-expanded', 'false');
 document.querySelector('.store-nav').classList.remove('open');
}));
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') setDrawer(false); });
updateBuilder();
renderCart();