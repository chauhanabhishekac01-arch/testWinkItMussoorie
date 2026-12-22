if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(reg => console.log('Service Worker Registered!', reg))
      .catch(err => console.log('Service Worker registration failed:', err));
  });
}
let deferredPrompt;
const installContainer = document.getElementById('pwa-install-container');
const installBtn = document.getElementById('pwa-install-btn');

window.addEventListener('beforeinstallprompt', (e) => {
  // Prevent Chrome 67 and earlier from automatically showing the prompt
  e.preventDefault();
  // Stash the event so it can be triggered later.
  deferredPrompt = e;
  // Show the install button container
  installContainer.style.display = 'block';

  installBtn.addEventListener('click', () => {
    // Hide our custom install UI
    installContainer.style.display = 'none';
    // Show the browser's install prompt
    deferredPrompt.prompt();
    // Wait for the user to respond to the prompt
    deferredPrompt.userChoice.then((choiceResult) => {
      if (choiceResult.outcome === 'accepted') {
        console.log('User accepted the install prompt');
      } else {
        console.log('User dismissed the install prompt');
      }
      deferredPrompt = null;
    });
  });
});

// Hide the button if the app is successfully installed
window.addEventListener('appinstalled', (event) => {
  console.log('Wink It was installed.');
  installContainer.style.display = 'none';
});
document.addEventListener('DOMContentLoaded', () => {
    // --- INITIALIZATION ---
    if (!history.state) {
        history.replaceState({ page: 'grid' }, document.title, location.href);
    }

    // --- DOM ELEMENTS ---
    const collectionGrid = document.getElementById('collection-grid');
    const productGrid = document.getElementById('product-grid');
    const productSlider = document.getElementById('product-slider');
    const orderSidebar = document.getElementById('orderSidebar');
    const searchInput = document.getElementById('product-search');
    const clearSearch = document.getElementById('clear-search');
    const searchSuggestions = document.getElementById('search-suggestions');
    const cartPopup = document.getElementById('cart-popup');
    const custNameInput = document.getElementById('cust-name');
    const custAddressInput = document.getElementById('cust-address');
    const whatsappBtn = document.getElementById('checkout-whatsapp');
    const pgroupslider = document.getElementById('pgroupslider');
    const dateElement = document.getElementById('current-date');
    const countElement = document.getElementById('online-count');
    const counters = document.querySelectorAll('.counter');
    const splash = document.getElementById('splash-screen');
    const currentTheme = localStorage.getItem('theme');
    const checkbox = document.getElementById('checkbox');
     const slider = document.getElementById('slider');
    const slides = document.querySelectorAll('.slider-wrapper img');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const serviceDots = document.querySelectorAll('.dota');
    const woodstockCheckbox = document.getElementById('woodstock-student');
    const itmCheckbox = document.getElementById('itm-student');
    const srCheckbox = document.getElementById('sr-student');
    const ltCheckbox = document.getElementById('lt-student');
    const locationBtn = document.getElementById('location-btn');
    // --- WINK IT CONFIGUadc ---
    // These coordinates are set to the heart of Mussoorie (approx Kulri/Mall Rd area)
    const SHOP_COORDS = { lat: 30.4528, lon: 78.086151 }; // F33P+4FJ Mussoorie
    let currentDistance = 0; 
    let locationTagged = false; // Global variable to hold the calculated distance
    const body = document.body;

    // --- AUTO-PLAY CONFIGUadc ---
let autoPlayInterval;
let movingForward = true;
const scrollDelay = 5000; // 5 seconds

function startAutoPlay() {
    // Clear any existing interval to avoid speed-stacking
    stopAutoPlay(); 
    
    autoPlayInterval = setInterval(() => {
        if (movingForward) {
            // If at the last slide, switch to reverse
            if (currentIndex === slides.length - 1) {
                movingForward = false;
                moveSlide(-1);
            } else {
                moveSlide(1);
            }
        } else {
            // If at the first slide, switch to forward
            if (currentIndex === 0) {
                movingForward = true;
                moveSlide(1);
            } else {
                moveSlide(-1);
            }
        }
    }, scrollDelay);
}

function triggerHaptic() {
    // 1. Standard Android/Chrome vibration
    if (navigator.vibrate) {
        navigator.vibrate(40);
    } 
    // 2. iOS Workaround (requires iOS 18+)
    else {
        const hapticSwitch = document.createElement('input');
        hapticSwitch.type = 'checkbox';
        hapticSwitch.setAttribute('switch', ''); // The special iOS attribute
        hapticSwitch.style.display = 'none';
        document.body.appendChild(hapticSwitch);
        
        // Toggling this triggers the system haptic engine
        hapticSwitch.click(); 
        
        // Clean up
        setTimeout(() => hapticSwitch.remove(), 100);
    }
}

function stopAutoPlay() {
    clearInterval(autoPlayInterval);
}

// --- ATTACH STOP TRIGGERS ---
// If the user clicks a button, stop auto-scroll
[prevBtn, nextBtn].forEach(btn => {
    btn.addEventListener('click', () => {
        stopAutoPlay();
        // moveSlide is already called via your existing listeners
    });
});

woodstockCheckbox.addEventListener('change', () => {
    const display = document.getElementById('location-display');
    
    if (woodstockCheckbox.checked) {
        // Uncheck the other checkbox
        itmCheckbox.checked = false;
        srCheckbox.checked = false;
        ltCheckbox.checked = false;

        // Disable and style the button
        locationBtn.disabled = true;
        locationBtn.classList.add('disabled-grey'); 
        
        locationTagged = true;
        firstLocationWord = "woodstock";
        custAddressInput.value = "Woodstock School, Mussoorie, 248179";
        display.innerText = "✅ Woodstock Student Applied";
    } else {
        // Re-enable the button
        locationBtn.disabled = false;
        locationBtn.classList.remove('disabled-grey');
        
        locationTagged = false;
        custAddressInput.value = "";
        display.innerText = "";
    }
    updateSidebar();
});

itmCheckbox.addEventListener('change', () => {
    const display = document.getElementById('location-display');
    
    if (itmCheckbox.checked) {
        // Uncheck the other checkbox
        woodstockCheckbox.checked = false;
        srCheckbox.checked = false;
        ltCheckbox.checked = false;

        // Disable and style the button
        locationBtn.disabled = true;
        locationBtn.classList.add('disabled-grey'); 
        
        locationTagged = true;
        firstLocationWord = "itm";
        custAddressInput.value = "ITM Cantt, Char Dukan, Mussoorie, 248179";
        display.innerText = "✅ ITM Cantt Applied";
    } else {
        // Re-enable the button
        locationBtn.disabled = false;
        locationBtn.classList.remove('disabled-grey');
        
        locationTagged = false;
        custAddressInput.value = "";
        display.innerText = "";
    }
    updateSidebar();
});

srCheckbox.addEventListener('change', () => {
    const display = document.getElementById('location-display');
    
    if (srCheckbox.checked) {
        // Uncheck the other checkbox
        woodstockCheckbox.checked = false;
        itmCheckbox.checked = false;
        ltCheckbox.checked = false;


        // Disable and style the button
        locationBtn.disabled = true;
        locationBtn.classList.add('disabled-grey'); 
        
        locationTagged = true;
        firstLocationWord = "sr";
        custAddressInput.value = "Sterling Holidays, Mussoorie, 248179";
        display.innerText = "✅ Sterling Resort Applied";
    } else {
        // Re-enable the button
        locationBtn.disabled = false;
        locationBtn.classList.remove('disabled-grey');
        
        locationTagged = false;
        custAddressInput.value = "";
        display.innerText = "";
    }
    updateSidebar();
});

ltCheckbox.addEventListener('change', () => {
    const display = document.getElementById('location-display');
    
    if (srCheckbox.checked) {
        // Uncheck the other checkbox
        woodstockCheckbox.checked = false;
        itmCheckbox.checked = false;
        srCheckbox.checked = false;


        // Disable and style the button
        locationBtn.disabled = true;
        locationBtn.classList.add('disabled-grey'); 
        
        locationTagged = true;
        firstLocationWord = "sr";
        custAddressInput.value = "Lemon Tree Resort, Mussoorie, 248179";
        display.innerText = "✅ Lemon Tree Applied";
    } else {
        // Re-enable the button
        locationBtn.disabled = false;
        locationBtn.classList.remove('disabled-grey');
        
        locationTagged = false;
        custAddressInput.value = "";
        display.innerText = "";
    }
    updateSidebar();
});
// If the user swipes/drags, stop auto-scroll
slider.addEventListener('touchstart', stopAutoPlay);
slider.addEventListener('mousedown', stopAutoPlay);

// --- START THE CYCLE ---
startAutoPlay();

    // --- DATA ---
    const faqData = [
        { q: "1. I can't find my desired product?", a: "If your desired product was not in out catalogue, please feel free to 'REQUEST' it." },
        { q: "2. Can I specify the shop from which I want my products to be bought from?", a: "Yes! We shall buy the products or pick the purchased products from the shop and get them deliverd to your door step." },
        { q: "3. Do you sell these products?", a: "No, we don't sell any products as of now, we are just your delivery partner." },
        { q: "4. Can you run an errand for me?", a: "Maybe, errands like post, pick-drop, assistance can be provided for a little fee (We can run major errand till Dehradun, but price may vary.)." },
        { q: "5. Why should I book an homestay through you?", a: "We have a tie-up with hotel and homestays and the customers who book through us get a 5% discount. " },
        { q: "6. Will you charge for the carry bag?", a: "If the order is being delivered in our companies carry bag, rs 10 will be charges. If it's the normal carry bag no money for the same shall be charged." },
        { q: "7. Are Taxi and Scooty services available?", a: "Yes, the real value in booking through us is that we only connect you with the most reliable and high-quality services. We hand-pick partners who truly offer great value for your money and provide a warm sense of belonging that you won't find just anywhere." },
        { q: "8. What else services do you provide?", a: "At Wink It, we always encourage our cutomers to ask before they assume, the 'Request' button is a custom button for you to explore." },
        { q: "9. Who are you Collaborate Store?", a: "We have a wide variety of Collaboraters on of the most famouse are Omi's Sweets in Landour and Chacha ka Dhabba in Kulri." },
        { q: "10. Will the food be just as the images show?", a: "While the images provide you a general view of the product, we don't promise to deliver the exact thing shown in the images." },
        { q: "11. Know more about ordering veggies and fruits.", a: "The following clauses apply to <i>Fruits and Veggies</i> category.<br><b>1. Mandatory Inspection:</b> Please check the quality of fruits and veggies carefully when they arrive.<br><b>2. Confirmed Satisfaction:</b> Our delivery partner will wait for your confirmation before finalizing the drop-off.<br><b>3. No Post-Delivery Returns:</b> Acceptance of the order constitutes a final sale; no refunds or returns are available once the delivery is finalized.<br><i>Note: Prices of veggies and fruits might vary from the ones shown on the website.." },
        { q: "12. Where is The Fine Dine Deluxe restraunt?", a: "The Fine Dine is not a restraunt, the Fine Dine Deluxe is an experience where we deliver the meals from the restraunt which has good review for the added item.." }
    ];
    const collections = [
        /*{ id: "diwali", name: "Diwali Special",                         previews: ["diwalis.jpg"] },*/
        { id: "wise", name: "Winter Season",                         previews: ["wise.jpg"] },
        { id: "mah", name: "Make At Home",                         previews: ["mah.jpg"] },
      
        
        
        { id: "la", name: "Latest Arrivals",                        previews: ["la.jpg"] },
        
        { id: "bakery", name: "Cake Shop",                          previews: ["bakery.jpg"] },
        { id: "fined", name: "Fine Dine Deluxe",                     previews: ["fd.jpg"] },
        { id: "nufosu", name: "Nutritional Food Supplement",                     previews: ["nofu.jpeg"] },
        { id: "tos", name: "Swad South Indian",                     previews: ["tos.jpg"] },
        { id: "pahadoka", name: "Pahado Ka",                     previews: ["pklogo.jpg"] },
        /*{ id: "tou", name: "Taste of Uttarakhand",                     previews: ["gad.jpg"] },*/
        { id: "partneromi", name: "Omi's Sweets",                   previews: ["omi.jpg"] },
        { id: "partneromif", name: "Omi's Food",                    previews: ["omifo.jpg"] },
        { id: "aavi", name: "👑 Gift Store",                  previews: ["aavi.jpg"] },
        /*{ id: "garrison", name: "The Garrison",                     previews: ["glogo.jpg"] },*/
        { id: "beverages", name: "Drinks and Juices",               previews: ["dj.jpg"] },
        { id: "snacks", name: "Chips and Namkeens",                 previews: ["cn.jpg"] },
        { id: "biscuits", name: "Bakery and Biscuits",              previews: ["bb.jpg"] },
        { id: "chocolates", name: "Sweet and Chocolates",           previews: ["sc.jpg"] },
        { id: "instant", name: "Instant Food and Noodles",          previews: ["in.jpg"] },
        { id: "candies", name: "Candies",                           previews: ["c.jpg"] },
        { id: "fresh", name: "Fresh",                           previews: ["fresh.jpg"] },
        { id: "adc", name: "Aa, Dal, and Rice",                   previews: ["adr.jpg"] },
        { id: "dbm", name: "Dairy, Bread, and Milk",                previews: ["dbm.jpg"] },
        { id: "mo", name: "Masalas and Oils",                       previews: ["mo.jpg"] },
        { id: "dfruits", name: "Dry Fruits",                       previews: ["dfruits.jpg"] },
        
        { id: "sak", name: "Spreads and Ketchup",                       previews: ["sak.jpg"] },
        { id: "bc", name: "Baby Care",                              previews: ["bc.jpg"] },
        { id: "fw", name: "Female Wellness",                        previews: ["fw.jpg"] },
        { id: "hair", name: "Hair",                                 previews: ["h.jpg"] },
        { id: "bnb", name: "Bath and Body",                         previews: ["bnb.jpg"] },
        { id: "face", name: "Face",                                 previews: ["f.jpg"] },
        { id: "g", name: "General",                                 previews: ["g.jpg"] },
        { id: "cleaningessentials", name: "Cleaners and Freshners", previews: ["cf.jpg"] },
        { id: "shbs", name: "Second Hand Books",                    previews: ["shbs.jpg"] },
        { id: "other", name: "Others",                              previews: ["cell.jpg"] },
        
        
        
        
        
    ];

    let products = [];
    const PRODUCTS_API_URL = 'https://script.google.com/macros/s/AKfycbyCsuTiTL8DQqdpl22jaViI3sZbGtWhZOX9RulmQXvPMafRT38GVLIkMKWVpJyFDSPe/exec';
    let recentAdditions = [];

    const CART_STORAGE_KEY = 'winkit_cart_v1';

    async function loadProductsFromSheet() {
  try {
    const res = await fetch(PRODUCTS_API_URL, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();

    if (!Array.isArray(data)) {
      throw new Error(data.error || 'Expected product array from API');
    }

    products = data.filter(p => p && p.id && p.variants && Object.keys(p.variants).length > 0);
    products.sort((a, b) => String(a.name).localeCompare(String(b.name)));

    loadCartFromMemory();
    updateSidebar();

    if (activeCategory) renderProducts(activeCategory);

    const hash = window.location.hash.replace('#', '');
    if (hash) {
      const selectedProduct = products.find(p => String(p.id) === hash);
      if (selectedProduct) {
        openAndHighlight(selectedProduct.id, selectedProduct.cat);
      }
    }
  } catch (err) {
    console.error('Failed to load products from Google Sheet:', err);
    if (activeCategory && productGrid) {
      productGrid.innerHTML = `<p class="empty-msg">Could not load products right now.</p>`;
    }
  }
}  

function saveCartToMemory() {
    const savedItems = {};

    products.forEach(p => {
        Object.keys(p.variants).forEach(vName => {
            const count = p.variants[vName].count;
            if (count > 0) {
                savedItems[`${p.id}::${vName}`] = count;
            }
        });
    });

    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify({
        items: savedItems,
        recent: recentAdditions.slice(0, 5)
    }));
}

function clearCart() {
    products.forEach(p => {
        if (!p.variants) return;
        Object.keys(p.variants).forEach(vName => {
            p.variants[vName].count = 0;
        });
    });

    recentAdditions = [];
    localStorage.removeItem(CART_STORAGE_KEY);

    updateSidebar();
    if (activeCategory) {
        renderProducts(activeCategory);
    }
    if (orderSidebar) {
        orderSidebar.classList.remove('active');
    }
}
  
function loadCartFromMemory() {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return;

    try {
        const data = JSON.parse(raw);

        if (data.items) {
            Object.entries(data.items).forEach(([key, count]) => {
                const [prodId, vName] = key.split('::');
                const p = products.find(prod => prod.id == prodId);
                if (p && p.variants[vName] && count > 0) {
                    p.variants[vName].count = count;
                }
            });
        }

        if (Array.isArray(data.recent)) {
            recentAdditions = data.recent.slice(0, 5);
        }
    } catch (e) {
        console.warn('Could not load saved cart:', e);
    }
}

    let activeCategory = "";
    let userCoords = null;
    const duadc = 1000;
    let currentIndex = 0;
    let startX = 0;
    let isDragging = false;

    // --- SPLASH SCREEN LOGIC ---
    if (window.innerWidth < 768) {
        if (splash) {
            body.classList.add('no-scroll');
            setTimeout(() => {
                splash.classList.add('fade-out');
                body.classList.remove('no-scroll');
                
                // --- TRIGGER THEME POPUP HERE ---
                const currentModeText = document.body.classList.contains('dark-mode') ? "☀️ Light Mode" : "🌙 Dark Mode";
                showThemePopup(currentModeText);
                
                setTimeout(() => { splash.remove(); }, 1000);
            }, 3300);
        }
    } else {
        if (splash) {
            splash.remove();
            // Show popup immediately on desktop since there is no splash
            const currentModeText = document.body.classList.contains('dark-mode') ? "☀️ Light Mode" : "🌙 Dark Mode";
            showThemePopup(currentModeText);
        }
    }
    // --- FAQ LOGIC ---
    const faqWrapper = document.getElementById('faq-wrapper');

    if (faqWrapper && typeof faqData !== 'undefined') {
        faqData.forEach((item) => {
            const faqItem = document.createElement('div');
            faqItem.className = 'faq-item';
            faqItem.innerHTML = `
                <button class="faq-question">
                    <span>${item.q}</span>
                    <div class="icon"></div>
                </button>
                <div class="faq-answer">
                    <p>${item.a}</p>
                </div>
            `;

            // Click Logic
            faqItem.querySelector('.faq-question').addEventListener('click', () => {
                const isOpen = faqItem.classList.contains('active');
                document.querySelectorAll('.faq-item').forEach(el => el.classList.remove('active'));
                if (!isOpen) faqItem.classList.add('active');
            });

            // THIS IS THE FIX: Put the append inside the loop!
            faqWrapper.appendChild(faqItem); 
        });
    }

    // --- NAVIGATION & HISTORY ---
    window.addEventListener('popstate', function (event) {
        const isSliderOpen = productSlider.classList.contains('active');
        const isCartOpen = orderSidebar.classList.contains('active');

        if (isSliderOpen || isCartOpen) {
            productSlider.classList.remove('active');
            orderSidebar.classList.remove('active');
        } else {
            if (sessionStorage.getItem('backPressedOnce')) {
                sessionStorage.removeItem('backPressedOnce');
                history.back();
            } else {
                sessionStorage.setItem('backPressedOnce', 'true');
                alert("Press the back button again to exit.");
                setTimeout(() => sessionStorage.removeItem('backPressedOnce'), 2000);
                history.pushState({ page: 'grid' }, document.title, location.href);
            }
        }
    });
    if (currentTheme === 'dark' && checkbox) {
    body.classList.add('dark-mode');
    checkbox.checked = true; // ✅ FIXED
}
function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; 
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    
    const crowFlies = R * c;
    
    // Add a 30% buffer to simulate road winding/turns
    const estimatedRoadDistance = crowFlies * 1.5; 
    
    return estimatedRoadDistance; 
}
 function moveSlide(direction) {
        const targetIndex = currentIndex + direction;
        if (targetIndex >= 0 && targetIndex < slides.length) {
            currentIndex = targetIndex;
            updateUI();
        }
    }

    function updateUI() {
        if (!slider || slides.length === 0) return;

        // Move the slider
        const width = slider.getBoundingClientRect().width;
        slider.style.transform = `translateX(${-currentIndex * width}px)`;

        // 2. Loop through all 7 dots and turn the current one Red
        serviceDots.forEach((dot, index) => {
            if (index === currentIndex) {
                dot.classList.add("active");
            } else {
                dot.classList.remove("active");
            }
        });

        // Handle button states
        if (prevBtn) prevBtn.disabled = (currentIndex === 0);
        if (nextBtn) nextBtn.disabled = (currentIndex === slides.length - 1);
    }
    serviceDots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentIndex = index;
            updateUI();
        });
    });

