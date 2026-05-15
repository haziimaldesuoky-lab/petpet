// 1. وظيفة لتحديث الرقم اللي بيظهر فوق أيقونة السلة
function updateCartBadge() {
    let cart = JSON.parse(localStorage.getItem('myCart')) || [];
    // الكود بيدور على العنصر اللي واخد class اسمه cart-count
    const badge = document.querySelector('.cart-count'); 
    
    if (badge) {
        badge.innerText = cart.length; // بيخلي الرقم يساوي عدد المنتجات في السلة
    }
}

// 2. كود مراقبة الضغط على الأزرار (Add to Cart)
document.addEventListener('click', function (e) {
    if (e.target.classList.contains('add-to-cart-btn')) {
        
        // جلب بيانات المنتج من الكارت اللي اتداس عليه (زي ما عملنا قبل كدة)
        const productCard = e.target.closest('.product-card');
        const productName = productCard.querySelector('.product-name').innerText;
        const productPriceText = productCard.querySelector('.product-price').innerText;
        const productPrice = parseFloat(productPriceText.replace(/[^\d.]/g, ''));

        let cart = JSON.parse(localStorage.getItem('myCart')) || [];

        // إضافة المنتج الجديد
        cart.push({
            title: productName,
            price: productPrice,
            quantity: 1
        });

        localStorage.setItem('myCart', JSON.stringify(cart));

        // --- الخطوة المهمة: تحديث الرقم فوراً بعد الإضافة ---
        updateCartBadge();

        alert("Done! " + productName + " added to cart.");
    }
});

// 3. تشغيل التحديث أول ما أي صفحة تفتح عشان الرقم يفضل ظاهر
updateCartBadge();



const searchInput = document.querySelector('.search-bar');
const resultsContainer = document.getElementById('search-results');

function getProductsFromPage() {
    const products = [];
    const productCards = document.querySelectorAll('.product-card'); 

    productCards.forEach(card => {
        const titleElement = card.querySelector('.product-name');
        const imgElement = card.querySelector('img');
        const priceElement = card.querySelector('.product-price') || card.querySelector('.price'); 

        if (titleElement && imgElement) {
            products.push({
                title: titleElement.innerText,
                price: priceElement ? priceElement.innerText : "",
                image: imgElement.src,
                element: card 
            });
        }
    });
    return products;
}

if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const value = e.target.value.toLowerCase();
        const allProducts = getProductsFromPage(); 
        resultsContainer.innerHTML = ""; 

        if (value.length > 0) {
            const filtered = allProducts.filter(p => p.title.toLowerCase().includes(value));
            filtered.forEach(product => {
                const div = document.createElement('div');
                div.className = "search-item";
                div.style = "display: flex; align-items: center; padding: 10px; cursor: pointer; border-bottom: 1px solid #eee; background: white;";
                div.innerHTML = `
                    <img src="${product.image}" style="width: 40px; height: 40px; border-radius: 4px; margin-right: 10px; object-fit: cover;">
                    <div>
                        <div style="font-weight: bold; font-size: 14px; color: #333;">${product.title}</div>
                        <div style="color: #2ecc71; font-size: 12px;">${product.price}</div>
                    </div>
                `;
                div.onclick = () => {
                    product.element.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    product.element.style.outline = "3px solid #6c5ce7";
                    setTimeout(() => product.element.style.outline = "none", 2000);
                    resultsContainer.style.display = "none";
                    searchInput.value = ""; 
                };
                resultsContainer.appendChild(div);
            });
            resultsContainer.style.display = "block";
        } else {
            resultsContainer.style.display = "none";
        }
    });
}

document.addEventListener('click', (e) => {
    if (resultsContainer && !searchInput.contains(e.target) && !resultsContainer.contains(e.target)) {
        resultsContainer.style.display = "none";
    }
});