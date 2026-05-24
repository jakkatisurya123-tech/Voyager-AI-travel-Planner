const resultsEl = document.getElementById('results');
const budgetInput = document.getElementById('budget');
const typeSelect = document.getElementById('type');
const startPointSelect = document.getElementById('start-point');
const transportSelect = document.getElementById('transport');
const tripDaysInput = document.getElementById('trip-days');

const startPointLabels = {
    airport: 'Airport',
    station: 'Railway Station',
    'bus-stand': 'Bus Stand',
    'city-center': 'City Center'
};

const transportLabels = {
    all: 'Any Transport',
    flight: 'Flight',
    train: 'Train',
    bus: 'Bus',
    car: 'Car'
};

// Global helpers for cost estimates and formatting
function estimateTransportCost(mode) {
    const estimates = {
        flight: 15000,
        train: 2000,
        bus: 1000,
        car: 3500,
        all: 0
    };
    return estimates[mode] ?? 0;
}

function formatRupee(n) {
    return `₹${Number(n).toLocaleString()}`;
}

function buildSchedule(destination, startPoint, transportMode) {
    const transportName = transportLabels[transportMode] || transportLabels.all;
    const startName = startPointLabels[startPoint] || 'Start Location';

    const rawPoints = destination.plan.split(' • ');
    const firstPoint = rawPoints[0] || 'Local sightseeing';
    const secondPoint = rawPoints[1] || 'Explore local area';
    const thirdPoint = rawPoints[2] || 'Dinner and rest';

    return [
        { time: '09:00 AM', title: `Depart from ${startName}`, detail: `Begin your journey to ${destination.name} by ${transportName}.` },
        { time: '12:00 PM', title: `Arrive in ${destination.name}`, detail: `Check in at ${destination.hotel} and relax.` },
        { time: '02:00 PM', title: `Visit ${firstPoint}`, detail: `Explore ${firstPoint} with a point-to-point transfer.` },
        { time: '05:00 PM', title: `Continue to ${secondPoint}`, detail: `Travel by ${transportName} or local cab to the next stop.` },
        { time: '08:00 PM', title: `Night plan`, detail: `Finish the day with ${thirdPoint} and return to the hotel.` }
    ];
}

function buildDailyItinerary(destination) {
    const points = destination.plan.split(' • ').filter(Boolean);
    const days = Number(destination.timing.match(/\d+/)?.[0] || 1);
    const planPoints = [
        points[0] || 'Main attractions',
        points[1] || 'Local sightseeing',
        points[2] || 'Leisure activities'
    ];

    const itinerary = [];

    for (let day = 1; day <= days; day++) {
        const morning = day === 1
            ? `Arrival at ${destination.name} and check-in to ${destination.hotel}`
            : `Morning visit to ${planPoints[(day - 1) % planPoints.length]}`;

        const afternoon = day === 1
            ? `Relax and explore nearby ${planPoints[0]}`
            : `Continue to ${planPoints[day % planPoints.length]}`;

        const evening = day === days
            ? `Enjoy a final evening at ${destination.hotel} or local night spots`
            : `Dinner and overnight stay at ${destination.hotel}`;

        itinerary.push({
            day,
            morning,
            afternoon,
            evening
        });
    }

    return itinerary;
}

