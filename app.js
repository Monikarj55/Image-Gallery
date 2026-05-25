/* 
   IMAGE GALLERY - JAVASCRIPT
   Implements filtering, search, favorite state, dark/light toggle, lazy loading transitions,
   and a comprehensive lightbox modal with slideshow, keyboard controls, download, and fullscreen.
*/

// --- Curated Gallery Images Data ---
const GALLERY_DATA = [
    {
        id: 1,
        title: "Alpine Serenity",
        category: "nature",
        desc: "A tranquil lake reflecting majestic snow-capped mountain peaks in the early morning light.",
        url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
        thumb: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        title: "Sunlit Woodland",
        category: "nature",
        desc: "Golden sunbeams piercing through dense canopy on a fresh summer forest trail.",
        url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
        thumb: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        title: "Mist Valley Waterfall",
        category: "nature",
        desc: "A dramatic waterfall cascading down lush green cliff walls surrounded by soft mountain fog.",
        url: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80",
        thumb: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        title: "Sahara Golden Waves",
        category: "nature",
        desc: "Undulating sand dunes casting smooth shadows under a warm sunset sky.",
        url: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1200&q=80",
        thumb: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5,
        title: "Cyberpunk Workspace",
        category: "technology",
        desc: "A sleek developer setup illuminated by vibrant purple and cyan neon LED backlights.",
        url: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
        thumb: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 6,
        title: "Quantum CPU Core",
        category: "technology",
        desc: "Macro photography of an intricate glowing semiconductor processor microchip.",
        url: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
        thumb: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 7,
        title: "Virtual Reality Frontier",
        category: "technology",
        desc: "A high-tech VR headset reflecting abstract neon digital grid coordinates.",
        url: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=1200&q=80",
        thumb: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 8,
        title: "Minimalist Smart Station",
        category: "technology",
        desc: "A modern workspace showing smart devices, ambient light strip, and clean metal lines.",
        url: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1200&q=80",
        thumb: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 9,
        title: "Santorini Dreamscape",
        category: "travel",
        desc: "Iconic blue-domed churches and white buildings overlooking the deep blue Aegean Sea.",
        url: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80",
        thumb: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 10,
        title: "Kyoto Autumn Temple",
        category: "travel",
        desc: "A traditional Japanese pagoda rising above a vibrant canopy of red maple leaves.",
        url: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80",
        thumb: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 11,
        title: "Parisian Evening",
        category: "travel",
        desc: "The Eiffel Tower glowing beautifully against a warm, pastel twilight horizon.",
        url: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80",
        thumb: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 12,
        title: "Wild Red Fox",
        category: "animals",
        desc: "A gorgeous red fox captured in its natural meadow, looking back with a curious gaze.",
        url: "https://images.unsplash.com/photo-1474511320723-9a56873867b5?auto=format&fit=crop&w=1200&q=80",
        thumb: "https://images.unsplash.com/photo-1474511320723-9a56873867b5?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 13,
        title: "Savannah Majesty",
        category: "animals",
        desc: "A powerful male lion staring intensely across the open golden plains.",
        url: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=1200&q=80",
        thumb: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 16,
        title: "Berry Pancake Stack",
        category: "food",
        desc: "Fluffy golden pancakes loaded with fresh strawberries, blueberries, and drizzled honey.",
        url: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=1200&q=80",
        thumb: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 17,
        title: "Woodfired Margherita",
        category: "food",
        desc: "Fresh out of the oven pizza topped with rich tomato sauce, melted mozzarella, and basil.",
        url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80",
        thumb: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 18,
        title: "Barista Latte Art",
        category: "food",
        desc: "A perfectly crafted hot latte featuring an intricate rosette design in a ceramic cup.",
        url: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=1200&q=80",
        thumb: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=600&q=80"
    }
];

// --- Application State ---
let favorites = JSON.parse(localStorage.getItem('auraGalleryFavorites')) || [];
let activeCategory = 'all';
let searchQuery = '';
let isFavoritesOnly = false;
let currentFilteredList = [];
let currentLightboxIndex = 0;

