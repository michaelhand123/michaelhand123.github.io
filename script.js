// Price calculator: same services, prices and rule as maxpress-laundry.vercel.app
const services = [
  { name: 'Wash only', price: 10000 },
  { name: 'Wash and dry', price: 25000 },
  { name: 'Dry only', price: 15000 },
  { name: 'Wash, dry and fold', price: 30000 },
  { name: 'Wash, dry and iron', price: 40000 },
  { name: 'Iron only', price: 35000 },
  { name: 'Small bed cover', price: 25000, perItem: true },
  { name: 'Large bed cover', price: 35000, perItem: true },
];

const $ = (id) => document.getElementById(id);
const rupiah = (n) => 'Rp' + n.toLocaleString('id-ID');

services.forEach((s, i) => $('service').add(new Option(s.name, i, i === 3, i === 3)));

function update() {
  const s = services[$('service').value];
  const amount = Math.max(0, Number($('amount').value) || 0);
  const units = Math.max(1, s.perItem ? Math.round(amount) : Math.ceil(amount / 5));

  $('amountLabel').textContent = s.perItem ? 'Number of bed covers' : 'Weight in kg';
  $('amount').step = s.perItem ? 1 : 0.5;
  $('total').textContent = rupiah(units * s.price);
  $('how').textContent = s.perItem
    ? `${units} × ${rupiah(s.price)} each`
    : `${units} × 5 kg at ${rupiah(s.price)}`;

  // One bar per 5 kg load, filled by how much of it is used
  $('loads').replaceChildren(...Array.from({ length: Math.min(units, 12) }, (_, i) => {
    const bar = document.createElement('i');
    const used = s.perItem ? 1 : Math.min(1, Math.max(0, amount / 5 - i));
    bar.style.setProperty('--fill', used * 100 + '%');
    return bar;
  }));
}

$('calc').addEventListener('input', update);
$('calc').addEventListener('submit', (e) => e.preventDefault());
update();
