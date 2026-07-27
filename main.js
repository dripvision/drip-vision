// ==========================================================================
// DRIP VISION — LUXURY INTERACTION LOGIC
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. NAVBAR SCROLL EFFECT (Transparent -> Solid)
    const navbar = document.getElementById('navbar');
    
    function handleScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    // 2. CART DRAWER & OVERLAY LOGIC
    const openCartBtn = document.getElementById('open-cart');
    const closeCartBtn = document.getElementById('close-cart');
    const cartDrawer = document.getElementById('cart-drawer');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartCountEl = document.getElementById('cart-count');
    const drawerItemsEl = document.getElementById('drawer-items');
    const drawerTotalPriceEl = document.getElementById('drawer-total-price');
    const checkoutBtn = document.getElementById('checkout-btn');

    let cartState = [];

    function toggleCart(show) {
        if (show) {
            cartDrawer.classList.add('active');
            cartOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        } else {
            cartDrawer.classList.remove('active');
            cartOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    openCartBtn.addEventListener('click', () => toggleCart(true));
    closeCartBtn.addEventListener('click', () => toggleCart(false));
    cartOverlay.addEventListener('click', () => toggleCart(false));

    // 3. QUICK ADD TO CART
    const quickAddBtns = document.querySelectorAll('.quick-add-btn');

    quickAddBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            
            const id = btn.getAttribute('data-id');
            const name = btn.getAttribute('data-name');
            const price = parseFloat(btn.getAttribute('data-price'));
            
            // Add to cart state
            cartState.push({ id, name, price });
            updateCartUI();
            toggleCart(true);
        });
    });

    function updateCartUI() {
        // Update Badge Count
        cartCountEl.textContent = cartState.length;
        
        if (cartState.length === 0) {
            drawerItemsEl.innerHTML = '<p class="empty-cart-msg">Seu carrinho está vazio.</p>';
            drawerTotalPriceEl.textContent = 'R$ 0';
            return;
        }

        // Render Cart Items
        let html = '';
        let total = 0;

        cartState.forEach((item, index) => {
            total += item.price;
            html += `
                <div class="drawer-item">
                    <div>
                        <div class="drawer-item-title">${item.name}</div>
                        <div class="drawer-item-price">R$ ${item.price.toLocaleString('pt-BR')}</div>
                    </div>
                    <button class="remove-item-btn" data-index="${index}" style="background:none; border:none; color:#8A8A8A; cursor:pointer;">Remover</button>
                </div>
            `;
        });

        drawerItemsEl.innerHTML = html;
        drawerTotalPriceEl.textContent = `R$ ${total.toLocaleString('pt-BR')}`;

        // Bind Remove Buttons
        document.querySelectorAll('.remove-item-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.getAttribute('data-index'));
                cartState.splice(idx, 1);
                updateCartUI();
            });
        });
    }

    // 4. CHECKOUT REDIRECTION TO NUVEMSHOP
    checkoutBtn.addEventListener('click', () => {
        if (cartState.length === 0) {
            alert("Adicione pelo menos um modelo ao carrinho.");
            return;
        }

        // Redireciona para o link configurado do primeiro produto ou link geral
        const firstCard = document.querySelector('.luxury-card');
        const nuvemshopUrl = firstCard ? firstCard.getAttribute('data-nuvemshop-link') : "#";

        checkoutBtn.textContent = "PROCESSANDO...";
        checkoutBtn.style.opacity = "0.7";

        setTimeout(() => {
            if (nuvemshopUrl && nuvemshopUrl !== "#") {
                window.location.href = nuvemshopUrl;
            } else {
                alert("Redirecionando para a finalização na Nuvemshop...");
                checkoutBtn.textContent = "FINALIZAR NA NUVEMSHOP";
                checkoutBtn.style.opacity = "1";
            }
        }, 600);
    });

    // 5. LUXURY CARD CLICK TO REDIRECT
    const luxuryCards = document.querySelectorAll('.luxury-card');
    luxuryCards.forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.classList.contains('quick-add-btn')) return;
            
            const link = card.getAttribute('data-nuvemshop-link');
            if (link && link !== "#") {
                window.location.href = link;
            }
        });
    });

    // 6. SEARCH MODAL DEMO
    const searchBtn = document.getElementById('search-btn');
    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            const query = prompt("Pesquisar no catálogo DRIP VISION:");
            if (query) {
                alert(`Buscando por "${query}" no catálogo de luxo...`);
            }
        });
    }
});
