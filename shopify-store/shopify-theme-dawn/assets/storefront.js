(() => {
 const builder = document.querySelector('[data-box-builder]');
 if (!builder) return;
 const cards = [...builder.querySelectorAll('.product-card')];
 const selected = new Set();
 const count = builder.querySelector('[data-selection-count]');
 const addButton = builder.querySelector('[data-add-box]');
 const message = builder.querySelector('[data-builder-message]');
 const nextStep = builder.querySelector('.step:last-child');
 let saving = false;
 function update() {
 count.textContent = selected.size;
 addButton.disabled = selected.size !== 3 || saving || !builder.dataset.variantId;
 nextStep?.classList.toggle('active', selected.size === 3);
 }
 cards.forEach((card) => {
 const button = card.querySelector('.product-select');
 const name = card.dataset.product;
 button.addEventListener('click', () => {
 if (selected.has(name)) selected.delete(name);
 else selected.add(name);
 const isSelected = selected.has(name);
 button.setAttribute('aria-pressed', String(isSelected));
 card.classList.toggle('selected', isSelected);
 card.querySelector('.select-note').textContent = isSelected ? '✓ In your box' : '+ Add to your box';
 message.textContent = '';
 update();
 });
 });
 addButton.addEventListener('click', async () => {
 if (selected.size !== 3 || saving) return;
 saving = true;
 message.textContent = 'Adding your box…';
 update();
 try {
 const response = await fetch(`${window.Shopify.routes.root}cart/add.js`, {
 method: 'POST',
 headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
 body: JSON.stringify({
 items: [{
 id: Number(builder.dataset.variantId),
 quantity: 1,
 properties: { 'In your box': [...selected].join(', ') },
 }],
 }),
 });
 const result = await response.json();
 if (!response.ok) throw new Error(result.description || 'We could not add that box. Please try again.');
 window.location.assign(`${window.Shopify.routes.root}cart`);
 } catch (error) {
 message.textContent = error.message;
 saving = false;
 update();
 }
 });
 const menuButton = document.querySelector('.menu-button');
 menuButton?.addEventListener('click', () => {
 const open = menuButton.getAttribute('aria-expanded') === 'true';
 menuButton.setAttribute('aria-expanded', String(!open));
 document.querySelector('.store-nav')?.classList.toggle('open', !open);
 });
 document.querySelectorAll('.store-nav a').forEach((link) => link.addEventListener('click', () => {
 menuButton?.setAttribute('aria-expanded', 'false');
 document.querySelector('.store-nav')?.classList.remove('open');
 }));
 update();
})();

