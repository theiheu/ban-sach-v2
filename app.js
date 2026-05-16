// app.js
// This script provides the core functionality for the "Sách Hay" Vietnamese bookstore.
// It handles cart management, dynamic content rendering, page-specific logic,
// form validation, and order processing.

// IMPORTANT: data.js is loaded BEFORE app.js and provides global access to:
// - books[]: array of all book objects
// - getBookBySlug(slug): function to get a book by its slug
// - getBooksByCategory(cat): function to get books by category
// - getFeaturedBooks(): function to get featured books
// - getAllCategories(): function to get all unique categories
// - formatPrice(price): function to format a number as Vietnamese currency
// - searchBooks(query): function to search books by title, author, or description

// --- 1. CART MODULE ---
const CART_KEY = 'sach-hay-cart';
let cart = []; // In-memory representation of the cart items [{bookId, quantity}]

/**
 * Loads the cart from localStorage.
 * Initializes the global 'cart' array.
 * @returns {Array<Object>} The loaded cart items [{bookId, quantity}].
 */
function loadCart() {
    try {
        const storedCart = localStorage.getItem(CART_KEY);
        cart = storedCart ? JSON.parse(storedCart) : [];
    } catch (e) {
        console.error("Lỗi khi tải giỏ hàng từ localStorage:", e);
        cart = []; // Reset cart on error
    }
    return cart;
}

/**
 * Saves the current state of the 'cart' array to localStorage.
 * Also triggers an update of the cart count displayed in the UI.
 */