// Ensure each destination has a `placeImages` array with curated Unsplash URLs (generated at runtime).
function ensurePlaceImages(destList) {
    destList.forEach((dest, idx) => {
        if (Array.isArray(dest.placeImages) && dest.placeImages.length) return;
        const images = [];

        // prefer an explicit main image when available
        try {
            const img = dest.image && String(dest.image).trim();
            if (img && !img.startsWith('data:')) images.push(img);
        } catch (e) {}

        const parts = (dest.plan || '').split(' • ').map(p => p.trim()).filter(Boolean);
        // add one image per place-term
        parts.slice(0, 3).forEach(p => images.push(`https://source.unsplash.com/800x600/?${encodeURIComponent(dest.name + ' ' + p)}&sig=${idx}-${encodeURIComponent(p)}`));

        // add extras until we have up to 4 images
        const extraQueries = [
            `${dest.name} landscape`,
            `${dest.type} ${dest.name}`,
            `${dest.name} travel`,
            `${dest.name} city`
        ];
        let e = 0;
        while (images.length < 4 && e < extraQueries.length) {
            images.push(`https://source.unsplash.com/800x600/?${encodeURIComponent(extraQueries[e])}&sig=${idx}-extra-${e}`);
            e++;
        }

        // final fallback to a generic travel image if nothing else
        if (images.length === 0) images.push(`https://source.unsplash.com/800x600/?travel&sig=${idx}`);

        dest.placeImages = images;
    });
}

// Prioritize destinations that have valid images: returns list with imaged items first
function prioritizeImages(list) {
    if (!Array.isArray(list)) return list || [];
    const hasImage = [];
    const noImage = [];
    list.forEach(item => {
        const img = (item && item.image) ? String(item.image).trim() : '';
        // treat tiny data URIs or empty as no-image
        if (!img || img.startsWith('data:') && img.length < 40) {
            noImage.push(item);
        } else {
            hasImage.push(item);
        }
    });
    return hasImage.concat(noImage);
}

function createItineraryMarkup(destination) {
    const itinerary = buildDailyItinerary(destination);

    return itinerary.map(entry => `
        <div class="itinerary-day">
            <div class="itinerary-day-header">Day ${entry.day}</div>
            <div class="itinerary-row">
                <span>09:00 AM</span>
                <p>${entry.morning}</p>
            </div>
            <div class="itinerary-row">
                <span>01:00 PM</span>
                <p>${entry.afternoon}</p>
            </div>
            <div class="itinerary-row">
                <span>07:00 PM</span>
                <p>${entry.evening}</p>
            </div>
        </div>
    `).join('');
}

function createImageOnlyCard(destination) {
    const placeholder = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==';
    const mainImg = (Array.isArray(destination.placeImages) && destination.placeImages[0]) ? destination.placeImages[0] : (destination.image || '');
    return `
        <div class="card image-only-card" data-aos="fade-up">
            <div class="img-wrap">
                <img class="lazy preview-image" src="${placeholder}" data-src="${mainImg}" alt="${destination.name}" data-preview-src="${mainImg}" data-preview-title="${destination.name}" onerror="this.style.display='none'; this.parentNode.querySelector('.img-placeholder').style.display='flex'; this.parentNode.querySelector('.img-placeholder').textContent='${destination.name}'">
                <div class="img-placeholder" style="display:none">${destination.name}</div>
            </div>
            <div class="card-content image-only-content">
                <h2>${destination.name}</h2>
            </div>
        </div>
    `;
}

function addImagePreviewListeners() {
    const previewImages = document.querySelectorAll('img.preview-image');
    previewImages.forEach(img => {
        img.style.cursor = 'pointer';
        if (!img.dataset.previewListenerAttached) {
            img.dataset.previewListenerAttached = 'true';
            img.addEventListener('click', () => {
                const src = img.dataset.previewSrc || img.src;
                const title = img.dataset.previewTitle || img.alt || 'Destination Image';
                openImagePreview(src, title);
            });
        }
    });
}

function displayImageGallery(list) {
    if (!resultsEl) return;

    if (!Array.isArray(list) || list.length === 0) {
        resultsEl.innerHTML = '<p class="no-results">No destinations available for image preview.</p>';
        return;
    }

    const ordered = prioritizeImages(list);
    resultsEl.innerHTML = ordered.map(dest => createImageOnlyCard(dest)).join('');
    addImagePreviewListeners();
}

