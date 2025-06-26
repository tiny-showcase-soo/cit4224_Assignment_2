import Lenis from 'lenis'

// smooth scroll
const lenis = new Lenis({
    duration: 2
})

function raf(time) {
  lenis.raf(time)
  requestAnimationFrame(raf)
}
requestAnimationFrame(raf)

// Product data
const products = [
    { id: 0, image: '/utils/image/cup.png', title: 'Buy 1 Free 1 Earl Grey', price: 8, category: 'Special Offers' },
    { id: 1, image: '/utils/image/cup.png', title: '50% Off Jasmine Tea', price: 7, category: 'Special Offers' },
    { id: 2, image: '/utils/image/cup.png', title: 'Classic Milk Tea', price: 6, category: 'Drinks' },
    { id: 3, image: '/utils/image/cup.png', title: 'Matcha Latte', price: 7, category: 'Drinks' },
    { id: 4, image: '/utils/image/cup.png', title: 'Chocolate Cake Slice', price: 5, category: 'Cakes' },
    { id: 5, image: '/utils/image/cup.png', title: 'Cheesecake', price: 6, category: 'Cakes' },
    { id: 6, image: '/utils/image/cup.png', title: 'Afternoon Tea Set', price: 15, category: 'Sets' },
    { id: 7, image: '/utils/image/cup.png', title: 'Family Tea Set', price: 25, category: 'Sets' },
    { id: 8, image: '/utils/image/cup.png', title: 'Fruit Tea Set', price: 18, category: 'Sets' }
]

// Output container: 2nd div of .Product
const outputDiv = document.querySelector('.Product > div:nth-of-type(2)');

// Display products
function displayItem(items) {
    outputDiv.innerHTML = items.map(item => `
        <div>
            <div>
                <img src="${item.image}" alt="${item.title}">
            </div>
            <div>
                <p>${item.title}</p>
                <p>$${item.price}.00</p>
                <p>${item.category}</p>
                <button>Add to cart</button>
            </div>
        </div>
    `).join('');
}

// Initial display
displayItem(products);

// Search bar logic
const searchInput = document.querySelector('.Product input[type="text"]');
const searchButton = document.querySelector('.Product button');

function filterAndDisplay() {
    const searchData = searchInput.value.toLowerCase();
    const filtered = products.filter(item =>
        item.title.toLowerCase().includes(searchData)
    );
    displayItem(filtered);
}

searchInput.addEventListener('keyup', filterAndDisplay);
searchButton.addEventListener('click', e => {
    e.preventDefault();
    filterAndDisplay();
});

// Category click logic
const categoryPs = document.querySelectorAll('.Product > div:nth-of-type(1) > p');
categoryPs.forEach(p => {
    p.addEventListener('click', () => {
        // Get the text node after the <img>
        const text = p.childNodes[1].textContent.trim();
        const filtered = products.filter(item => item.category === text);
        displayItem(filtered);
    });
});

$('.Product > div:nth-of-type(2) > div > div:nth-of-type(1) > img').on('click', ()=>{
    window.location.href = "/page/product_view.html"
})