// Slideshow state
let slideshowInterval = null;
const SLIDESHOW_DURATION = 3500; // 3.5 seconds

// --- DOM Element References ---
const globalLoader = document.getElementById('global-loader');
const galleryGrid = document.getElementById('gallery-grid');
const noResultsAlert = document.getElementById('no-results-alert');
const searchBar = document.getElementById('search-bar');
const filterBtns = document.querySelectorAll('.filter-btn');
const toggleFavoritesViewBtn = document.getElementById('toggle-favorites-view');
const favBadge = document.getElementById('fav-badge');
const toggleThemeBtn = document.getElementById('toggle-theme');

// Lightbox elements
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCounter = document.getElementById('lightbox-counter');
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxDesc = document.getElementById('lightbox-desc');
const lightboxCloseBtn = document.getElementById('lightbox-close');
const lightboxPrevBtn = document.getElementById('lightbox-prev');
const lightboxNextBtn = document.getElementById('lightbox-next');
const lightboxFavoriteBtn = document.getElementById('lightbox-favorite');
const lightboxDownloadBtn = document.getElementById('lightbox-download');
const lightboxFullscreenBtn = document.getElementById('lightbox-fullscreen');
const lightboxSlideshowBtn = document.getElementById('lightbox-slideshow');
const slideshowProgress = document.getElementById('slideshow-progress');

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    // 1. Initial Render
    filterAndRenderGallery();
    updateFavoritesBadge();
    initTheme();

    // 2. Hide global loading spinner once resource assets and scripts load fully
    const hideLoader = () => {
        globalLoader.style.opacity = '0';
        setTimeout(() => {
            globalLoader.style.display = 'none';
        }, 500);
    };

    if (document.readyState === 'complete') {
        hideLoader();
    } else {
        window.addEventListener('load', hideLoader);
    }

    // Fallback: hide loader if window load doesn't trigger in 2.5s
    setTimeout(() => {
        if (globalLoader.style.display !== 'none') {
            hideLoader();
        }
    }, 2500);

    // 3. Event Listeners setup
    setupEventListeners();
});