function createImagePreviewModal() {
    const modal = document.createElement('div');
    modal.id = 'imagePreviewModal';
    modal.className = 'image-preview-modal';
    modal.innerHTML = `
        <div class="image-preview-backdrop" onclick="closeImagePreview()"></div>
        <div class="image-preview-card">
            <button class="image-preview-close" onclick="closeImagePreview()">&times;</button>
            <img id="previewImage" src="" alt="Destination Preview">
            <div class="image-preview-copy">
                <h3 id="previewTitle">Preview</h3>
                <p id="previewSubtitle">Click anywhere outside the image to close.</p>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    return modal;
}

function openImagePreview(src, title = 'Destination Image', subtitle = 'View a larger preview of this destination.') {
    let modal = document.getElementById('imagePreviewModal');
    if (!modal) {
        modal = createImagePreviewModal();
    }

    const image = modal.querySelector('#previewImage');
    const titleEl = modal.querySelector('#previewTitle');
    const subtitleEl = modal.querySelector('#previewSubtitle');

    if (image) {
        image.src = src;
        image.alt = title;
    }
    if (titleEl) titleEl.textContent = title;
    if (subtitleEl) subtitleEl.textContent = subtitle;

    modal.classList.add('show');
}

function closeImagePreview() {
    const modal = document.getElementById('imagePreviewModal');
    if (modal) {
        modal.classList.remove('show');
    }
}

function createScheduleMarkup(destination, startPoint, transportMode) {
    const schedule = buildSchedule(destination, startPoint, transportMode);

    return schedule.map(item => `
        <div class="schedule-item">
            <span class="schedule-time">${item.time}</span>
            <div>
                <p class="schedule-title">${item.title}</p>
                <p class="schedule-detail">${item.detail}</p>
            </div>
        </div>
    `).join('');
}

function createBookingLinksMarkup(transportMode) {
    const links = {
        flight: [
            { name: 'MakeMyTrip', url: 'https://www.makemytrip.com/flights/' },
            { name: 'Cleartrip', url: 'https://www.cleartrip.com/flights' }
        ],
        train: [
            { name: 'IRCTC', url: 'https://www.irctc.co.in/' },
            { name: 'Cleartrip', url: 'https://www.cleartrip.com/trains' }
        ],
        bus: [
            { name: 'RedBus', url: 'https://www.redbus.in/' },
            { name: 'AbhiBus', url: 'https://www.abhibus.com/' }
        ],
        car: [
            { name: 'Ola', url: 'https://www.olacabs.com/' },
            { name: 'Uber', url: 'https://www.uber.com/' }
        ],
        all: [
            { name: 'MakeMyTrip', url: 'https://www.makemytrip.com/' },
            { name: 'Cleartrip', url: 'https://www.cleartrip.com/' },
            { name: 'RedBus', url: 'https://www.redbus.in/' }
        ]
    };

    const selectedLinks = links[transportMode] || links.all;

    return `
        <div class="day-plan booking-links">
            <h3>Book transport online</h3>
            <ul>
                ${selectedLinks.map(link => `<li><a href="${link.url}" target="_blank" rel="noopener noreferrer">${link.name}</a></li>`).join('')}
            </ul>
        </div>
    `;
}

function createDestinationCard(destination, startPoint, transportMode, idx) {
    const scheduleMarkup = createScheduleMarkup(destination, startPoint, transportMode);
    const itineraryMarkup = createItineraryMarkup(destination);
    const transportName = transportMode === 'all' ? 'Any preferred transport' : transportLabels[transportMode];
    // Build places list from the `plan` field
    const places = destination.plan.split(' • ').filter(Boolean);

    // Build places markup with images (use Unsplash query fallback when no explicit image)
    // Use curated placeImages if available (set at runtime or in destination.js)
    const placesMarkup = places.map((p, i) => {
        const imgUrl = (destination.placeImages && destination.placeImages[i])
            ? destination.placeImages[i]
            : `https://source.unsplash.com/400x300/?${encodeURIComponent(p + ' ' + destination.name)}`;
        return `
            <div class="place-card">
                <img class="lazy place-img preview-image" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==" data-src="${imgUrl}" alt="${p}" data-preview-src="${imgUrl}" data-preview-title="${destination.name} — ${p}" onerror="this.style.display='none'; this.parentNode.querySelector('.place-placeholder').style.display='flex'">
                <div class="place-placeholder" style="display:none">${p}</div>
                <p>${p}</p>
            </div>
        `;
    }).join('');

    const days = Number(destination.timing.match(/\d+/)?.[0] || 1);
    const hotelEstimateTotal = Math.round(destination.budget * 0.4);
    const hotelPerNight = Math.max( Math.round(hotelEstimateTotal / days), 500 );

    const transportOptionsMarkup = Object.keys(transportLabels).map(m => {
        const cost = estimateTransportCost(m);
        return `<li><strong>${transportLabels[m]}:</strong> ${cost ? formatRupee(cost) : 'Varies'} <span class="muted">(est.)</span></li>`;
    }).join('');

    const initialTransportCost = estimateTransportCost(transportMode);
    const budgetLeftIfChooseFlight = destination.budget - (estimateTransportCost('flight') + hotelEstimateTotal);

    const mainImg = (Array.isArray(destination.placeImages) && destination.placeImages[0]) ? destination.placeImages[0] : (destination.image || '');
    return `
        <div class="card" data-aos="fade-up">
            <div class="img-wrap">
                <img class="lazy main-img preview-image" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==" data-src="${mainImg}" alt="${destination.name}" data-preview-src="${mainImg}" data-preview-title="${destination.name}" onerror="this.style.display='none'; this.parentNode.querySelector('.img-placeholder').style.display='flex'; this.parentNode.querySelector('.img-placeholder').textContent='${destination.name}'">
                <div class="img-placeholder" style="display:none">${destination.name}</div>
            </div>
            <div class="card-content">
                <h2>${destination.name}</h2>
                <div class="image-gallery">
                    ${ (Array.isArray(destination.placeImages) ? destination.placeImages.slice(0,4).map((img,i) => `
                        <button class="thumb-wrap" aria-label="View image ${i+1} of ${destination.name}" onclick="openImagePreview('${img.replace(/'/g,"\\'")}', '${(destination.name + ' — Image ' + (i+1)).replace(/'/g,"\\'")}')">
                            <img class="lazy thumb preview-image" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==" data-src="${img}" alt="${destination.name} image ${i+1}" data-preview-src="${img}" data-preview-title="${destination.name} — Image ${i+1}" onerror="this.style.display='none'">
                        </button>
                    `).join('') : '') }
                </div>
                <p><strong>Type:</strong> ${destination.type}</p>
                <p><strong>Budget (total):</strong> ${formatRupee(destination.budget)}</p>
                <p><strong>Hotel:</strong> ${destination.hotel} — ${formatRupee(hotelPerNight)}/night</p>
                <p><strong>Duration:</strong> ${destination.timing}</p>
                <p><strong>Plan summary:</strong> ${destination.plan}</p>

                <div class="day-plan">
                    <h3>Places to visit</h3>
                    <div class="places-grid">
                        ${placesMarkup}
                    </div>
                </div>

                <div class="day-plan">
                    <h3>Transport options & estimated cost</h3>
                    <label for="transport-select-${idx}">Choose transport for this trip:</label>
                    <select id="transport-select-${idx}" onchange="onTransportChange(${idx}, this.value, ${destination.budget}, ${hotelEstimateTotal})">
                        <option value="all">Any Transport</option>
                        <option value="flight">Flight</option>
                        <option value="train">Train</option>
                        <option value="bus">Bus</option>
                        <option value="car">Car</option>
                    </select>
                    <ul class="transport-list">
                        ${transportOptionsMarkup}
                    </ul>
                    <p class="muted small">Selected transport cost: <strong id="transport-cost-${idx}">${initialTransportCost ? formatRupee(initialTransportCost) : 'Varies'}</strong></p>
                    <p class="muted small">Budget left after transport & hotel: <strong id="budget-left-${idx}">${formatRupee(destination.budget - (initialTransportCost + hotelEstimateTotal))}</strong></p>
                </div>

                ${createBookingLinksMarkup(transportMode)}

                <div class="day-plan">
                    <h3>Day-to-day itinerary</h3>
                    ${itineraryMarkup}
                </div>

                <div class="day-plan">
                    <h3>Point-to-point schedule</h3>
                    ${scheduleMarkup}
                </div>
            </div>
        </div>
    `;
}