let newWorker;

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js').then(reg => {
    reg.addEventListener('updatefound', () => {
      newWorker = reg.installing;
      newWorker.addEventListener('statechange', () => {
        // Check if the new service worker has finished downloading
        if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
          showUpdateBanner();
        }
      });
    });
  });
}



// Ensure it runs only after images/styles are fully ready
window.addEventListener('load', updateUI);
window.addEventListener('resize', updateUI);

    const getX = (e) => e.touches ? e.touches[0].clientX : e.clientX;
    const startDrag = (e) => { startX = getX(e); isDragging = true; };
    const endDrag = (e) => {
        if (!isDragging) return;
        const endX = e.changedTouches ? e.changedTouches[0].clientX : e.clientX;
        const distance = startX - endX;
        if (distance > 50) moveSlide(1);
        if (distance < -50) moveSlide(-1);
        isDragging = false;
    };

    // --- This is my collection card ---
    

    function renderCollections() {
    // Map the index to the heading you want displayed ABOVE that card
    const sectionHeadings = {
        0: "Latest Additions",
        3: "Collaborate Stores",
        11:  "Drinks & Snacks", /*3 */
        17:  "Grocery & Kitchen",/*9 */
        23: "Beauty and Personal Care",/*10 */
        29: "House Hold Essentials"/*18 */
    };

    collectionGrid.innerHTML = collections.map((c, i) => {
    let cardHtml = '';

    // Check if the current index has a defined heading in our map
    if (sectionHeadings[i]) {
        cardHtml += `<h2 class="grid-section-heading">${sectionHeadings[i]}</h2>`;
    }

    // Use only the first image from the previews array
    const displayImage = c.previews.length > 0 ? c.previews[0] : 'placeholder.jpg';

    // Added id="${c.id}" below to allow for direct HTTPS linking
    cardHtml += `
        <div class="collection-card" id="${c.id}" data-id="${c.id}" data-name="${c.name}">
            <div class="image-preview-box">
                <div class="image-preview-card">
                    <img src="${displayImage}" alt="${c.name}" loading="lazy">
                </div>
            </div>
            <h3>${c.name}</h3>
        </div>
    `;

    return cardHtml;
}).join('');
}
window.addEventListener('load', () => {
    // 200ms delay to ensure the DOM and slider are ready
    setTimeout(() => {
        const hash = window.location.hash.replace('#', ''); 
        
        if (hash) {
            // 1. Try to find the item in the products array first
            // Using == to match string hash with numeric ID
            const selectedProduct = products.find(p => p.id == hash);

            if (selectedProduct) {
                // If found, use your highlight function
                // 'cat' in your product object matches the 'id' in collections
                openAndHighlight(selectedProduct.id, selectedProduct.cat);
                return; // Exit once handled
            }

            // 2. Fallback: Check if the hash is just a Collection ID
            const selectedCollection = collections.find(c => c.id === hash);
            
            if (selectedCollection) {
                openCollection(selectedCollection.id, selectedCollection.name); 
                
                const view = document.getElementById('collection-view');
                if (view) {
                    view.scrollIntoView({ behavior: 'smooth' });
                }
            }
        }
    }, 4000); 
});
    function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // returns distance in km
    }   
    

    function startCounters() {
    let startTime = null;
    const duadc = 1500; // Ensure duadc is defined

    function update(currentTime) {
        if (!startTime) startTime = currentTime;
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duadc, 1);

        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const current = Math.floor(progress * target);
            counter.innerText = `${current}+`;
        });

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            counters.forEach(counter => {
                counter.innerText = `${counter.getAttribute('data-target')}+`;
            });
        }
    }
    requestAnimationFrame(update);
}