// --- Theme Management ---
function initTheme() {
    const savedTheme = localStorage.getItem('auraGalleryTheme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('auraGalleryTheme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const icon = toggleThemeBtn.querySelector('i');
    if (theme === 'dark') {
        icon.className = 'fa-solid fa-sun';
        toggleThemeBtn.title = "Switch to Light Theme";
    } else {
        icon.className = 'fa-solid fa-moon';
        toggleThemeBtn.title = "Switch to Dark Theme";
    }
}

// --- Favorites Management ---
function toggleFavorite(id) {
    const numericId = parseInt(id);
    if (favorites.includes(numericId)) {
        favorites = favorites.filter(favId => favId !== numericId);
    } else {
        favorites.push(numericId);
    }
    localStorage.setItem('auraGalleryFavorites', JSON.stringify(favorites));
    updateFavoritesBadge();
    
    // Update favorite button icons on the grid and lightbox instantly
    const gridBtns = document.querySelectorAll(`.fav-btn[data-id="${numericId}"]`);
    gridBtns.forEach(btn => {
        const icon = btn.querySelector('i');
        if (favorites.includes(numericId)) {
            btn.classList.add('active');
            icon.className = 'fa-solid fa-heart';
        } else {
            btn.classList.remove('active');
            icon.className = 'fa-regular fa-heart';
        }
    });

    // If favorites-only mode is active and we unfavorited an item, remove it from list
    if (isFavoritesOnly) {
        filterAndRenderGallery();
        
        // If lightbox is currently open, adjust the index or close it
        if (lightbox.classList.contains('active')) {
            if (currentFilteredList.length === 0) {
                closeLightbox();
            } else {
                if (currentLightboxIndex >= currentFilteredList.length) {
                    currentLightboxIndex = 0;
                }
                renderLightboxContent();
            }
        }
    }
}

function updateFavoritesBadge() {
    const count = favorites.length;
    if (count > 0) {
        favBadge.textContent = count;
        favBadge.style.display = 'flex';
    } else {
        favBadge.style.display = 'none';
    }
}

// --- Gallery Rendering & Filtering ---
function filterAndRenderGallery() {
    // Filter by Category, Search Query, and Favorites Mode
    currentFilteredList = GALLERY_DATA.filter(item => {
        const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
        const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              item.desc.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesFavorites = !isFavoritesOnly || favorites.includes(item.id);
        
        return matchesCategory && matchesSearch && matchesFavorites;
    });

    // Render Items
    renderGrid(currentFilteredList);
}

function renderGrid(items) {
    galleryGrid.innerHTML = '';
    
    if (items.length === 0) {
        noResultsAlert.classList.add('visible');
        return;
    } else {
        noResultsAlert.classList.remove('visible');
    }

    items.forEach((item, index) => {
        const isFav = favorites.includes(item.id);
        const card = document.createElement('article');
        card.className = 'gallery-item';
        card.setAttribute('aria-label', `Gallery image: ${item.title}`);
        card.setAttribute('tabindex', '0');

        card.innerHTML = `
            <div class="image-container">
                <div class="image-spinner" id="spinner-${item.id}"></div>
                <img src="${item.thumb}" 
                     alt="${item.title}" 
                     class="gallery-image" 
                     loading="lazy" 
                     data-id="${item.id}"
                     onload="onImageLoaded(${item.id})">
                
                <div class="item-actions">
                    <button class="grid-action-btn fav-btn ${isFav ? 'active' : ''}" 
                            data-id="${item.id}" 
                            title="${isFav ? 'Remove from Favorites' : 'Add to Favorites'}"
                            aria-label="${isFav ? 'Remove from Favorites' : 'Add to Favorites'}">
                        <i class="${isFav ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
                    </button>
                    <button class="grid-action-btn dl-btn" 
                            data-url="${item.url}" 
                            data-title="${item.title}"
                            title="Download Image"
                            aria-label="Download Image">
                        <i class="fa-solid fa-download"></i>
                    </button>
                </div>

                <div class="item-overlay">
                    <div class="item-details">
                        <div class="item-category">${item.category}</div>
                        <h3 class="item-title">${item.title}</h3>
                        <p class="item-desc">${item.desc}</p>
                    </div>
                </div>
            </div>
        `;

        // Launch lightbox when card is clicked (excluding actions)
        card.addEventListener('click', (e) => {
            if (e.target.closest('.item-actions')) return;
            openLightbox(index);
        });

        // Accessible Keyboard Entry (Enter / Space key)
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openLightbox(index);
            }
        });

        galleryGrid.appendChild(card);
        
        // Stagger fade-in animation
        setTimeout(() => {
            card.classList.add('show');
        }, index * 40);
    });
}

// Fade in image when lazy-load triggers and finishes downloading
window.onImageLoaded = function(id) {
    const spinner = document.getElementById(`spinner-${id}`);
    const img = document.querySelector(`.gallery-image[data-id="${id}"]`);
    if (spinner) spinner.style.opacity = '0';
    if (img) {
        img.classList.add('loaded');
        setTimeout(() => {
            if (spinner) spinner.style.display = 'none';
        }, 300);
    }
};

