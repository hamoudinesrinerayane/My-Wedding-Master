// Language Switch Function
document.querySelectorAll('.language-btn').forEach(btn => {
btn.addEventListener('click', function() {
const lang = this.getAttribute('data-lang');

// Update active button
document.querySelectorAll('.language-btn').forEach(btn => {
btn.classList.remove('active');
});
this.classList.add('active');

// Update HTML direction and lang attribute
document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
document.documentElement.lang = lang;
});
});

// Navigation item click
document.querySelectorAll('.nav-item').forEach(item => {
item.addEventListener('click', function() {
document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
this.classList.add('active');
});
});

// Mobile menu button
document.querySelector('.mobile-menu-btn').addEventListener('click', function() {
document.querySelector('.floating-nav').classList.toggle('mobile-show');
});

// Moodboard Functionality
let moodboardItems = [];

function toggleMoodboard() {
document.getElementById('moodboardPanel').classList.toggle('active');
}

function addToMoodboard(btn) {
const card = btn.closest('.decor-card');
const imgSrc = card.querySelector('img').src;
const title = card.querySelector('.card-title').textContent;

moodboardItems.push({ imgSrc, title });
updateMoodboard();

// Show confirmation
const message = document.documentElement.lang === 'ar' ? 'تمت الإضافة إلى اللوحة' : 'Added to moodboard';
showToast(message);
}

function removeFromMoodboard(index) {
moodboardItems.splice(index, 1);
updateMoodboard();
}

function updateMoodboard() {
const container = document.getElementById('moodboardItems');
const countElement = document.getElementById('moodboardCount');

// Update count
countElement.textContent = moodboardItems.length;

// Update items
if (moodboardItems.length === 0) {
container.innerHTML = `
<div class="moodboard-empty lang-en">Your saved items will appear here</div>
<div class="moodboard-empty lang-ar">ستظهر العناصر المحفوظة هنا</div>
`;
} else {
container.innerHTML = '';
moodboardItems.forEach((item, index) => {
const itemElement = document.createElement('div');
itemElement.className = 'moodboard-item';
itemElement.innerHTML = `
<img src="${item.imgSrc}" alt="${item.title}">
<div class="remove-item" onclick="removeFromMoodboard(${index})">
<i class="fas fa-times"></i>
</div>
`;
container.appendChild(itemElement);
});
}
}

function clearMoodboard() {
if (confirm(document.documentElement.lang === 'ar' ?
'هل أنت متأكد من مسح جميع العناصر؟' :
'Are you sure you want to clear all items?')) {
moodboardItems = [];
updateMoodboard();
}
}

function saveMoodboard() {
// Here you would typically save to database or localStorage
showToast(document.documentElement.lang === 'ar' ?
'تم حفظ اللوحة بنجاح' : 'Moodboard saved successfully');
}

function viewDetails(btn) {
const card = btn.closest('.decor-card');
const title = card.querySelector('.card-title').textContent;
alert(document.documentElement.lang === 'ar' ?
`عرض تفاصيل: ${title}` : `Viewing details for: ${title}`);
}

function showToast(message) {
const toast = document.createElement('div');
toast.style.position = 'fixed';
toast.style.bottom = '20px';
toast.style.left = '50%';
toast.style.transform = 'translateX(-50%)';
toast.style.backgroundColor = 'var(--mauve)';
toast.style.color = 'white';
toast.style.padding = '12px 24px';
toast.style.borderRadius = '25px';
toast.style.boxShadow = '0 3px 10px rgba(0,0,0,0.2)';
toast.style.zIndex = '1000';
toast.style.animation = 'fadeInOut 3s';
toast.textContent = message;

document.body.appendChild(toast);

setTimeout(() => {
toast.remove();
}, 3000);
}

// Style Filter
document.querySelectorAll('.style-option').forEach(option => {
option.addEventListener('click', function() {
document.querySelectorAll('.style-option').forEach(opt => opt.classList.remove('active'));
this.classList.add('active');

const style = this.getAttribute('data-style');
document.querySelectorAll('.decor-card').forEach(card => {
if (style === 'all' || card.getAttribute('data-style') === style) {
card.style.display = 'block';
} else {
card.style.display = 'none';
}
});
});
});

function filterFashion(category) {
document.querySelectorAll('.style-option').forEach(opt => opt.classList.remove('active'));
event.target.classList.add('active');

document.querySelectorAll('.fashion-card').forEach(card => {
if (category === 'all' || card.getAttribute('data-category') === category) {
card.style.display = 'block';
} else {
card.style.display = 'none';
}
});
}

function viewDetails(btn) {
const card = btn.closest('.fashion-card');
const title = card.querySelector('.card-title').textContent;
alert(document.documentElement.lang === 'ar' ?
`عرض تفاصيل: ${title}` : `Viewing details for: ${title}`);
}

function toggleFavorite(btn) {
btn.querySelector('i').classList.toggle('far');
btn.querySelector('i').classList.toggle('fas');

if (btn.querySelector('i').classList.contains('fas')) {
const message = document.documentElement.lang === 'ar' ?
'تمت الإضافة إلى المفضلة' : 'Added to favorites';
showToast(message);
}
}

function viewCatalog(btn) {
const catalog = btn.closest('.catalog-card');
const title = catalog.querySelector('.catalog-title').textContent;
alert(document.documentElement.lang === 'ar' ?
`فتح الكتالوج: ${title}` : `Opening catalog: ${title}`);
}

document.querySelectorAll('.language-btn').forEach(btn => {
btn.addEventListener('click', function() {
const lang = this.getAttribute('data-lang');

if(lang === 'ar') {
document.querySelector('.footer-logo').textContent = 'ماي ويدنج ماستر';
document.querySelector('.footer-about').textContent = 'نصنع تجارب زفاف لا تُنسى بشغف واهتمام بالتفاصيل';
document.querySelector('.footer-heading:nth-of-type(1)').textContent = 'روابط سريعة';
}
});
});