// --- ADD THE INTERSECTION OBSERVER HERE ---
const observerOptions = {
    threshold: 0.1 // Trigger when 50% of the counter section is visible
};

const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            startCounters(); // Start the animation
            observer.unobserve(entry.target); // Stop observing after it runs once
        }
    });
}, observerOptions);

// Select the container of your counters to observe
const statsSection = document.querySelector('.stats-container'); 
if (statsSection) {
    counterObserver.observe(statsSection);
}

    function openCollection(catId, catName) {
    activeCategory = catId;
    const sliderTitle = document.getElementById('slider-title');
    
if (sliderTitle) {
        if (catName === "Fresh") {
            // Appends FAQ notice for Fresh category
            sliderTitle.innerText = catName + " (Please read F&Q no: 11 before ordering items from this list)";
        } else if (catName === "Pahado Ka") {
            // Appends making time notice for Cake Shop
            sliderTitle.innerText = catName + " (Organic Products made in Nainital)";
        } else if (catName === "Cake Shop") {
            // Appends making time notice for Cake Shop
            sliderTitle.innerText = catName + " (2 Pound cake has a making time of 5 hrs)";
        } else if (catName === "Omi's Sweets" || catName === "Omi's Food" || catName === "The Garrison") {
            // Appends GST notice for food categories
            sliderTitle.innerText = catName + " (Store GST 5% will be added)";
        } else if (catName === "Aavi Everyday Store" || catName === "Nutritional Food Supplement") {
            // Appends info prompt for Aavi Everyday Store
            sliderTitle.innerText = catName + " (tap image for more info)";
        } else if (catName === "Discounted Items") {
            // Appends info prompt for Discounted Items
            sliderTitle.innerText = catName + " (Note: Only canceled order products are sold in Discount)";
        }
         else {
            // Default behavior for all other categories
            sliderTitle.innerText = catName;
        }
    }

    // Reset scroll position
    productSlider.scrollTop = 0; 

    renderProducts(catId);
    orderSidebar.classList.remove('active');
    productSlider.classList.add('active');
    updateSidebar();
    history.pushState({ page: 'slider' }, document.title, location.href);
}

    function renderProducts(catId) {
    const filtered = products.filter(p => p.cat === catId);
    if (filtered.length === 0) {
        productGrid.innerHTML = `<p class="empty-msg">Empty for now.</p>`;
        pgroupslider.innerHTML = "";
        return;
    }

    const subcatData = [];
    filtered.forEach(p => {
        if (!subcatData.find(s => s.name === p.subcat)) {
            subcatData.push({ name: p.subcat, image: p.image });
        }
    });

    subcatData.sort((a, b) => a.name.localeCompare(b.name));

    pgroupslider.innerHTML = subcatData.map(sub => `
        <div class="subcat-nav-item" data-target="sub-${sub.name.replace(/\s+/g, '')}">
            <img src="${sub.image}" alt="${sub.name}" loading="lazy">
            <span>${sub.name}</span>
        </div>
    `).join('');

    const sortedProducts = [...filtered].sort((a, b) => a.subcat.localeCompare(b.subcat));
    const usedSubcats = new Set();

    productGrid.innerHTML = sortedProducts.map(p => {
        const variantKeys = Object.keys(p.variants || {});
        if (variantKeys.length === 0) return '';
        if (!p.variants[p.selectedVariant]) {
            p.selectedVariant = variantKeys[0];
        }
        const currentVar = p.variants[p.selectedVariant];
        const cleanSubName = p.subcat.replace(/\s+/g, '');
        let anchorIdAttr = "";
        if (!usedSubcats.has(cleanSubName)) {
            anchorIdAttr = `id="sub-${cleanSubName}"`;
            usedSubcats.add(cleanSubName);
        }

        return `
            <div class="card" ${anchorIdAttr} data-subcat="${cleanSubName}" data-prod-id="${p.id}">
                <div class="img-container">
                    <img src="${p.image}" class="iimg" alt="${p.name}" loading="lazy">
                </div>
                <h4>${p.name}</h4>
                <div class="variant-selector">
                    ${Object.keys(p.variants).map(v => `
                        <button class="variant-btn ${p.selectedVariant === v ? 'active' : ''}" 
                            data-product-id="${p.id}" data-variant="${v}">
                            <span>${v}</span>
                            <span class="unit-text">${p.variants[v].unit}</span>
                        </button>
                    `).join('')}
                </div>
                <p class="price-tag">Rs ${currentVar.price}</p>
                <div class="controls">
                    <button class="add-btn ${currentVar.count > 0 ? 'hidden' : ''}" data-product-id="${p.id}">Add</button>
                    <div class="qty-controls ${currentVar.count > 0 ? '' : 'hidden'}">
                        <button class="qty-btn" data-product-id="${p.id}" data-change="-1">-</button>
                        <span>${currentVar.count}</span>
                        <button class="qty-btn" data-product-id="${p.id}" data-change="1">+</button>
                    </div>
                </div>
            </div>`;
    }).join('');
}

    // --- SCROLL & SYNC ---
    pgroupslider.addEventListener('click', (e) => {
        const item = e.target.closest('.subcat-nav-item');
        if (item) {
            item.classList.add('subcat-active-highlight');
            setTimeout(() => item.classList.remove('subcat-active-highlight'), 1000);

            const targetId = item.getAttribute('data-target');
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const headerOffset = 85; 
                const elementPosition = targetElement.offsetTop;
                productSlider.scrollTo({
                    top: elementPosition - headerOffset,
                    behavior: "smooth"
                });
            }
        }
    });
    slider.addEventListener('touchstart', startDrag);
    slider.addEventListener('touchend', endDrag);
    slider.addEventListener('mousedown', startDrag);
    slider.addEventListener('mouseup', endDrag);
    
 

    productSlider.addEventListener('scroll', () => {
        const productScrollTotal = productSlider.scrollHeight - productSlider.clientHeight;
        if (productScrollTotal > 0) {
            const scrollPct = productSlider.scrollTop / productScrollTotal;
            const sliderScrollTotal = pgroupslider.scrollHeight - pgroupslider.clientHeight;
            pgroupslider.scrollTop = scrollPct * sliderScrollTotal;
        }

        const sections = productGrid.querySelectorAll('.card[id^="sub-"]');
        let currentSectionId = "";
        sections.forEach(sec => {
            const rect = sec.getBoundingClientRect();
            if (rect.top <= productSlider.getBoundingClientRect().top + 100) {
                currentSectionId = sec.id;
            }
        });

        document.querySelectorAll('.subcat-nav-item').forEach(nav => {
            nav.classList.toggle('active', nav.getAttribute('data-target') === currentSectionId);
        });
    });

    // --- UTILITIES ---
    
    function updateDate() {
        const now = new Date();
        const day = String(now.getDate()).padStart(2, '0');
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const year = now.getFullYear();
        if (dateElement) dateElement.textContent = `📅 ${day}/${month}/${year}`;
    }

    function updateCount() {
        const randomPeople = Math.floor(Math.random() * 15) + 8;
        if (countElement) countElement.textContent = randomPeople;
    }

    function updateSidebar() {
    let itemsTotal = 0, totalItems = 0, totalTax = 0;
    const paperBagCharge = 10; // Defined Bag Charge
    let html = "";

    products.forEach(p => {
        Object.keys(p.variants).forEach(vName => {
            const v = p.variants[vName];
            if (v.count > 0) {
                const lineTotal = v.count * v.price;
                itemsTotal += lineTotal;
                totalItems += v.count;

                let itemTax = 0;
                if (p.cat === "partneromi" || p.cat === "partneromif" || p.cat === "garrison") {
                    itemTax = lineTotal * 0.05;
                    totalTax += itemTax;
                }

                html += `
                    <div class="order-item-detail">
                        <img src="${p.image}" alt="item">
                        <div>
                            <strong>${p.name} (${v.unit})</strong><br>
                            Rs ${v.price} ${itemTax > 0 ? `<span style="font-size:0.8rem; color:var(--accent);">(+₹${itemTax.toFixed(2)} GST)</span>` : ''}
                            <div class="sidebar-controls">
                                <button class="side-qty-btn" data-id="${p.id}" data-var="${vName}" data-chg="-1">-</button>
                                <span>${v.count}</span>
                                <button class="side-qty-btn" data-id="${p.id}" data-var="${vName}" data-chg="1">+</button>
                            </div>
                        </div>
                    </div>`;
            }
        });
    });

    // --- 1. BASE DELIVERY LOGIC ---
    let baseDelivery = 0; // Keeping your existing logic structure

    // --- 2. KM BASED CHARGES ---
    let kmCharges = 0;
    if (itemsTotal > 0 && locationTagged) {
        if (woodstockCheckbox.checked) {
            kmCharges = 80;
        }
        else if (itmCheckbox.checked) {
            kmCharges = 50;
        }
        else if (srCheckbox.checked) {
            kmCharges = 150;
        }
        else if (ltCheckbox.checked) {
            kmCharges = 80;
        }
        else if (firstLocationWord === "nelson point,") {
            kmCharges = 80;
        }  
        else if (firstLocationWord === "kharkuli" || firstLocationWord === "bhatta" || firstLocationWord === "Semwala,") {
            kmCharges = 80;
        } else {
            if (currentDistance <= 1) kmCharges = 30;
            else if (currentDistance <= 2) kmCharges = 50; 
            else if (currentDistance <= 3) kmCharges = 80;
            else if (currentDistance <= 4) kmCharges = 150;
            else if (currentDistance <= 5) kmCharges = 200;
            else kmCharges = 500; 
        }
    }

    // --- 3. NIGHT CHARGES LOGIC ---
    let nightCharges = 0;
    const now = new Date();
    const hour = now.getHours(); 
    if (itemsTotal > 0) {
        if (hour >= 20) { 
            nightCharges = Math.min((hour - 18) * 20, 50);
        } else if (hour < 7) { 
            nightCharges = 50;
        }
    }

    // --- 4. CALCULATE TOTALS ---
    const totalDelivery = baseDelivery + kmCharges + nightCharges;

// Apply bag charge only if the total count of items is greater than 5
    const activeBagCharge = totalItems > 5 ? paperBagCharge : 0;

    // Updated Grand Total including the bag charge
    const finalGrandTotal = itemsTotal + totalTax + activeBagCharge + (locationTagged ? totalDelivery : 0);

    // --- UPDATE UI ---
    document.getElementById('sidebar-content').innerHTML = html || "<p>Cart is empty</p>";
    document.getElementById('subtotal-val').innerText = itemsTotal.toFixed(2);

    // Update Bag Charge UI
    const bagValDisplay = document.getElementById('bag-val');
    const bagRow = document.getElementById('bag-row'); // The parent paragraph tag

    if (bagValDisplay) {
        bagValDisplay.innerText = activeBagCharge;
    }

    // Optional: Hide the entire Paper Bag row if charges are 0
    if (bagRow) {
        bagRow.style.display = activeBagCharge > 0 ? "block" : "none";
    }

    const taxValDisplay = document.getElementById('tax-val');
    const taxRow = document.getElementById('tax-row');
    if (taxValDisplay) taxValDisplay.innerText = totalTax.toFixed(2);
    if (taxRow) taxRow.style.display = totalTax > 0 ? "block" : "none";

    const deliveryDisplay = document.getElementById('delivery-val');
    deliveryDisplay.innerText = locationTagged ? totalDelivery : "Tag Location";
    deliveryDisplay.style.color = locationTagged ? "" : "#ff9800"; 

    document.getElementById('total-price').innerText = Math.round(finalGrandTotal);

    // Store breakdown (added bag to breakdown for WhatsApp logic later)
    window.deliveryBreakdown = { 
        base: baseDelivery, 
        km: kmCharges, 
        night: nightCharges,
        bag: activeBagCharge 
    };

    // Update Cart Counter & Popup
    const cartCount = document.getElementById('cart-count');
    if (cartCount) cartCount.innerText = totalItems;
    document.body.style.paddingBottom = totalItems > 0 ? "7rem" : "0";

    if(totalItems > 0 && !orderSidebar.classList.contains('active')) {
        cartPopup.classList.remove('hidden');
        document.getElementById('popup-count').innerText = totalItems;
        document.getElementById('popup-images-container').innerHTML = [...new Set(recentAdditions)].slice(0, 5).map(img => `<img src="${img}" alt="recent">`).join('');
    } else { 
        cartPopup.classList.add('hidden'); 
    }

    saveCartToMemory();
}

    function openAndHighlight(productId, catId) {
        const col = collections.find(c => c.id === catId);
        openCollection(catId, col.name);
        setTimeout(() => {
            const el = document.querySelector(`[data-prod-id="${productId}"]`);
            if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                el.classList.add('highlight-search');
                setTimeout(() => el.classList.remove('highlight-search'), 1000);
            }
        }, 400);
    }

    // --- HANDLERS ---
    collectionGrid.addEventListener('click', (e) => {
    const card = e.target.closest('.collection-card');
    if (card) {
        // Trigger vibration for haptic feedback
        if (navigator.vibrate) {
            navigator.vibrate(30); // Short, sharp tap for navigation
        }
        
        openCollection(card.dataset.id, card.dataset.name);
    }
});

    let currentSlideIndex = 0;