function displayDestinations(list, startPoint, transportMode) {
    if (!resultsEl) return;

    if (!Array.isArray(list) || list.length === 0) {
        resultsEl.innerHTML = '<p class="no-results">No destinations found for this budget and type.</p>';
        return;
    }

    const ordered = prioritizeImages(list);
    resultsEl.innerHTML = ordered.map((dest, i) => createDestinationCard(dest, startPoint, transportMode, i)).join('');
    addImagePreviewListeners();
    if (typeof initLazyLoadImages === 'function') {
        initLazyLoadImages();
    }
}

// ========== PAYMENT & SUBSCRIPTION FUNCTIONALITY ==========

// Payment Modal Functions
function openPaymentModal(planName, planPrice) {
    const modal = document.getElementById('paymentModal') || createPaymentModal();
    modal.style.display = 'flex';
    
    // Update modal content
    const modalTitle = modal.querySelector('.payment-modal-title');
    const modalPrice = modal.querySelector('.payment-modal-price');
    const confirmBtn = modal.querySelector('.payment-confirm-btn');
    
    if (modalTitle) modalTitle.textContent = `Subscribe to ${planName}`;
    if (modalPrice) modalPrice.textContent = `${planPrice}/month`;
    if (confirmBtn) confirmBtn.setAttribute('data-plan', planName.toLowerCase());
    
    // Add fade-in animation
    modal.classList.add('show');
}