// --- Event Listeners Setup ---
function setupEventListeners() {
    // Search input handler (Debounced for optimization)
    let searchTimeout;
    searchBar.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            searchQuery = e.target.value;
            filterAndRenderGallery();
        }, 200);
    });

    // Category click handler
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeCategory = btn.getAttribute('data-category');
            filterAndRenderGallery();
        });
    });

    // Favorites view filter toggle
    toggleFavoritesViewBtn.addEventListener('click', () => {
        isFavoritesOnly = !isFavoritesOnly;
        if (isFavoritesOnly) {
            toggleFavoritesViewBtn.classList.add('btn-icon-active');
            toggleFavoritesViewBtn.querySelector('i').className = 'fa-solid fa-heart';
        } else {
            toggleFavoritesViewBtn.classList.remove('btn-icon-active');
            toggleFavoritesViewBtn.querySelector('i').className = 'fa-regular fa-heart';
        }
        filterAndRenderGallery();
    });

    // Theme Toggle
    toggleThemeBtn.addEventListener('click', toggleTheme);

    // Event Delegation for action buttons inside grid cards
    galleryGrid.addEventListener('click', (e) => {
        const favBtn = e.target.closest('.fav-btn');
        const dlBtn = e.target.closest('.dl-btn');

        if (favBtn) {
            const id = favBtn.getAttribute('data-id');
            toggleFavorite(id);
        }

        if (dlBtn) {
            const url = dlBtn.getAttribute('data-url');
            const title = dlBtn.getAttribute('data-title');
            triggerDownload(url, title, dlBtn);
        }
    });

    // Lightbox Controls
    lightboxCloseBtn.addEventListener('click', closeLightbox);
    lightboxPrevBtn.addEventListener('click', navigatePrev);
    lightboxNextBtn.addEventListener('click', navigateNext);
    
    lightboxFavoriteBtn.addEventListener('click', () => {
        const activeItem = currentFilteredList[currentLightboxIndex];
        toggleFavorite(activeItem.id);
        updateLightboxFavoriteButton(activeItem.id);
    });

    lightboxDownloadBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const activeItem = currentFilteredList[currentLightboxIndex];
        triggerDownload(activeItem.url, activeItem.title, lightboxDownloadBtn);
    });

    lightboxFullscreenBtn.addEventListener('click', toggleFullscreen);
    lightboxSlideshowBtn.addEventListener('click', toggleSlideshow);

    // Keyboard Navigation Setup
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;

        if (e.key === 'Escape') {
            if (document.fullscreenElement) {
                document.exitFullscreen().catch(err => console.log(err));
            } else {
                closeLightbox();
            }
        } else if (e.key === 'ArrowLeft') {
            navigatePrev();
        } else if (e.key === 'ArrowRight') {
            navigateNext();
        } else if (e.key === ' ' || e.key.toLowerCase() === 'p') {
            // Ignore spacebar if focused on buttons to prevent double-activation
            if (e.key === ' ' && e.target.tagName === 'BUTTON') {
                return;
            }
            e.preventDefault(); // Prevent scrolling down on spacebar
            toggleSlideshow();
        }
    });
}

// --- Lightbox Functions ---
function openLightbox(index) {
    currentLightboxIndex = index;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden'; // Disable page scrolling
    renderLightboxContent();
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = ''; // Enable page scrolling
    stopSlideshow();
    
    // Exit Fullscreen if active
    if (document.fullscreenElement) {
        document.exitFullscreen().catch(err => console.log(err));
    }
}

function renderLightboxContent() {
    const item = currentFilteredList[currentLightboxIndex];
    if (!item) return;

    // Reset image load transitions
    lightboxImg.classList.remove('loaded');
    lightboxImg.src = item.url;
    lightboxImg.alt = item.title;
    
    lightboxImg.onload = () => {
        lightboxImg.classList.add('loaded');
    };

    // Metadata update
    lightboxTitle.textContent = item.title;
    lightboxDesc.textContent = item.desc;
    lightboxCounter.textContent = `Image ${currentLightboxIndex + 1} of ${currentFilteredList.length}`;

    // Update buttons states
    updateLightboxFavoriteButton(item.id);
    
    // Manage Arrow visibility if single image
    if (currentFilteredList.length <= 1) {
        lightboxPrevBtn.style.display = 'none';
        lightboxNextBtn.style.display = 'none';
    } else {
        lightboxPrevBtn.style.display = 'flex';
        lightboxNextBtn.style.display = 'flex';
    }

    // Reset/advance slideshow progress transition if slideshow is active
    if (slideshowInterval) {
        resetSlideshowProgress();
    }
}