let activeGallery = [];

// Helper function to update the lightbox content
function updateSlider() {
    const container = document.getElementById('slider-images');
    if (activeGallery.length > 0) {
        container.innerHTML = `<img src="${activeGallery[currentSlideIndex]}" class="slider-img">`;
    }
}

// --- Helper: Render Dynamic Buttons inside Lightbox ---
function renderLightboxControls(p) {
    const container = document.getElementById('lightbox-controls-container');
    if (!container) return;

    const currentVar = p.variants[p.selectedVariant];
    
    // Using your specific requested HTML structure
    container.innerHTML = `
        <div class="controls">
            <button class="add-btn ${currentVar.count > 0 ? 'hidden' : ''}" 
                    data-product-id="${p.id}">Add</button>
            <div class="qty-controls ${currentVar.count > 0 ? '' : 'hidden'}">
                <button class="qty-btn" data-product-id="${p.id}" data-change="-1">-</button>
                <span>${currentVar.count}</span>
                <button class="qty-btn" data-product-id="${p.id}" data-change="1">+</button>
            </div>
        </div>
    `;
}

productGrid.addEventListener('click', (e) => {
    const target = e.target;

    // 1. LIGHTBOX TRIGGER (For "aavi" collection products)
    const card = target.closest('.card');
    if (card && (target.classList.contains('iimg') || target.tagName === 'H4')) {
        const p = products.find(prod => prod.id == card.dataset.prodId);
        
        if (p && (p.cat === 'aavi' || p.cat === 'nufosu')) {
            activeGallery = p.gallery || [p.image]; 
            currentSlideIndex = 0;
            
            // Populate Name
            const lightboxTitle = document.getElementById('lightbox-title');
            if (lightboxTitle) lightboxTitle.innerText = p.name;

            // Populate Description
            const lightboxDesc = document.getElementById('lightbox-description');
            if (lightboxDesc) lightboxDesc.innerText = p.description || "Premium Product.";
            
            // --- NEW: Render the Dynamic Controls ---
            renderLightboxControls(p);
            
            updateSlider();
            document.getElementById('lightbox').classList.remove('hidden');
            return; 
        }
    }

    // 2. EXISTING VARIANT LOGIC
    if (target.closest('.variant-btn')) {
        const btn = target.closest('.variant-btn');
        const p = products.find(prod => prod.id == btn.dataset.productId);
        p.selectedVariant = btn.dataset.variant;
        renderProducts(activeCategory);
        
        // Update Lightbox if it's currently showing this product
        if (!document.getElementById('lightbox').classList.contains('hidden')) {
            renderLightboxControls(p);
        }
    }

    // 3. EXISTING ADD/QTY LOGIC (Grid & Lightbox)
    if (target.classList.contains('add-btn') || target.classList.contains('qty-btn')) {
    const id = target.dataset.productId;
    const amount = parseInt(target.dataset.change || 1);
    const p = products.find(prod => prod.id == id);
    
    if (!p) return;

    // --- VIBRATION ADDITION ---
    // Triggers a short 50ms vibration for haptic feedback
    if (navigator.vibrate) {
        navigator.vibrate(60);
    }
    // --------------------------

    const v = p.variants[p.selectedVariant];
    v.count += amount;
    if (v.count < 0) v.count = 0;

    if (amount > 0) {
        recentAdditions.unshift(p.image);
    } else if (amount < 0) {
        const index = recentAdditions.indexOf(p.image);
        if (index > -1) recentAdditions.splice(index, 1);
    }

    if (recentAdditions.length > 5) recentAdditions.pop();

    renderProducts(activeCategory);
    updateSidebar();

    if (!document.getElementById('lightbox').classList.contains('hidden')) {
        renderLightboxControls(p);
    }
}
});