function saveCart() {
    try {
        localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (e) {
        console.error("Lỗi khi lưu giỏ hàng vào localStorage:", e);
    }
    updateCartCount(); // Always update count after cart changes
}

/**
 * Adds a book to the cart or updates its quantity if already present.
 * @param {Object} book The book object to add.
 * @param {number} qty The quantity to add. Defaults to 1.
 */
function addToCart(book, qty = 1) {
    loadCart(); // Ensure cart is up-to-date
    const existingItemIndex = cart.findIndex(item => item.bookId === book.id);

    if (existingItemIndex > -1) {
        cart[existingItemIndex].quantity += qty;
    } else {
        cart.push({ bookId: book.id, quantity: qty });
    }
    saveCart();
    showToast(`Đã thêm "${book.title}" vào giỏ hàng`);
}

/**
 * Removes an item from the cart based on its book ID.
 * @param {number} bookId The ID of the book to remove.
 */
function removeFromCart(bookId) {
    loadCart();
    const initialLength = cart.length;
    cart = cart.filter(item => item.bookId !== bookId);
    if (cart.length < initialLength) {
        saveCart();
        showToast('Đã xóa sản phẩm khỏi giỏ hàng');
    }
}

/**
 * Updates the quantity of a specific book in the cart.
 * If the new quantity is 0 or less, the item is removed from the cart.
 * @param {number} bookId The ID of the book to update.
 * @param {number} qty The new quantity.
 */
function updateQuantity(bookId, qty) {
    loadCart();
    const itemIndex = cart.findIndex(item => item.bookId === bookId);

    if (itemIndex > -1) {
        if (qty <= 0) {
            cart.splice(itemIndex, 1); // Remove item if quantity is 0 or less
        } else {
            cart[itemIndex].quantity = qty;
        }
        saveCart();
    }
}

/**
 * Retrieves the cart with enriched book data.
 * Each item in the returned array will have a 'book' property containing the full book object.
 * @returns {Array<Object>} An array of cart items, each with {bookId, quantity, book: { ...bookData }}.
 */
function getCart() {
    loadCart();
    return cart.map(item => {
        // Find the full book object using its ID
        const bookData = books.find(b => b.id === item.bookId);
        return bookData ? { ...item, book: bookData } : null;
    }).filter(item => item !== null); // Filter out items where book data couldn't be found (e.g., book removed)
}

/**
 * Calculates the total price of all items currently in the cart.
 * @returns {number} The total price.
 */
function getCartTotal() {
    const enrichedCart = getCart();
    return enrichedCart.reduce((total, item) => total + (item.book.price * item.quantity), 0);
}

/**
 * Calculates the total number of individual items (sum of quantities) in the cart.
 * @returns {number} The total item count.
 */
function getCartCount() {
    loadCart();
    return cart.reduce((total, item) => total + item.quantity, 0);
}

/**
 * Clears all items from the cart.
 */
function clearCart() {
    cart = [];
    saveCart();
}

// --- 2. RENDER HELPERS ---

/**
 * Generates the HTML string for a single book card.
 * Includes image, title, author, price, discount badge, and an add-to-cart button.
 * @param {Object} book The book object.
 * @returns {string} HTML string for the book card.
 */
function renderBookCard(book) {
    const discountPercent = book.originalPrice > book.price
        ? Math.round((1 - book.price / book.originalPrice) * 100)
        : 0;

    return `
        <div class="book-card" data-id="${book.id}">
            <div class="book-card-image" style="position:relative">
                <img src="${book.coverImage}" alt="${book.title}" loading="lazy">
                ${discountPercent > 0 ? `<span class="discount-badge">-${discountPercent}%</span>` : ''}
            </div>
            <div class="book-info">
                <h3 class="book-title">${book.title}</h3>
                <p class="book-author">${book.author}</p>
                <div class="book-price">
                    <span class="price-sale">${formatPrice(book.price)}</span>
                    ${book.originalPrice > book.price ? `<span class="price-original">${formatPrice(book.originalPrice)}</span>` : ''}
                </div>
                <button class="btn btn-primary btn-sm add-to-cart" data-id="${book.id}">+ Thêm vào giỏ</button>
            </div>
        </div>
    `;
}

/**
 * Generates the HTML string for a single item displayed in the cart.
 * Includes product image, title, price, quantity controls, and a remove button.
 * @param {Object} item An enriched cart item {bookId, quantity, book: { ...bookData }}.
 * @returns {string} HTML string for the cart item.
 */
function renderCartItem(item) {
    const book = item.book;
    if (!book) return ''; // Should not happen if getCart() filters nulls

    return `
        <div class="cart-item" data-id="${book.id}">
            <img src="${book.coverImage}" alt="${book.title}" class="cart-item-image">
            <div class="cart-item-details">
                <h4 class="cart-item-title">${book.title}</h4>
                <p class="cart-item-price">${formatPrice(book.price)}</p>
                <div class="cart-item-quantity-controls">
                    <button class="qty-minus btn btn-sm" data-id="${book.id}">-</button>
                    <span class="qty-display">${item.quantity}</span>
                    <button class="qty-plus btn btn-sm" data-id="${book.id}">+</button>
                </div>
                <p class="cart-item-subtotal">Tổng: ${formatPrice(book.price * item.quantity)}</p>
            </div>
            <button class="remove-from-cart btn btn-danger btn-sm" data-id="${book.id}">Xóa</button>
        </div>
    `;
}

// --- 3. BOOK GRID ---

/**
 * Renders a grid of book cards into a specified HTML container.
 * Clears the container's existing content before appending new cards.
 * Attaches event listeners for 'add to cart' buttons within the grid.
 * @param {Array<Object>} booksArray An array of book objects to render.
 * @param {string} containerId The ID of the HTML element to render into.
 */
function renderBookGrid(booksArray, containerId) {
    const container = document.getElementById(containerId);
    if (!container) {
        console.warn(`Container with ID "${containerId}" not found.`);
        return;
    }

    container.innerHTML = ''; // Clear existing content
    if (booksArray.length === 0) {
        container.innerHTML = '<p>Không tìm thấy sách nào.</p>';
        return;
    }

    const fragment = document.createDocumentFragment();
    booksArray.forEach(book => {
        const div = document.createElement('div');
        div.innerHTML = renderBookCard(book);
        fragment.appendChild(div.firstElementChild); // Append the actual book-card div
    });
    container.appendChild(fragment);

    // Attach event listeners for 'add to cart' buttons
    container.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', (event) => {
            const bookId = parseInt(event.currentTarget.dataset.id);
            const book = books.find(b => b.id === bookId); // Find book by ID from the global books array
            if (book) {
                addToCart(book);
            }
        });
    });
}