function closePaymentModal() {
    const modal = document.getElementById('paymentModal');
    if (modal) {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    }
}

function createPaymentModal() {
    const modal = document.createElement('div');
    modal.id = 'paymentModal';
    modal.className = 'payment-modal';
    modal.innerHTML = `
        <div class="payment-modal-content" onclick="event.stopPropagation()">
            <span class="payment-modal-close" onclick="closePaymentModal()">&times;</span>
            <h2 class="payment-modal-title">Subscribe to Plan</h2>
            <div class="payment-modal-body">
                <p class="payment-modal-price">₹499/month</p>
                <form class="payment-form">
                    <div class="form-group">
                        <label>Full Name</label>
                        <input type="text" placeholder="John Doe" required>
                    </div>
                    <div class="form-group">
                        <label>Email Address</label>
                        <input type="email" placeholder="john@example.com" required>
                    </div>
                    <div class="form-group">
                        <label>Card Number</label>
                        <input type="text" placeholder="1234 5678 9012 3456" maxlength="19" required>
                    </div>
                    <div class="form-row">
                        <div class="form-group half">
                            <label>Expiry Date</label>
                            <input type="text" placeholder="MM/YY" maxlength="5" required>
                        </div>
                        <div class="form-group half">
                            <label>CVV</label>
                            <input type="text" placeholder="123" maxlength="3" required>
                        </div>
                    </div>
                    <label class="checkbox">
                        <input type="checkbox" checked>
                        I agree to the Terms & Conditions
                    </label>
                </form>
            </div>
            <div class="payment-modal-footer">
                <button class="payment-modal-btn cancel-btn" onclick="closePaymentModal()">Cancel</button>
                <button class="payment-modal-btn confirm-btn payment-confirm-btn" onclick="processPayment(event)">Proceed to Payment</button>
            </div>
        </div>
    `;
    
    modal.onclick = () => closePaymentModal();
    document.body.appendChild(modal);
    return modal;
}

