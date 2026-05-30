const imageData = document.getElementById('image-data');
const images = imageData.dataset.images.split(',');
const thumbImages = imageData.dataset.thumbs.split(',');

let currentIdx = 0;
let cartQty = 0;
let cartCount = 0;

function buildThumbs(container, cls) {
  container.innerHTML = '';
  thumbImages.forEach((src, i) => {
    const div = document.createElement('div');
    div.className = cls + (i === currentIdx ? ' active' : '');
    div.innerHTML = `<img src="${src}" alt="Thumbnail ${i + 1}">`;
    div.addEventListener('click', () => setImage(i));
    container.appendChild(div);
  });
}

function setImage(i) {
  currentIdx = i;
  document.getElementById('mainImg').src = images[i];
  document.getElementById('lightboxImg').src = images[i];

  document.querySelectorAll('.thumb').forEach((t, j) => t.classList.toggle('active', j === i));
  document.querySelectorAll('.lightbox-thumb').forEach((t, j) => t.classList.toggle('active', j === i));
}

buildThumbs(document.getElementById('thumbnailsDesktop'), 'thumb');
buildThumbs(document.getElementById('lightboxThumbs'), 'lightbox-thumb');
setImage(0);

// mobile nav arrows
document.getElementById('prevBtn').addEventListener('click', () => setImage((currentIdx - 1 + images.length) % images.length));
document.getElementById('nextBtn').addEventListener('click', () => setImage((currentIdx + 1) % images.length));

// lightbox arrows
document.getElementById('lbPrev').addEventListener('click', () => setImage((currentIdx - 1 + images.length) % images.length));
document.getElementById('lbNext').addEventListener('click', () => setImage((currentIdx + 1) % images.length));

document.getElementById('mainImageWrap').addEventListener('click', function (e) {
  if (window.innerWidth > 900 && !e.target.closest('.nav-arrow')) {
    document.getElementById('lightbox').classList.add('open');
  }
});
document.getElementById('lightboxClose').addEventListener('click', () => document.getElementById('lightbox').classList.remove('open'));
document.getElementById('lightbox').addEventListener('click', function (e) {
  if (e.target === this) this.classList.remove('open');
});

// quantity
document.getElementById('qtyPlus').addEventListener('click', () => {
  cartQty++;
  document.getElementById('qtyVal').textContent = cartQty;
});
document.getElementById('qtyMinus').addEventListener('click', () => {
  if (cartQty > 0) {
    cartQty--;
    document.getElementById('qtyVal').textContent = cartQty;
  }
});

// Add
document.getElementById('addToCartBtn').addEventListener('click', () => {
  if (cartQty === 0) return;
  cartCount = cartQty;
  const badge = document.getElementById('cartBadge');
  badge.textContent = cartCount;
  badge.classList.add('visible');

  document.getElementById('cartQtyDisplay').textContent = cartCount;
  document.getElementById('cartTotalDisplay').textContent = '$' + (125 * cartCount).toFixed(2);
  document.getElementById('cartItemImg').src = thumbImages[0];
  document.getElementById('cartEmpty').style.display = 'none';
  document.getElementById('cartItems').style.display = 'block';
});

// delete
document.getElementById('deleteBtn').addEventListener('click', () => {
  cartCount = 0;
  cartQty = 0;
  document.getElementById('qtyVal').textContent = 0;
  document.getElementById('cartBadge').classList.remove('visible');
  document.getElementById('cartEmpty').style.display = 'flex';
  document.getElementById('cartItems').style.display = 'none';
});

// dropdown toggle
const cartBtn = document.getElementById('cartBtn');
const cartDropdown = document.getElementById('cartDropdown');
cartBtn.addEventListener('click', (e) => { e.stopPropagation(); cartDropdown.classList.toggle('open'); });
document.addEventListener('click', (e) => {
  if (!cartDropdown.contains(e.target) && e.target !== cartBtn) cartDropdown.classList.remove('open');
});

// Mobile 
document.getElementById('menuBtn').addEventListener('click', () => {
  document.getElementById('mobileNav').classList.add('open');
  document.getElementById('mobileOverlay').classList.add('open');
});
function closeMenu() {
  document.getElementById('mobileNav').classList.remove('open');
  document.getElementById('mobileOverlay').classList.remove('open');
}
document.getElementById('menuClose').addEventListener('click', closeMenu);
document.getElementById('mobileOverlay').addEventListener('click', closeMenu);