// --- 7. UTILITY FUNCTIONS ---

let toastTimeout; // To manage multiple toasts or clear previous ones
/**
 * Displays a toast notification with a given message.
 * Creates a toast container if it doesn't exist.
 * @param {string} msg The message to display.
 */
function showToast(msg) {
    let toastContainer = document.getElementById('toast-container');
    if (!toastContainer) {
        // Create toast container if it doesn't exist
        toastContainer = document.createElement('div');
        toastContainer.id = 'toast-container';
        document.body.appendChild(toastContainer);
        // Basic styling for toast container (can be moved to CSS)
        toastContainer.style.position = 'fixed';
        toastContainer.style.bottom = '20px';
        toastContainer.style.right = '20px';
        toastContainer.style.zIndex = '1000';
        toastContainer.style.display = 'flex';
        toastContainer.style.flexDirection = 'column-reverse'; // New toasts appear above old ones
        toastContainer.style.gap = '10px';
        toastContainer.style.pointerEvents = 'none'; // Allow clicks through the container
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = msg;

    // Basic styling for toast message (can be moved to CSS)
    toast.style.backgroundColor = '#333';
    toast.style.color = '#fff';
    toast.style.padding = '10px 15px';
    toast.style.borderRadius = '5px';
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.5s ease-in-out, transform 0.5s ease-out';
    toast.style.transform = 'translateY(20px)';
    toast.style.boxShadow = '0 2px 10px rgba(0,0,0,0.2)';
    toast.style.pointerEvents = 'auto'; // Make toast itself clickable if needed

    toastContainer.appendChild(toast);

    // Animate in
    setTimeout(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateY(0)';
    }, 10); // Small delay to ensure transition applies

    // Animate out and remove
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px)';
        toast.addEventListener('transitionend', () => toast.remove(), { once: true });
    }, 2500); // Display for 2.5 seconds
}

/**
 * Updates the cart count displayed on all elements with specific IDs ('cart-count', 'fc-count').
 * Hides the count if it's zero.
 */
function updateCartCount() {
    const count = getCartCount();
    document.querySelectorAll('#cart-count, #fc-count').forEach(element => {
        element.textContent = count;
        if (count > 0) {
            element.classList.remove('hidden');
        } else {
            element.classList.add('hidden');
        }
    });
}

// --- 5. FORM VALIDATION ---

/**
 * Validates the checkout form fields (name, phone, email, address).
 * Displays error messages next to invalid fields.
 * @returns {boolean} True if the form is valid, false otherwise.
 */
function validateOrderForm() {
    let isValid = true;

    const nameInput = document.getElementById('name');
    const phoneInput = document.getElementById('phone');
    const emailInput = document.getElementById('email');
    const addressInput = document.getElementById('address');

    // Helper function to display or clear error messages for an input field
    const setError = (input, message) => {
        if (!input) return; // Guard against missing input elements
        let errorElement = input.nextElementSibling;
        if (!errorElement || !errorElement.classList.contains('error-message')) {
            // Create error element if it doesn't exist or is not the correct type
            errorElement = document.createElement('span');
            errorElement.className = 'error-message';
            errorElement.style.color = 'red';
            errorElement.style.fontSize = '0.8em';
            errorElement.style.display = 'block'; // Ensure it's block for visibility
            input.parentNode.insertBefore(errorElement, input.nextSibling);
        }

        errorElement.textContent = message;
        errorElement.style.display = message ? 'block' : 'none'; // Show/hide based on message presence
        if (message) isValid = false;
    };

    // Clear all previous error messages before re-validation
    document.querySelectorAll('.error-message').forEach(el => el.textContent = '');

    // Name validation: minimum 2 characters
    if (!nameInput || nameInput.value.trim().length < 2) {
        setError(nameInput, 'Tên phải có ít nhất 2 ký tự.');
    } else {
        setError(nameInput, '');
    }

    // Phone validation: starts with 0, followed by 9 digits (total 10 digits)
    const phoneRegex = /^0\d{9}$/;
    if (!phoneInput || !phoneRegex.test(phoneInput.value.trim())) {
        setError(phoneInput, 'Số điện thoại không hợp lệ (ví dụ: 0123456789).');
    } else {
        setError(phoneInput, '');
    }

    // Email validation: optional, but if provided, must be a valid format
    const emailValue = emailInput ? emailInput.value.trim() : '';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailValue && !emailRegex.test(emailValue)) {
        setError(emailInput, 'Địa chỉ email không hợp lệ.');
    } else {
        setError(emailInput, '');
    }

    // Address validation: minimum 10 characters
    if (!addressInput || addressInput.value.trim().length < 10) {
        setError(addressInput, 'Địa chỉ phải có ít nhất 10 ký tự.');
    } else {
        setError(addressInput, '');
    }

    return isValid;
}