function processPayment(event) {
    event.preventDefault();
    
    const modal = document.getElementById('paymentModal');
    const form = modal.querySelector('.payment-form');
    const inputs = form.querySelectorAll('input[required]');
    
    // Validate form
    let isValid = true;
    inputs.forEach(input => {
        if (!input.value) {
            input.style.borderColor = '#ef4444';
            isValid = false;
        } else {
            input.style.borderColor = '#00dbde';
        }
    });
    
    if (!isValid) {
        alert('Please fill all required fields');
        return;
    }
    
    // Show loading
    const confirmBtn = modal.querySelector('.payment-confirm-btn');
    const originalText = confirmBtn.textContent;
    confirmBtn.disabled = true;
    confirmBtn.innerHTML = '<span class="payment-loader"></span> Processing...';
    
    // Simulate payment processing
    setTimeout(() => {
        confirmBtn.innerHTML = '✓ Payment Successful!';
        confirmBtn.style.backgroundColor = '#10b981';
        
        setTimeout(() => {
            closePaymentModal();
            showSuccessNotification('Subscription activated successfully!');
            confirmBtn.textContent = originalText;
            confirmBtn.disabled = false;
            confirmBtn.style.backgroundColor = '';
            form.reset();
        }, 2000);
    }, 3000);
}

function showSuccessNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'success-notification';
    notification.textContent = '✓ ' + message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ========== SECTION CLICK HANDLERS ==========

// Pricing Cards Click Handlers
function setupPricingCardListeners() {
    const pricingCards = document.querySelectorAll('.pricing-card');
    const subscribeButtons = document.querySelectorAll('.pricing-btn, .btn-primary');
    
    // Add click animation to pricing cards
    pricingCards.forEach(card => {
        card.addEventListener('click', function() {
            pricingCards.forEach(c => c.classList.remove('active-pricing'));
            this.classList.add('active-pricing');
        });
    });
    
    // Pricing button handlers
    subscribeButtons.forEach(btn => {
        if (btn.textContent.includes('Subscribe') || btn.textContent.includes('Upgrade') || btn.textContent.includes('Choose')) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                
                const card = btn.closest('.pricing-card');
                const planName = card ? card.querySelector('h3')?.textContent : 'Premium';
                const priceText = card ? card.querySelector('.price')?.textContent : '₹499/month';
                const price = priceText.match(/₹[\d,]+/)?.[0] || '₹499';
                
                openPaymentModal(planName, price);
            });
        }
    });
}

// Global Coverage Cards Click Handler
function setupGlobalCoverageListeners() {
    const coverageCards = document.querySelectorAll('.coverage-card');
    coverageCards.forEach(card => {
        card.addEventListener('click', function() {
            // Add click animation
            this.style.transform = 'scale(1.05)';
            this.style.boxShadow = '0 20px 60px rgba(0, 219, 222, 0.3)';
            
            const title = this.querySelector('h3')?.textContent;
            showSuccessNotification(`Exploring ${title}...`);
            
            setTimeout(() => {
                this.style.transform = 'scale(1)';
                this.style.boxShadow = '';
            }, 300);
        });
    });
}

// Advanced Features Click Handler
function setupAdvancedFeaturesListeners() {
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach((card, index) => {
        card.addEventListener('click', function() {
            // Add pulse animation
            this.style.transform = 'scale(1.02)';
            
            const featureName = this.querySelector('h3')?.textContent || 'Feature';
            showSuccessNotification(`${featureName} feature loaded!`);
            
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });
    });
}