/** * EXTERNAL LIGHTBOX ADD BUTTON LISTENER
 * This connects the button inside your lightbox to the logic above
 */
const lightboxAddBtn = document.getElementById('lightbox-add-btn');
if (lightboxAddBtn) {
    lightboxAddBtn.addEventListener('click', function() {
        const id = this.dataset.productId;
        // We find the original 'Add' button in the grid for this product and click it.
        // This ensures the sidebar, variant selection, and recentAdditions all update correctly.
        const gridBtn = document.querySelector(`.card[data-prod-id="${id}"] .add-btn`);
        if (gridBtn) {
            gridBtn.click();
            // Optional: Close the lightbox after adding
            // document.getElementById('lightbox').classList.add('hidden');
        }
    });
}
// Close Lightbox
document.querySelector('.close-lightbox').addEventListener('click', () => {
    document.getElementById('lightbox').classList.add('hidden');
});

// Slider Navigation
document.querySelector('.prev-slide').addEventListener('click', () => {
    currentSlideIndex = (currentSlideIndex > 0) ? currentSlideIndex - 1 : activeGallery.length - 1;
    updateSlider();
});

document.querySelector('.next-slide').addEventListener('click', () => {
    currentSlideIndex = (currentSlideIndex < activeGallery.length - 1) ? currentSlideIndex + 1 : 0;
    updateSlider();
});

   orderSidebar.addEventListener('click', (e) => {
    if (e.target.classList.contains('side-qty-btn')) {
        const btn = e.target;
        const p = products.find(prod => prod.id == btn.dataset.id);
        const change = parseInt(btn.dataset.chg);
        
        p.variants[btn.dataset.var].count += change;
        if (p.variants[btn.dataset.var].count < 0) p.variants[btn.dataset.var].count = 0;

        // Sync the recentAdditions images
        if (change < 0) {
            const index = recentAdditions.indexOf(p.image);
            if (index > -1) recentAdditions.splice(index, 1);
        } else {
            recentAdditions.unshift(p.image);
        }

        updateSidebar();
        if(activeCategory === p.cat) renderProducts(p.cat);
    }
});

    const toggleSidebar = () => {
        const opening = !orderSidebar.classList.contains('active');
        productSlider.classList.remove('active');
        orderSidebar.classList.toggle('active');
        if (opening) history.pushState({ page: 'cart' }, document.title, location.href);
        updateSidebar();
    };