// --- 6. placeOrder(formData) ---

/**
 * Processes an order: generates a unique order ID, creates an order object,
 * saves the order to localStorage, clears the current cart, and redirects to the thank you page.
 * @param {Object} customerInfo Object containing customer details (name, phone, email, address, notes, paymentMethod).
 */
function placeOrder(customerInfo) {
    const currentCart = getCart();
    if (currentCart.length === 0) {
        showToast('Giỏ hàng trống, không thể đặt hàng.');
        return;
    }

    // Generate a simple unique order ID
    const orderId = 'SH' + Date.now().toString().slice(-8) + Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    const totalAmount = getCartTotal();

    const order = {
        orderId: orderId,
        timestamp: new Date().toISOString(),
        customer: customerInfo,
        items: currentCart.map(item => ({
            bookId: item.book.id,
            title: item.book.title,
            price: item.book.price,
            quantity: item.quantity,
            coverImage: item.book.coverImage // Include image for admin view if needed
        })),
        total: totalAmount,
        paymentMethod: customerInfo.paymentMethod,
        status: 'Mới' // Initial status for a new order
    };

    // Load existing orders from localStorage or initialize an empty array
    let orders = [];
    try {
        orders = JSON.parse(localStorage.getItem('sach-hay-orders') || '[]');
    } catch (e) {
        console.error("Lỗi khi tải danh sách đơn hàng từ localStorage:", e);
    }

    orders.push(order); // Add the new order

    try {
        localStorage.setItem('sach-hay-orders', JSON.stringify(orders)); // Save updated orders
        clearCart(); // Clear the cart after successful order
        sessionStorage.setItem('lastOrderId', orderId); // Store order ID for the thank you page
        window.location.href = '/thankyou.html'; // Redirect to the thank you page
    } catch (e) {
        console.error("Lỗi khi lưu đơn hàng hoặc chuyển hướng:", e);
        showToast('Có lỗi xảy ra khi đặt hàng. Vui lòng thử lại.');
    }
}

