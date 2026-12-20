const coffees = [
  { name: 'Espresso', price: '3.50', description: 'A little cup of bold, beautiful balance.', image: 'photo-1510707577719-ae7c14805e3a' },
  { name: 'Cappuccino', price: '4.75', description: 'Rich espresso, soft milk, cloud-like foam.', image: 'photo-1572442388796-11668a67e53d' },
  { name: 'Caffè Latte', price: '4.95', description: 'Smooth espresso with silky steamed milk.', image: 'photo-1461023058943-07fcbe16d735' },
  { name: 'Americano', price: '3.95', description: 'Espresso opened up, lovely and unhurried.', image: 'photo-1551030173-122aabc4489c' },
  { name: 'Mocha', price: '5.25', description: 'A happy meeting of chocolate and coffee.', image: 'photo-1578314675249-a6910f80cc4e' },
  { name: 'Iced Coffee', price: '4.95', description: 'Cool, bright, and just right over ice.', image: 'photo-1517701604599-bb29b565090c' },
  { name: 'Caramel Macchiato', price: '5.50', description: 'Velvety milk, espresso, caramel drizzle.', image: 'photo-1461023058943-07fcbe16d735' },
  { name: 'Cold Brew', price: '5.00', description: 'Slow-steeped for a mellow, smooth finish.', image: 'photo-1517701550927-30cf4ba1dba5' }
];

document.querySelector('#menu-grid').innerHTML = coffees.map((coffee, index) => `
  <article class="menu-card">
    <img src="https://images.unsplash.com/${coffee.image}?auto=format&fit=crop&w=700&q=80" alt="${coffee.name} served fresh" loading="lazy">
    <div class="menu-info"><div class="menu-title-row"><h3>${coffee.name}</h3><span class="menu-price">$${coffee.price}</span></div>
      <p>${coffee.description}</p><button class="add-button" data-coffee="${coffee.name}">ADD TO MY ORDER <span>+</span></button></div>
  </article>`).join('');

const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

const reviews = [
  { quote: '“The kind of place that remembers your coffee and somehow makes Monday feel like Friday.”', name: 'Jamie R.', initial: 'J' },
  { quote: '“A genuinely lovely little pause in the middle of a busy day. And the latte is unreal.”', name: 'Sofia M.', initial: 'S' },
  { quote: '“Brought a friend once. Now it’s our Friday ritual. The people here just get it.”', name: 'Alex T.', initial: 'A' }
];
let reviewIndex = 0;
function showReview(direction) {
  reviewIndex = (reviewIndex + direction + reviews.length) % reviews.length;
  const review = reviews[reviewIndex];
  document.querySelector('#review-text').textContent = review.quote;
  document.querySelector('#review-name').textContent = review.name;
  document.querySelector('.avatar').textContent = review.initial;
  document.querySelector('#review-count').textContent = `0${reviewIndex + 1} / 0${reviews.length}`;
}
document.querySelector('#prev-review').addEventListener('click', () => showReview(-1));
document.querySelector('#next-review').addEventListener('click', () => showReview(1));

const basket = [];
const basketCopy = document.querySelector('.order-card div>p:last-child');
document.querySelector('#menu-grid').addEventListener('click', event => {
  const button = event.target.closest('.add-button');
  if (!button) return;
  basket.push(button.dataset.coffee);
  basketCopy.textContent = `${basket.length} ${basket.length === 1 ? 'coffee' : 'coffees'} in your order · ${basket.slice(-2).join(', ')}${basket.length > 2 ? '…' : ''}`;
  button.innerHTML = `ADDED TO YOUR ORDER <span>✓</span>`;
  button.classList.add('added');
});

document.querySelector('.contact-form').addEventListener('submit', async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const message = form.querySelector('.form-message');
  const submitButton = form.querySelector('button[type="submit"]');
  const name = form.elements.name.value.trim();
  const originalButton = submitButton.innerHTML;

  if (form.elements.botcheck.checked) return;
  submitButton.disabled = true;
  submitButton.textContent = 'Sending…';
  message.textContent = '';
  message.style.color = '';

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: new FormData(form)
    });
    const result = await response.json();
    if (!response.ok || !result.success) {
      throw new Error(result.message || 'The message could not be sent. Please try again.');
    }
    message.textContent = `Thanks, ${name}! Your note has been sent.`;
    form.reset();
  } catch (error) {
    message.textContent = error.message || 'Something went wrong. Please try again.';
    message.style.color = '#a33d2c';
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = originalButton;
  }
});