// Open/Close Cart
document.getElementById('cart-trigger').addEventListener('click', () => {
    if (navigator.vibrate) navigator.vibrate(40);
    toggleSidebar();
});

document.getElementById('cart-popup').addEventListener('click', () => {
    if (navigator.vibrate) navigator.vibrate(40);
    toggleSidebar();
});

// Close Sidebar (Back Navigation)
document.getElementById('close-sidebar').addEventListener('click', () => {
    if (navigator.vibrate) navigator.vibrate(30); // Slightly shorter for "exit" actions
    history.back();
});

// Close Slider (Back Navigation)
document.getElementById('close-slider').addEventListener('click', () => {
    if (navigator.vibrate) navigator.vibrate(30);
    history.back();
});

    searchInput.addEventListener('input', () => {
        const query = searchInput.value.toLowerCase().trim();
        clearSearch.classList.toggle('hidden', !query);
        if (!query) { searchSuggestions.style.display = "none"; return; }
        const matches = products.filter(p => p.name.toLowerCase().includes(query)).slice(0, 6);
        if (matches.length > 0) {
            searchSuggestions.innerHTML = matches.map(p => `
                <div class="suggestion-item" data-id="${p.id}" data-cat="${p.cat}" data-name="${p.name}">
                    <img src="${p.image}" alt="suggest">
                    <span>${p.name}</span>
                </div>
            `).join('');
            searchSuggestions.style.display = "block";
        } else { searchSuggestions.style.display = "none"; }
    });
    checkbox.addEventListener('change', () => {
    // 1. Trigger vibration immediately for best response
    if (navigator.vibrate) {
        navigator.vibrate(30); 
    }

    // 2. Execute theme logic
    const isDark = document.body.classList.toggle('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    
    // 3. Show notification
    showThemePopup(isDark ? "🌙 Dark Mode" : "☀️ Light Mode");
});
    // --- CLICK HANDLER FOR SEARCH SUGGESTIONS ---
    searchSuggestions.addEventListener('click', (e) => {
        const item = e.target.closest('.suggestion-item');
        if (item) {
            const productId = item.dataset.id;
            const catId = item.dataset.cat;
            
            // 1. Execute your existing open and highlight logic
            openAndHighlight(productId, catId);
            
            // 2. Clear the search and hide suggestions
            searchInput.value = "";
            searchSuggestions.style.display = "none";
            clearSearch.classList.add('hidden');
        }
    });
    clearSearch.addEventListener('click', () => {
    // 1. Empty the input field
    searchInput.value = "";
    
    // 2. Hide the suggestions box
    searchSuggestions.style.display = "none";
    
    // 3. Hide the clear button itself
    clearSearch.classList.add('hidden');
    
    // 4. Return focus to the input (optional but better UX)
    searchInput.focus();
});

    // Variable to store the specific area name for pricing
let firstLocationWord = ""; 

document.getElementById('location-btn').addEventListener('click', async () => {
    // Trigger vibration for haptic feedback
    if (navigator.vibrate) {
        navigator.vibrate(30);
    }

    const display = document.getElementById('location-display');
    
    if (navigator.geolocation) {
        let seconds = 0;
        display.innerText = `Locating... (0s)`;

        // Start the timer
        const timer = setInterval(() => {
            seconds++;
            display.innerText = `Locating... (${seconds}s)`;
        }, 1000);

        navigator.geolocation.getCurrentPosition(async (pos) => {
            // Stop the timer immediately upon success
            clearInterval(timer); 

            userCoords = { lat: pos.coords.latitude, lon: pos.coords.longitude };
            
            currentDistance = calculateDistance(
                SHOP_COORDS.lat, SHOP_COORDS.lon, 
                userCoords.lat, userCoords.lon
            );

            locationTagged = true;

            try {
                const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${pos.coords.latitude}&lon=${pos.coords.longitude}`);
                const data = await res.json();
                
                const fullAddress = data.display_name || "";
                custAddressInput.value = fullAddress;

                // Extract the first word (e.g., "Kharkuli") and clean it
                if (fullAddress) {
                    firstLocationWord = fullAddress.split(/[ ,]+/)[0].toLowerCase();
                }

                updateSidebar();
                display.innerText = `✅ ${currentDistance.toFixed(1)} km from Wink It`;
            } catch (e) { 
                custAddressInput.value = `Lat: ${userCoords.lat}, Lon: ${userCoords.lon}`;
                display.innerText = `✅ Tagged (${currentDistance.toFixed(1)} km)`; 
                updateSidebar(); // Ensure sidebar updates even on fetch error
            }
        }, () => { 
            // Stop the timer if there is an error
            clearInterval(timer);
            display.innerText = "ℹ️ Please turn on Location/GPS and Try again"; 
        }, {
            enableHighAccuracy: true,
            timeout: 15000,
            maximumAge: 0
        });
    }
});
    function showThemePopup(text) {
    let popup = document.getElementById('theme-toast');
    if (!popup) {
        popup = document.createElement('div');
        popup.id = 'theme-toast';
        popup.className = 'theme-popup';
        document.body.appendChild(popup);
    }
    
    popup.innerText = text;
    popup.classList.add('show');
    
    // Remove after 2 seconds
    setTimeout(() => {
        popup.classList.remove('show');
    }, 2000);
}

// --- UPDATED THEME TOGGLE LOGIC ---
checkbox.addEventListener('change', () => {
    const isDark = document.body.classList.toggle('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light'); // Save preference
    showThemePopup(isDark ? "☀️ Light Mode" : "🌙 Dark Mode");
});

whatsappBtn.addEventListener('click', () => {
    const name = custNameInput.value;
    const address = custAddressInput.value;
    const subtotal = document.getElementById('subtotal-val').innerText;
    const delivery = document.getElementById('delivery-val').innerText;
    
    // Pull the Bag Charge from the UI
    const bagCharge = document.getElementById('bag-val') ? document.getElementById('bag-val').innerText : "0";
    
    const total = document.getElementById('total-price').innerText;
    
    if (total == "0" || total == "") { alert("Cart is empty!"); return; }
    if (!name || !address) { alert("Please enter both Name and Address."); return; }
    
    const now = new Date();
    const dateStr = now.toLocaleDateString('en-GB'); 
    const timeStr = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

    const locationLink = userCoords ? `https://www.google.com/maps?q=${userCoords.lat},${userCoords.lon}` : `(Location not tagged)`;
    const divider = "--------------------------\n"; 
    
    let msg = `*🛍️ NEW ORDER - WINK IT*\n`;
    msg += divider;
    msg += `📅 Date: ${dateStr} | ${timeStr}\n`;
    msg += `👤 Name: ${name}\n📍 Address: ${address}\n🗺️ Location: ${locationLink}\n\n`;
    msg += `*🛒 ITEMS:*\n\n`;
    
    let itemIndex = 1;
    let totalGst = 0; 
    let itemsForSheet = ""; 

    const categoryNames = {
        "diwali": "Diwali Special",
        "gng": "Games and Gym",
        "dp": "Discounted Items",
        "bakery": "Cake Shop",
        "fined": "Fine Dine Deluxe",
        "df": "Dry Fruits",
        "sak": "Spreads and Ketchup",
        "pahadoka": "Pahado Ka",
        "tou": "Taste of Uttarakhand",
        "la": "Latest Arrivals",
        "partneromi": "Omi's Sweets",
        "partneromif": "Omi's Food",
        "tos": "Taste of South",
        "aavi": "👑 Gift Store",
        "garrison": "The Garrison",
        "beverages": "Drinks and Juices",
        "snacks": "Chips and Namkeens",
        "biscuits": "Bakery and Biscuits",
        "chocolates": "Sweet and Chocolates",
        "instant": "Instant Food and Noodles",
        "candies": "Candies",
        "fresh": "Fresh",
        "adc": "Aata, Dal, and Rice",
        "dbm": "Dairy, Bread, and Milk",
        "mo": "Masalas and Oils",
        "bc": "Baby Care",
        "fw": "Female Wellness",
        "hair": "Hair",
        "bnb": "Bath and Body",
        "face": "Face",
        "g": "General",
        "cleaningessentials": "Cleaners and Freshners",
        "other": "Others"
    };

    // 1. Group items by category name
    const groupedItems = {};

    products.forEach(p => {
        const collectionName = categoryNames[p.cat] || "Store";
        if (!groupedItems[collectionName]) {
            groupedItems[collectionName] = [];
        }

        Object.keys(p.variants).forEach(vName => {
            const v = p.variants[vName];
            if (v && v.count > 0) {
                const linePrice = v.price * v.count;
                let gstNote = "";
                
                // Only Omi's Sweets and Omi's Food incur GST (5%)
                if (p.cat === 'partneromi' || p.cat === 'partneromif') {
                    const itemGst = linePrice * 0.05;
                    totalGst += itemGst;
                    gstNote = ` (GST 5%: ₹${itemGst.toFixed(2)})`;
                }

                groupedItems[collectionName].push({
                    name: p.name,
                    unit: v.unit,
                    count: v.count,
                    price: linePrice,
                    gstNote: gstNote
                });

                itemsForSheet += `${p.name} (${v.unit}) x${v.count}; `;
            }
        });
    });

    // 2. Append grouped categories using Braille Blank spaces (\u2800) to prevent WhatsApp trimming
    const brailleSpace = "\u2800";
    const categoryIndent = `${brailleSpace}\u00A0`; 
    const itemDetailIndent = `${brailleSpace}\u00A0\u00A0\u00A0\u00A0\u00A0`; 

   // Helper to manually soft-wrap product names so line breaks include WhatsApp-safe indents
function formatIndentedName(name, prefix, hangIndent, maxChars = 22) {
    const words = name.split(' ');
    let lines = [];
    let currentLine = '';

    words.forEach(word => {
        if ((currentLine + ' ' + word).trim().length > maxChars) {
            if (currentLine) lines.push(currentLine);
            currentLine = word;
        } else {
            currentLine = currentLine ? `${currentLine} ${word}` : word;
        }
    });
    if (currentLine) lines.push(currentLine);

    return lines.map((line, idx) => {
        return idx === 0 ? `${prefix}${line}` : `${hangIndent}${line}`;
    }).join('\n');
}

Object.keys(groupedItems).forEach(cat => {
    if (groupedItems[cat].length > 0) {
        msg += `✦ *${cat.toUpperCase()}*\n`;
        groupedItems[cat].forEach(item => {
            const brailleSpace = "\u2800";
            const categoryIndent = `${brailleSpace}\u00A0`; 
            const prefix = `${categoryIndent}${itemIndex}.\u00A0`;
            
            // Indent for wrapped product name lines (aligns right under the name)
            const nameHangIndent = `${brailleSpace}\u00A0\u00A0\u00A0\u00A0`;
            
            // Indent for unit/price details
            const itemDetailIndent = `${brailleSpace}\u00A0\u00A0\u00A0\u00A0\u00A0`; 

            // Format product name with explicit wrapped indents
            const formattedName = formatIndentedName(item.name, prefix, nameHangIndent, 22);
            msg += `${formattedName}\n`;

            // Build details string
            let detailText = `(${item.unit}) x${item.count} - ₹${item.price}\n${item.gstNote ? item.gstNote.trim() : ""}`;

            // Split details by line break and apply detail indent
            detailText.split('\n').filter(line => line.trim() !== "").forEach(line => {
                msg += `${itemDetailIndent}${line}\n`;
            });

            itemIndex++;
        });
        msg += `\n`;
    }
});

    msg += divider;
    msg += `Subtotal: ₹${subtotal}\n`;
    if (totalGst > 0) msg += `GST Total(5%): ₹${totalGst.toFixed(2)}\n`;
    
    // Added Paper Bag to WhatsApp Message
    if (parseFloat(bagCharge) > 0) msg += `Paper Bag: ₹${bagCharge}\n`;
    
    msg += `Delivery: ₹${delivery}\n`;
    msg += `*TOTAL AMOUNT: ₹${total}*\n`;
    msg += divider;
    msg += `_Cash or UPI on Delivery, our delivery partner will call you shortly._`;

    // --- SAVE TO GOOGLE SHEETS ---
    fetch('https://script.google.com/macros/s/AKfycbwa1ItNiI0pxItnMhMRr6WG2vmiJWz0rLbciDkKeP-se79yueaGSC_qfPl4_kxSuEOd/exec', {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            name: name,
            address: address,
            items: itemsForSheet,
            bagCharge: bagCharge,
            delivery: delivery,
            total: total,
            location: locationLink
        })
    });
    
    const encodedMsg = encodeURIComponent(msg);
    clearCart();
    window.location.href = `https://api.whatsapp.com/send?phone=917983427187&text=${encodedMsg}`;
});    /** * Infinite Review Slider Module
 */
(function() {
    const container = document.getElementById('slider-container');
    const inner = document.getElementById('review-inner');

    // Safety check: Exit if the slider HTML isn't on this specific page
    if (!container || !inner) return;
/*☆*/
    const referenceDate = new Date("2026-02-19"); /*★★★★☆*/
    const reviews = [
        { name: "-Sumaira Vishanathan-", img: "r2.png", stars: "★★★★★(5/5)", text: "The Delivery person was polite and followed all instructions", from: "English Country, Kaflani", date: "2026-06-01" },
        { name: "-Alok Nath-", img: "r5.png", stars: "★★★★☆(4/5)", text: "Our delivery was 15mins late but the app made sure we were always updated", from: "GNFC School, Mussoorie", date: "2026-05-26" },
        { name: "-Ramsharan Aggarwal-", img: "r1.png", stars: "★★★★☆(4/5)", text: "Very nice service for hilly areas", from: "Savoy Welcome Hotels, Mussoorie", date: "2026-05-20" },
        { name: "-Anjali Negi-", img: "r3.png", stars: "★★★☆☆(3/5)", text: "Please find routes to beat the traffic and be more fast", from: "Natur's Lap, Mussoorie", date: "2026-06-23" },
        { name: "-Martin-", img: "r4.png", stars: "★★★★★(5/5)", text: "The order was half and hour late but the quality and service were definatly worth the wait.", from: "Woodstock School, Tehri Road, Landour", date: "2026-06-25" }
        
    ];
    const reviewContainer = document.querySelector('.rbox');
const reviewWrap = document.querySelector('.rwrap');

reviewContainer.addEventListener('mousedown', () => {
    reviewWrap.style.animationPlayState = 'paused';
});

    function timeAgo(dateString) {
    const date = new Date(dateString);
    const now = new Date(); // Use actual current time
    
    // Calculate differences in calendar units
    const years = now.getFullYear() - date.getFullYear();
    const months = (now.getFullYear() - date.getFullYear()) * 12 + (now.getMonth() - date.getMonth());
    
    // Total difference in milliseconds for smaller units
    const diffInMs = now - date;
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

    // Logic for returning the string
    if (years >= 1 && months >= 12) {
        return years + (years === 1 ? " Year Ago" : " Years Ago");
    }
    if (months >= 1) {
        return months + (months === 1 ? " Month Ago" : " Months Ago");
    }
    if (diffInDays >= 7) {
        const weeks = Math.floor(diffInDays / 7);
        return weeks + (weeks === 1 ? " Week Ago" : " Weeks Ago");
    }
    if (diffInDays >= 1) {
        return diffInDays + (diffInDays === 1 ? " Day Ago" : " Days Ago");
    }
    
    return "Today";
}

    function initSlider() {
        const content = reviews.map(rev => `
            <div class="rcard">
                <img src="${rev.img}" alt="${rev.name}">
                <h1>${rev.name}</h1>
                <div class="stars-container">
                    ${rev.stars.split('(')[0]} 
                    <p>(${rev.stars.split('(')[1]}</p>
                </div>
                <p class="review-text">${rev.text}</p>
                <p class="from-text">${rev.from}</p>
                <h6 class="time-ago">${timeAgo(rev.date)}</h6>
            </div>
        `).join('');
        
        inner.innerHTML = content; 
    }

    let speed = 1; 
    let isPaused = false;
    let resumeTimer;

    function loop() {
        if (!isPaused) {
            container.scrollLeft += speed;
            const maxScroll = inner.scrollWidth / 3;
            if (container.scrollLeft >= maxScroll * 2) {
                container.scrollLeft -= maxScroll;
            } else if (container.scrollLeft <= 0) {
                container.scrollLeft += maxScroll;
            }
        }
        requestAnimationFrame(loop);
    }

    // Event Listeners
    container.addEventListener('mousedown', () => isPaused = true);
    window.addEventListener('mouseup', () => isPaused = false);
    container.addEventListener('touchstart', () => {
        isPaused = true;
        clearTimeout(resumeTimer);
    }, {passive: true});

    container.addEventListener('touchend', () => {
        resumeTimer = setTimeout(() => { isPaused = false; }, 4000);
    }, {passive: true});

    // Fire it up
    initSlider();
    })();

    checkbox.addEventListener('change', () => {
  document.body.classList.toggle('dark-mode');
    });

    // --- STARTUP ---// --- STARTUP ---
    const savedTheme = localStorage.getItem('theme') || (currentTheme === 'dark' ? 'dark' : 'light');

    if (savedTheme === 'dark' && checkbox) {
        body.classList.add('dark-mode');
        checkbox.checked = true;
    }

    // Show the popup on first load
    setTimeout(() => {
        const currentModeText = document.body.classList.contains('dark-mode') ? "🌙 Dark Mode" : "☀️ Light Mode";
        showThemePopup(currentModeText);
    }, 500);
    updateCount();
    updateDate();
    setInterval(updateCount, 60000);
     window.addEventListener('resize', updateUI);
    updateUI();
    
    // Sort and Render
    
    renderCollections(); // This is the crucial call!
    
    loadProductsFromSheet();

    loadCartFromMemory();
    
    if (activeCategory) renderProducts(activeCategory);

    // Corrected theme logic
    if (currentTheme === 'dark' && checkbox) {
    body.classList.add('dark-mode');
    checkbox.checked = true; // ✅ FIXED
}

});