// --- 4. PAGE INITIALIZATION (DOMContentLoaded) ---
document.addEventListener('DOMContentLoaded', function() {
    const pageId = document.body.id;
    if (!pageId) {
        console.warn("Không tìm thấy ID trang (body id), bỏ qua khởi tạo trang cụ thể.");
        return;
    }

    // Always update cart count and load cart on page load
    updateCartCount();
    loadCart();

    switch(pageId) {
        case 'home-page':
            console.log('Khởi tạo trang chủ...');
            renderBookGrid(getFeaturedBooks(), 'featured-grid');
            break;

        case 'sach-page':
            console.log('Khởi tạo trang sách...');
            const urlParams = new URLSearchParams(window.location.search);
            let activeCat = urlParams.get('cat') || 'Tất cả';
            const searchInput = document.getElementById('search-input');
            const filterTabsContainer = document.getElementById('filter-tabs');

            // Render category tabs
            const cats = ['Tất cả', ...getAllCategories()];
            const tabsHtml = cats.map(c => `<button class="filter-tab ${c === activeCat ? 'active' : ''}" data-cat="${c}">${c}</button>`).join('');
            if (filterTabsContainer) {
                filterTabsContainer.innerHTML = tabsHtml;
            }

            // Function to render books based on current category and search query
            const renderFilteredBooks = (category, query = '') => {
                let booksToRender = category === 'Tất cả' ? books : getBooksByCategory(category);

                if (query) {
                    // Perform a local search on the already category-filtered books
                    const lowerCaseQuery = query.toLowerCase();
                    booksToRender = booksToRender.filter(book =>
                        book.title.toLowerCase().includes(lowerCaseQuery) ||
                        book.author.toLowerCase().includes(lowerCaseQuery) ||
                        book.description.toLowerCase().includes(lowerCaseQuery)
                    );
                }
                renderBookGrid(booksToRender, 'book-grid');
            };

            // Initial render of books
            renderFilteredBooks(activeCat, searchInput ? searchInput.value : '');

            // Filter tab click handlers
            if (filterTabsContainer) {
                filterTabsContainer.addEventListener('click', (event) => {
                    const target = event.target;
                    if (target.classList.contains('filter-tab')) {
                        // Remove active class from all tabs
                        filterTabsContainer.querySelectorAll('.filter-tab').forEach(tab => tab.classList.remove('active'));
                        // Add active class to clicked tab
                        target.classList.add('active');
                        activeCat = target.dataset.cat;
                        // Update URL without reloading the page
                        urlParams.set('cat', activeCat);
                        window.history.pushState({}, '', `${window.location.pathname}?${urlParams}`);
                        renderFilteredBooks(activeCat, searchInput ? searchInput.value : '');
                    }
                });
            }

            // Search with debounce
            let searchTimeout;
            if (searchInput) {
                searchInput.addEventListener('input', (event) => {
                    clearTimeout(searchTimeout);
                    const query = event.target.value;
                    searchTimeout = setTimeout(() => {
                        renderFilteredBooks(activeCat, query);
                    }, 300); // 300ms debounce delay
                });
            }
            break;

        case 'detail-page':
            console.log('Khởi tạo trang chi tiết sách...');
            const detailUrlParams = new URLSearchParams(window.location.search);
            const slug = detailUrlParams.get('slug');
            const book = getBookBySlug(slug);

            if (!book) {
                const detailContent = document.getElementById('detail-content');
                if (detailContent) {
                    detailContent.innerHTML = '<p>Sách không tồn tại hoặc đã bị xóa.</p>';
                }
                return;
            }

            // Populate all book detail fields
            document.getElementById('detail-image').src = book.coverImage;
            document.getElementById('detail-image').alt = book.title;
            document.getElementById('detail-title').textContent = book.title;
            document.getElementById('detail-author').textContent = book.author;
            document.getElementById('detail-price').textContent = formatPrice(book.price);

            const originalPriceElem = document.getElementById('detail-original-price');
            if (book.originalPrice > book.price) {
                originalPriceElem.textContent = formatPrice(book.originalPrice);
                originalPriceElem.classList.remove('hidden');
            } else {
                originalPriceElem.textContent = '';
                originalPriceElem.classList.add('hidden');
            }

            const discount = Math.round((1 - book.price / book.originalPrice) * 100);
            const discountElem = document.getElementById('detail-discount');
            if (discount > 0) {
                discountElem.textContent = `-${discount}%`;
                discountElem.classList.remove('hidden');
            } else {
                discountElem.textContent = '';
                discountElem.classList.add('hidden');
            }

            document.getElementById('detail-description').textContent = book.description;
            document.getElementById('detail-pages').textContent = book.pages;
            document.getElementById('detail-category').textContent = book.category;
            document.getElementById('detail-category-text').textContent = book.category;

            // Quantity controls
            let qty = 1;
            const qtyDisplay = document.getElementById('detail-quantity');
            const qtyMinusBtn = document.getElementById('qty-minus');
            const qtyPlusBtn = document.getElementById('qty-plus');
            const addToCartBtn = document.getElementById('add-to-cart-btn');
            const buyNowBtn = document.getElementById('buy-now-btn');

            if (qtyDisplay) qtyDisplay.textContent = qty;

            if (qtyMinusBtn) {
                qtyMinusBtn.onclick = () => {
                    qty = Math.max(1, qty - 1);
                    if (qtyDisplay) qtyDisplay.textContent = qty;
                };
            }
            if (qtyPlusBtn) {
                qtyPlusBtn.onclick = () => {
                    qty = Math.min(10, qty + 1); // Example limit to 10 items
                    if (qtyDisplay) qtyDisplay.textContent = qty;
                };
            }
            if (addToCartBtn) {
                addToCartBtn.onclick = () => {
                    addToCart(book, qty);
                    showToast(`Đã thêm "${book.title}" (x${qty}) vào giỏ hàng`);
                };
            }
            if (buyNowBtn) {
                buyNowBtn.onclick = () => {
                    addToCart(book, qty);
                    window.location.href = '/cart.html'; // Redirect to cart page immediately
                };
            }

            // Related books (same category, excluding current book, limited to 4)
            const related = getBooksByCategory(book.category).filter(b => b.id !== book.id).slice(0, 4);
            renderBookGrid(related, 'related-grid');
            break;

        case 'cart-page':
            console.log('Khởi tạo trang giỏ hàng...');
            const cartItemsContainer = document.getElementById('cart-items');
            const cartTotalElement = document.getElementById('cart-total');
            const cartEmptyState = document.getElementById('cart-empty');
            const cartLayout = document.getElementById('cart-layout');
            const clearCartBtn = document.getElementById('clear-cart-btn');

            // Function to render/re-render the entire cart page
            const renderCartPage = () => {
                const currentCart = getCart();
                if (currentCart.length === 0) {
                    if (cartEmptyState) cartEmptyState.classList.remove('hidden');
                    if (cartLayout) cartLayout.classList.add('hidden');
                } else {
                    if (cartEmptyState) cartEmptyState.classList.add('hidden');
                    if (cartLayout) cartLayout.classList.remove('hidden');

                    if (cartItemsContainer) {
                        cartItemsContainer.innerHTML = currentCart.map(item => renderCartItem(item)).join('');

                        // Attach event listeners for quantity controls and remove buttons
                        cartItemsContainer.querySelectorAll('.qty-minus').forEach(button => {
                            button.onclick = (event) => {
                                const bookId = parseInt(event.target.dataset.id);
                                const item = currentCart.find(i => i.bookId === bookId);
                                if (item) {
                                    updateQuantity(bookId, item.quantity - 1);
                                    renderCartPage(); // Re-render cart after update
                                }
                            };
                        });
                        cartItemsContainer.querySelectorAll('.qty-plus').forEach(button => {
                            button.onclick = (event) => {
                                const bookId = parseInt(event.target.dataset.id);
                                const item = currentCart.find(i => i.bookId === bookId);
                                if (item) {
                                    updateQuantity(bookId, item.quantity + 1);
                                    renderCartPage(); // Re-render cart after update
                                }
                            };
                        });
                        cartItemsContainer.querySelectorAll('.remove-from-cart').forEach(button => {
                            button.onclick = (event) => {
                                const bookId = parseInt(event.target.dataset.id);
                                removeFromCart(bookId);
                                renderCartPage(); // Re-render cart after removal
                            };
                        });
                    }
                    if (cartTotalElement) {
                        cartTotalElement.textContent = formatPrice(getCartTotal());
                    }
                }
                updateCartCount(); // Ensure header count is updated
            };

            renderCartPage(); // Initial render of the cart page

            if (clearCartBtn) {
                clearCartBtn.addEventListener('click', () => {
                    if (confirm('Bạn có chắc chắn muốn xóa tất cả sản phẩm khỏi giỏ hàng?')) {
                        clearCart();
                        renderCartPage();
                        showToast('Giỏ hàng đã được làm trống.');
                    }
                });
            }
            break;

        case 'checkout-page':
            console.log('Khởi tạo trang thanh toán...');
            const checkoutForm = document.getElementById('checkout-form');
            const orderSummaryContainer = document.getElementById('order-summary-items');
            const orderTotalElement = document.getElementById('order-total');
            const checkoutEmptyState = document.getElementById('checkout-empty');
            const checkoutLayout = document.getElementById('checkout-layout');

            const currentCartForCheckout = getCart();

            if (currentCartForCheckout.length === 0) {
                if (checkoutEmptyState) checkoutEmptyState.classList.remove('hidden');
                if (checkoutLayout) checkoutLayout.classList.add('hidden');
                if (checkoutForm) checkoutForm.style.display = 'none'; // Hide form if cart is empty
                showToast('Giỏ hàng trống, không thể thanh toán.');
                return;
            } else {
                if (checkoutEmptyState) checkoutEmptyState.classList.add('hidden');
                if (checkoutLayout) checkoutLayout.classList.remove('hidden');
                if (checkoutForm) checkoutForm.style.display = 'block';
            }

            // Render order summary items
            if (orderSummaryContainer) {
                orderSummaryContainer.innerHTML = currentCartForCheckout.map(item => `
                    <div class="order-summary-item">
                        <span>${item.book.title} (x${item.quantity})</span>
                        <span>${formatPrice(item.book.price * item.quantity)}</span>
                    </div>
                `).join('');
            }
            // Update total amount
            if (orderTotalElement) {
                orderTotalElement.textContent = formatPrice(getCartTotal());
            }

            // Form submission handler for checkout
            if (checkoutForm) {
                checkoutForm.addEventListener('submit', async (event) => {
                    event.preventDefault();
                    if (validateOrderForm()) {
                        const formData = new FormData(checkoutForm);
                        const orderData = {
                            name: formData.get('name'),
                            phone: formData.get('phone'),
                            email: formData.get('email'),
                            address: formData.get('address'),
                            notes: formData.get('notes'),
                            paymentMethod: formData.get('payment-method')
                        };
                        placeOrder(orderData);
                    } else {
                        showToast('Vui lòng kiểm tra lại thông tin đặt hàng.');
                    }
                });
            }
            break;

        case 'thankyou-page':
            console.log('Khởi tạo trang cảm ơn...');
            const orderIdDisplay = document.getElementById('display-order-id');
            const oid = sessionStorage.getItem('lastOrderId');
            if (orderIdDisplay && oid) {
                orderIdDisplay.textContent = 'Mã đơn hàng: ' + oid;
                sessionStorage.removeItem('lastOrderId'); // Clear after displaying to prevent re-display on refresh
            } else if (orderIdDisplay) {
                orderIdDisplay.textContent = 'Không tìm thấy mã đơn hàng.';
            }
            break;

        case 'admin-page':
            console.log('Khởi tạo trang quản trị...');
            const adminPassword = 'admin'; // Simple password for demonstration purposes
            let isAuthenticated = sessionStorage.getItem('adminAuth') === 'true';

            if (!isAuthenticated) {
                let passwordAttempt = prompt('Vui lòng nhập mật khẩu quản trị:');
                if (passwordAttempt === adminPassword) {
                    isAuthenticated = true;
                    sessionStorage.setItem('adminAuth', 'true');
                    showToast('Đăng nhập quản trị thành công!');
                } else {
                    alert('Mật khẩu sai. Bạn sẽ được chuyển hướng về trang chủ.');
                    window.location.href = '/'; // Redirect to home on failed authentication
                    return;
                }
            }

            if (isAuthenticated) {
                const ordersTableBody = document.getElementById('orders-table-body');
                let orders = [];
                try {
                    orders = JSON.parse(localStorage.getItem('sach-hay-orders') || '[]');
                } catch (e) {
                    console.error("Lỗi khi tải đơn hàng cho trang quản trị:", e);
                }


                if (ordersTableBody) {
                    if (orders.length === 0) {
                        ordersTableBody.innerHTML = '<tr><td colspan="7">Chưa có đơn hàng nào.</td></tr>';
                    } else {
                        // Sort orders by timestamp, newest first
                        orders.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

                        ordersTableBody.innerHTML = orders.map(order => `
                            <tr>
                                <td>${order.orderId}</td>
                                <td>${new Date(order.timestamp).toLocaleString('vi-VN')}</td>
                                <td>${order.customer.name}</td>
                                <td>${order.customer.phone}</td>
                                <td>${order.items.map(item => `${item.title} (x${item.quantity})`).join('<br>')}</td>
                                <td>${formatPrice(order.total)}</td>
                                <td>${order.status}</td>
                            </tr>
                        `).join('');
                    }
                }
            }
            break;
    }
});