// Testimonial Cards Click Handler
function setupTestimonialListeners() {
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    testimonialCards.forEach(card => {
        card.addEventListener('click', function() {
            const author = this.querySelector('.author-name')?.textContent;
            this.style.backgroundColor = 'rgba(0, 219, 222, 0.1)';
            
            setTimeout(() => {
                this.style.backgroundColor = '';
            }, 300);
        });
    });
}

// Navigation Link Click Handler
function setupNavigationListeners() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const section = document.querySelector(href);
                if (section) {
                    section.scrollIntoView({ behavior: 'smooth' });
                    this.style.borderBottom = '2px solid #fc00ff';
                    setTimeout(() => {
                        this.style.borderBottom = '';
                    }, 2000);
                }
            }
        });
    });
}

// CTA Button Handlers
function setupCTAListeners() {
    const ctaButtons = document.querySelectorAll('.cta-section .btn-primary, .cta-section .btn-secondary');
    ctaButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            if (this.textContent.includes('Subscribe') || this.textContent.includes('Start')) {
                openPaymentModal('Premium Plan', '₹499');
            } else if (this.textContent.includes('Learn')) {
                showSuccessNotification('Exploring more features...');
            }
        });
    });
}

// Stat Box Animation
function setupStatsListeners() {
    const statBoxes = document.querySelectorAll('.stat-box, .stat-item');
    statBoxes.forEach(box => {
        box.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        box.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// Initialize All Listeners
document.addEventListener('DOMContentLoaded', function() {
    setupPricingCardListeners();
    setupGlobalCoverageListeners();
    setupAdvancedFeaturesListeners();
    setupTestimonialListeners();
    setupNavigationListeners();
    setupCTAListeners();
    setupStatsListeners();
    
    // Hide loader after 2 seconds
    const loader = document.getElementById('loader');
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 300);
        }, 2000);
    }
    
    // Initialize AOS for animations
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            easing: 'ease-in-out',
            once: true
        });
    }
});

function planTrip() {
    const budgetValue = Number(budgetInput?.value || 0);
    const selectedType = typeSelect?.value || 'all';
    const selectedStart = startPointSelect?.value || 'airport';
    const selectedTransport = transportSelect?.value || 'all';
    const requestedDays = Number(tripDaysInput?.value || 5);
    const minDays = 5;
    const days = Math.max(minDays, requestedDays || 5);

    const isFilterApplied = budgetInput?.value || selectedType !== 'all' || selectedStart !== 'airport' || selectedTransport !== 'all';

    if (!isFilterApplied) {
        if (resultsEl) {
            resultsEl.innerHTML = '<p class="no-results">Please enter the required fields.</p>';
        }
        return;
    }

    const filteredDestinations = destinations.filter(dest => {
        const matchesBudget = !budgetValue || dest.budget <= budgetValue;
        const matchesType = selectedType === 'all' || dest.type === selectedType;
        return matchesBudget && matchesType;
    });

    // Show individual destination cards
    displayDestinations(filteredDestinations, selectedStart, selectedTransport);

    // Generate combined day-wise itinerary (enforce minimum 5 days)
    generateCombinedItinerary(filteredDestinations, days, selectedStart, selectedTransport);
}

