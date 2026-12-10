const CART_KEY = 'da-buggah-smackah-cart';
const PRICE_CENTS = 2699;
const clampQuantity = (value: number) => Number.isFinite(value) ? Math.max(0, Math.min(99, Math.floor(value))) : 0;
let memoryQuantity = 0;
let storageAvailable = true;
function getQuantity(): number {
  if (!storageAvailable) return memoryQuantity;
  try {
    const saved = localStorage.getItem(CART_KEY);
    memoryQuantity = saved === null ? 0 : clampQuantity(Number(saved));
    return memoryQuantity;
  } catch { storageAvailable = false; return memoryQuantity; }
}
function setQuantity(value: number) {
  memoryQuantity = clampQuantity(value);
  try { localStorage.setItem(CART_KEY, String(memoryQuantity)); } catch { storageAvailable = false; }
  renderCart();
}
const money = (quantity: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(quantity * PRICE_CENTS / 100);
function renderCart() {
  const quantity = getQuantity();
  document.querySelectorAll('[data-cart-count]').forEach((element) => { element.textContent = String(quantity); });
  const empty = document.querySelector<HTMLElement>('#empty-cart');
  const filled = document.querySelector<HTMLElement>('#filled-cart');
  if (empty) empty.hidden = quantity > 0;
  if (filled) filled.hidden = quantity === 0;
  const input = document.querySelector<HTMLInputElement>('#cart-quantity');
  if (input) input.value = String(quantity || 1);
  for (const selector of ['#line-total', '#cart-subtotal']) {
    const total = document.querySelector(selector);
    if (total) total.textContent = money(quantity);
  }
}
document.querySelectorAll<HTMLButtonElement>('[data-add-to-cart]').forEach((button) => {
  button.addEventListener('click', () => {
    const quantityInput = document.querySelector<HTMLInputElement>('#product-quantity');
    if (quantityInput && !quantityInput.reportValidity()) return;
    const quantity = Math.max(1, clampQuantity(Number(quantityInput?.value || 1)));
    const previous = getQuantity();
    if (previous + quantity > 99) {
      const feedback = button.parentElement?.querySelector('.add-feedback');
      if (feedback) feedback.textContent = 'You can add up to 99 Smackahs. View your cart to adjust the quantity.';
      return;
    }
    setQuantity(previous + quantity);
    const feedback = button.parentElement?.querySelector('.add-feedback');
    if (feedback) {
      feedback.replaceChildren(document.createTextNode('Added! '));
      const link = document.createElement('a');
      link.href = '/cart'; link.textContent = 'View cart'; feedback.append(link);
    }
    const announcement = document.querySelector('#cart-announcement');
    if (announcement) announcement.textContent = `${quantity} added to your cart. ${getQuantity()} items total.`;
  });
});
document.querySelector<HTMLInputElement>('#cart-quantity')?.addEventListener('change', (event) => {
  const input = event.currentTarget as HTMLInputElement;
  if (!input.checkValidity()) { input.reportValidity(); renderCart(); return; }
  setQuantity(Number(input.value));
});
document.querySelector('#remove-item')?.addEventListener('click', () => setQuantity(0));
window.addEventListener('storage', (event) => { if (event.key === CART_KEY || event.key === null) renderCart(); });
renderCart();