function updateLightboxFavoriteButton(id) {
    const isFav = favorites.includes(id);
    const icon = lightboxFavoriteBtn.querySelector('i');
    if (isFav) {
        lightboxFavoriteBtn.classList.add('active');
        icon.className = 'fa-solid fa-heart';
        lightboxFavoriteBtn.title = "Remove from Favorites";
    } else {
        lightboxFavoriteBtn.classList.remove('active');
        icon.className = 'fa-regular fa-heart';
        lightboxFavoriteBtn.title = "Save to Favorites";
    }
}

function navigateNext() {
    if (currentFilteredList.length === 0) return;
    currentLightboxIndex = (currentLightboxIndex + 1) % currentFilteredList.length;
    renderLightboxContent();
}

function navigatePrev() {
    if (currentFilteredList.length === 0) return;
    currentLightboxIndex = (currentLightboxIndex - 1 + currentFilteredList.length) % currentFilteredList.length;
    renderLightboxContent();
}

// --- Advanced Lightbox Features ---

// Slideshow Autoplay Engine
function toggleSlideshow() {
    const playIcon = lightboxSlideshowBtn.querySelector('i');
    
    if (slideshowInterval) {
        stopSlideshow();
    } else {
        // Start Slideshow
        lightboxSlideshowBtn.classList.add('active-slideshow');
        playIcon.className = 'fa-solid fa-pause';
        lightboxSlideshowBtn.title = "Pause Slideshow";
        
        resetSlideshowProgress();
        slideshowInterval = setInterval(() => {
            navigateNext();
        }, SLIDESHOW_DURATION);
    }
}

function stopSlideshow() {
    if (slideshowInterval) {
        clearInterval(slideshowInterval);
        slideshowInterval = null;
    }
    lightboxSlideshowBtn.classList.remove('active-slideshow');
    lightboxSlideshowBtn.querySelector('i').className = 'fa-solid fa-play';
    lightboxSlideshowBtn.title = "Play Slideshow (Auto Rotation)";
    slideshowProgress.style.transition = 'none';
    slideshowProgress.style.width = '0%';
}

function resetSlideshowProgress() {
    // Reset width and animation
    slideshowProgress.style.transition = 'none';
    slideshowProgress.style.width = '0%';
    
    // Force browser reflow to register the reset
    slideshowProgress.offsetHeight;
    
    // Begin 3.5s smooth scale transitions
    slideshowProgress.style.transition = `width ${SLIDESHOW_DURATION}ms linear`;
    slideshowProgress.style.width = '100%';
}

// Fullscreen API Helper
function toggleFullscreen() {
    const fsIcon = lightboxFullscreenBtn.querySelector('i');
    
    if (!document.fullscreenElement) {
        lightbox.requestFullscreen()
            .then(() => {
                fsIcon.className = 'fa-solid fa-minimize';
                lightboxFullscreenBtn.title = "Exit Fullscreen";
            })
            .catch(err => {
                console.error(`Error attempting to enable fullscreen: ${err.message}`);
            });
    } else {
        document.exitFullscreen()
            .then(() => {
                fsIcon.className = 'fa-solid fa-expand';
                lightboxFullscreenBtn.title = "Toggle Fullscreen";
            });
    }
}

// Cross-origin safe Image Downloader
async function triggerDownload(url, title, triggerBtn) {
    const originalContent = triggerBtn.innerHTML;
    triggerBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i>';
    triggerBtn.style.pointerEvents = 'none';

    try {
        const response = await fetch(url, { mode: 'cors' });
        if (!response.ok) throw new Error('Response failure');
        
        const blob = await response.blob();
        const blobUrl = URL.createObjectURL(blob);
        
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = `${title.toLowerCase().replace(/\s+/g, '-')}.jpg`;
        document.body.appendChild(link);
        link.click();
        
        document.body.removeChild(link);
        URL.revokeObjectURL(blobUrl);
    } catch (err) {
        console.warn('CORS or Network error preventing download, falling back to direct tab opening.', err);
        // Fallback: Open in new tab
        window.open(url, '_blank');
    } finally {
        triggerBtn.innerHTML = originalContent;
        triggerBtn.style.pointerEvents = 'auto';
    }
}