function generateCombinedItinerary(list, days = 5, startPoint = 'airport', transportMode = 'all') {
    const itineraryEl = document.getElementById('itinerary');
    if (!itineraryEl) return;

    if (!Array.isArray(list) || list.length === 0) {
        itineraryEl.innerHTML = '<p class="no-results">No itinerary could be generated — adjust filters and try again.</p>';
        return;
    }

    // Flatten places into entries with destination context
    const placeEntries = [];
    list.forEach(dest => {
        const places = (dest.plan || '').split('•').map(p => p.trim()).filter(Boolean);
        places.forEach(p => {
            placeEntries.push({ destination: dest.name, place: p, link: `https://www.google.com/search?q=${encodeURIComponent(dest.name + ' ' + p)}`, image: (dest.placeImages && dest.placeImages.length) ? dest.placeImages[0] : dest.image });
        });
    });

    // If not enough distinct places, include destination main entry
    if (placeEntries.length < days * 2) {
        list.forEach(dest => {
            placeEntries.push({ destination: dest.name, place: dest.name, link: `https://www.google.com/search?q=${encodeURIComponent(dest.name)}`, image: dest.image });
        });
    }

    // Distribute places across days (round-robin)
    const daysArr = Array.from({ length: days }, (_, i) => ({ day: i + 1, items: [] }));
    let idx = 0;
    for (let i = 0; i < placeEntries.length; i++) {
        daysArr[idx].items.push(placeEntries[i]);
        idx = (idx + 1) % daysArr.length;
    }

    // Time slots per day
    const timeSlots = ['08:00 AM', '11:00 AM', '02:00 PM', '05:00 PM', '08:00 PM'];

    const html = [`<div class="itinerary-header"><h2>Combined ${days}-Day Itinerary</h2><p>Start: ${startPoint} • Transport: ${transportMode}</p></div>`];

    daysArr.forEach(d => {
        html.push(`<div class="itinerary-day-card"><div class="itinerary-day-title">Day ${d.day}</div>`);
        const items = d.items.slice(0, timeSlots.length);
        items.forEach((it, i) => {
            const time = timeSlots[i] || '';
            html.push(`
                <div class="itinerary-entry">
                    <div class="itinerary-time">${time}</div>
                    <div class="itinerary-detail">
                        <a href="${it.link}" target="_blank" rel="noopener noreferrer"><strong>${it.place}</strong> — ${it.destination}</a>
                    </div>
                </div>
            `);
        });

        // If more items than times, list them under evening
        if (d.items.length > timeSlots.length) {
            const more = d.items.slice(timeSlots.length).map(m => `<li><a href="${m.link}" target="_blank" rel="noopener noreferrer">${m.place} — ${m.destination}</a></li>`).join('');
            html.push(`<div class="itinerary-more"><h4>More highlights</h4><ul>${more}</ul></div>`);
        }

        html.push('</div>');
    });

    itineraryEl.innerHTML = html.join('');
}

function initPage() {
    const loader = document.getElementById('loader');

    // Generate curated place image URLs at runtime and show image-only gallery first.
    ensurePlaceImages(destinations);
    displayImageGallery(destinations);
    addImagePreviewListeners();

    // initialize lazy-loading (after initial DOM insertion)
    if (typeof initLazyLoadImages === 'function') {
        initLazyLoadImages();
    }

    if (loader) {
        setTimeout(() => {
            loader.style.display = 'none';
        }, 10000);
    }
}

window.addEventListener('DOMContentLoaded', initPage);

// Global handler for per-card transport selection
function onTransportChange(idx, mode, destBudget, hotelEstimateTotal) {
    const transportCostEl = document.getElementById(`transport-cost-${idx}`);
    const budgetLeftEl = document.getElementById(`budget-left-${idx}`);
    const cost = estimateTransportCost(mode);
    if (transportCostEl) transportCostEl.textContent = cost ? formatRupee(cost) : 'Varies';
    if (budgetLeftEl) budgetLeftEl.textContent = formatRupee(destBudget - (cost + hotelEstimateTotal));
}

// Lazy-load helper using IntersectionObserver with fallback
function initLazyLoadImages() {
    const lazySelector = 'img.lazy';
    const lazyImages = Array.from(document.querySelectorAll(lazySelector));
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    const src = img.getAttribute('data-src');
                    if (src) {
                        img.src = src;
                        img.removeAttribute('data-src');
                        img.classList.add('loaded');
                    }
                    io.unobserve(img);
                }
            });
        }, { rootMargin: '200px 0px' });

        lazyImages.forEach(img => io.observe(img));
    } else {
        // Fallback: load all images
        lazyImages.forEach(img => {
            const src = img.getAttribute('data-src');
            if (src) img.src = src;
        });
    }
}

