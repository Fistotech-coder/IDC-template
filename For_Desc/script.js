const navToggle = document.getElementById('navToggle');
const tocNav = document.getElementById('tocNav');
const navOverlay = document.getElementById('navOverlay');
function openMenu() {
    navToggle.classList.add('open');
    tocNav.classList.add('show');
    navOverlay.classList.add('show');
    navToggle.setAttribute('aria-expanded', 'true');
}
function closeMenu() {
    navToggle.classList.remove('open');
    tocNav.classList.remove('show');
    navOverlay.classList.remove('show');
    navToggle.setAttribute('aria-expanded', 'false');
}
navToggle.addEventListener('click', function () {
    if (tocNav.classList.contains('show')) closeMenu();
    else openMenu();
});
navOverlay.addEventListener('click', closeMenu);
document.querySelectorAll('.toc-list a').forEach(link => {
    link.addEventListener('click', closeMenu);
});
// Keyboard: ESC to close
document.addEventListener('keydown', function (e) {
    if (e.key === "Escape") closeMenu();
});


// SHARE BUTTON LOGIC
// const shareBtn = document.getElementById('shareBtn');
// const shareMenu = document.getElementById('shareMenu');
// const copyLinkBtn = document.getElementById('copyLinkBtn');
// const copiedMsg = document.getElementById('copiedMsg');
// const shareInput = document.getElementById('shareInput');

// shareInput.value = window.location.href;

// shareBtn.addEventListener('click', function (e) {
//     e.stopPropagation();
//     const wasOpen = shareMenu.classList.contains('show');
//     document.querySelectorAll('.share-menu.show').forEach(el => el.classList.remove('show'));
//     if (!wasOpen) {
//         shareMenu.classList.add('show');
//         shareMenu.setAttribute('aria-hidden', 'false');
//         try {
//             shareInput.value = window.top.location.href;
//         } catch (e) {
//             // fallback to current window location if cross-origin blocked
//             shareInput.value = window.location.href;
//         }
//         setTimeout(() => shareInput.select(), 90);
//     } else {
//         shareMenu.classList.remove('show');
//         shareMenu.setAttribute('aria-hidden', 'true');
//     }
// });
// copyLinkBtn.addEventListener('click', function () {
//     navigator.clipboard.writeText(shareInput.value).then(function () {
//         copiedMsg.classList.add('show');
//         setTimeout(() => copiedMsg.classList.remove('show'), 1200);
//     });
//     shareInput.select();
// });

    // hide share menu on body/overlay click or Esc
    document.addEventListener('click', e => {
        if (shareMenu && !shareMenu.contains(e.target) && !shareBtn.contains(e.target))
            shareMenu.classList.remove('show');
    });
    document.addEventListener('keydown', e => {
        if (e.key === "Escape" && shareMenu) shareMenu.classList.remove('show');
    });


// window.addEventListener('load', function () {
//     const bgmAudio = document.getElementById('bgmAudio');
//     bgmAudio.volume = 0.15;
//     const bgmButton = document.getElementById('bgmButton');
//     let musicOn = true;

//     function toggleMusic() {
//         if (musicOn) {
//             bgmAudio.pause();
//             bgmButton.textContent = '🎵 OFF';
//             bgmButton.classList.add('off');
//             musicOn = false;
//         } else {
//             bgmAudio.play().then(function () {
//                 bgmButton.textContent = '🎵 ON';
//                 bgmButton.classList.remove('off');
//                 musicOn = true;
//             }).catch(function (error) {
//                 console.log('Could not play music:', error);
//             });
//         }
//     }

//     bgmButton.onclick = toggleMusic;

//     setTimeout(function () {
//         bgmAudio.play().catch(function (error) {
//             musicOn = false;
//             bgmButton.textContent = '🎵 OFF';
//             bgmButton.classList.add('off');
//         });
//     }, 500);

//     const goToPage1 = document.getElementById("goToPage1");

//     goToPage1.addEventListener("click", function () {
//         if ($("#flipbook").turn) {
//             $("#flipbook").turn("page", 1);
//         }

//         const audioPath = goToPage1.dataset.audioPath;
//         if (audioPath) {
//             const audio = new Audio(audioPath);
//             audio.play();
//         }
//     });

//     //  document.getElementById("whatsappShareBtn").addEventListener("click", function () {
//     //   const pageUrl = document.getElementById("shareInput").value || window.location.href;
//     //   const whatsappUrl = "https://wa.me/?text=" + encodeURIComponent(pageUrl);
//     //   window.open(whatsappUrl, "_blank");
//     // });
// });








function updateActiveThumbnail(currentPage) {
    document.querySelectorAll('.tb-link').forEach(item => {
        const itemPage = parseInt(item.dataset.page);

        // Remove old active
        item.classList.remove('active');

        // Match if the item page equals the current flipbook page
        if (itemPage === currentPage) {
            item.classList.add('active');
        }
    });
}

// When clicking a thumbnail
document.querySelectorAll('.tb-link').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();

        const pageNumber = parseInt(this.dataset.page);
        const audioPath = this.dataset.audioPath;

        // Navigate to flipbook page
        if ($('#flipbook').turn) {
            $('#flipbook').turn('page', pageNumber);
        }

        // Update active thumbnail
        updateActiveThumbnail(pageNumber);

        // Play audio if available
        if (audioPath) {
            const audio = new Audio(audioPath);
            audio.play().catch(err => console.log('Audio play failed:', err));
        }

        closeMenu();
    });
});

// Detect page change automatically in flipbook
$('#flipbook').bind("turned", function(event, page) {
    updateActiveThumbnail(page);
});

// Run once on page load
document.addEventListener("DOMContentLoaded", () => {
    const firstPage = $('#flipbook').turn('page');
    updateActiveThumbnail(firstPage);
});






// ************************bottom thumnail code start ------------------------------------- -->
const navToggle1 = document.getElementById('navToggle1');
const tocNav1 = document.getElementById('tocNav1');
const navOverlay1 = document.getElementById('navOverlay1');
function openMenu1() {
    navToggle1.classList.add('open');
    tocNav1.classList.add('show');
    navOverlay1.classList.add('show');
    navToggle1.setAttribute('aria-expanded', 'true');
}1
function closeMenu1() {
    navToggle1.classList.remove('open');
    tocNav1.classList.remove('show');
    navOverlay1.classList.remove('show');
    navToggle1.setAttribute('aria-expanded', 'false');
}
navToggle1.addEventListener('click', function () {
    if (tocNav1.classList.contains('show')) closeMenu1();
    else openMenu1();
});
navOverlay1.addEventListener('click', closeMenu1);
document.querySelectorAll('.toc-list1 a').forEach(link => {
    link.addEventListener('click', closeMenu1);
});
// Keyboard: ESC to close
document.addEventListener('keydown', function (e) {
    if (e.key === "Escape") closeMenu1();
});




// // Set your current page number (dynamic)
// let currentPage = 4; // example: you are on page 4-5

// document.addEventListener("DOMContentLoaded", () => {

//     // Apply active based on current page
//     document.querySelectorAll(".tb-link").forEach(item => {
//         if (item.getAttribute("data-page") == currentPage) {
//             item.classList.add("active");
//         }
//     });

//     // On click update active thumbnail
//     document.querySelectorAll('.tb-link').forEach(item => {
//         item.addEventListener('click', function () {

//             // Remove previous active
//             document.querySelectorAll('.tb-link')
//                 .forEach(el => el.classList.remove('active'));

//             // Add active to clicked item
//             this.classList.add('active');

//             // Update currentPage variable
//             currentPage = this.getAttribute("data-page");
//         });
//     });
// });



// ************************bottom thumnail code end  ------------------------------------- -->





// ****************************share button navbar functionality start************************** 



 const shareBtn = document.getElementById('shareBtn');
        const shareModal = document.getElementById('shareModal');
        const shareOverlay = document.getElementById('shareOverlay');
        const closeBtn = document.getElementById('closeBtn');
        const shareInput = document.getElementById('shareInput');
        const copyBtn = document.getElementById('copyBtn');
        const copiedMsg = document.getElementById('copiedMsg');

        // Set link
        shareInput.value = window.location.href;

        // Open modal
        shareBtn.addEventListener('click', () => {
            shareModal.classList.remove('hidden');
            shareOverlay.classList.remove('hidden');
            shareInput.select();
        });

        // Close modal
        const closeModal = () => {
            shareModal.classList.add('hidden');
            shareOverlay.classList.add('hidden');
        };

        closeBtn.addEventListener('click', closeModal);
        shareOverlay.addEventListener('click', closeModal);

        // Copy link
        copyBtn.addEventListener('click', () => {
            navigator.clipboard.writeText(shareInput.value).then(() => {
                copiedMsg.classList.remove('hidden');
                setTimeout(() => copiedMsg.classList.add('hidden'), 1500);
            });
        });

        // Social share functions
        document.getElementById('whatsappBtn').addEventListener('click', () => {
            const url = encodeURIComponent(shareInput.value);
            window.open(`https://wa.me/?text=${url}`, '_blank');
        });

        document.getElementById('twitterBtn').addEventListener('click', () => {
            const url = encodeURIComponent(shareInput.value);
            window.open(`https://twitter.com/intent/tweet?url=${url}`, '_blank');
        });

        document.getElementById('facebookBtn').addEventListener('click', () => {
            const url = encodeURIComponent(shareInput.value);
            window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
        });

        // document.getElementById('gmailBtn').addEventListener('click', () => {
        //     const url = encodeURIComponent(shareInput.value);
        //     window.open(`mailto:?subject=Check this out&body=${url}`, '_blank');
        // });

        // document.getElementById('linkedinBtn').addEventListener('click', () => {
        //     const url = encodeURIComponent(shareInput.value);
        //     window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank');
        // });

        document.getElementById('instagramBtn').addEventListener('click', () => {
            alert('Instagram sharing requires the app. Copy the link and share it manually.');
        });

        // Close on Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeModal();
        });





        // ****************************share button navbar functionality end************************** 
window.addEventListener('load', function () {
    const bgmAudio = document.getElementById('bgmAudio');
    bgmAudio.volume = 0.15;

    const bgmButton = document.getElementById('bgmButton');
    const musicOnImg = document.getElementById('musicOnImg');
    const musicOffImg = document.getElementById('musicOffImg');

    let musicOn = true;

    function updateIcons() {
        if (musicOn) {
            musicOnImg.classList.remove("hidden");
            musicOffImg.classList.add("hidden");
        } else {
            musicOnImg.classList.add("hidden");
            musicOffImg.classList.remove("hidden");
        }
    }

    function toggleMusic() {
        if (musicOn) {
            bgmAudio.pause();
            musicOn = false;
        } else {
            bgmAudio.play().catch(function (error) {
                console.log('Could not play music:', error);
                return;
            });
            musicOn = true;
        }

        updateIcons();
    }

    bgmButton.onclick = toggleMusic;

    // Auto play after load
    setTimeout(function () {
        bgmAudio.play().catch(function () {
            musicOn = false;
        });
        updateIcons();
    }, 500);
});



// *********************home button start**************
    const goToPage1 = document.getElementById("goToPage1");

    goToPage1.addEventListener("click", function () {
        if ($("#flipbook").turn) {
            $("#flipbook").turn("page", 1);
        }

        const audioPath = goToPage1.dataset.audioPath;
        if (audioPath) {
            const audio = new Audio(audioPath);
            audio.play();
        }
    });


    // *********************home button end**************




$('#flipbook').bind('turned', function (event, page, view) {

  // ✅ UPDATE PAGE COUNTER WITH LAST PAGE FIX
  const totalPages = $('#flipbook').turn('pages');
  const pageNoElement = document.getElementById('page-no');
  
  if (pageNoElement) {
      if (page === 1) {
          // First page (cover)
          pageNoElement.textContent = `1 / ${totalPages}`;
      } else if (page === totalPages) {
          // Last page (back cover) - show single number
          pageNoElement.textContent = `${totalPages} / ${totalPages}`;
      } else if (page % 2 === 0) {
          // Even page - show as spread
          pageNoElement.textContent = `${page}-${page + 1} / ${totalPages}`;
      } else {
          // Odd page - show as spread
          pageNoElement.textContent = `${page - 1}-${page} / ${totalPages}`;
      }
  }
  
  // Update active thumbnail (your existing code)
  updateActiveThumbnail(page);
});






// *****************************search icon code*******************************

// ==================== SEARCH MODAL FUNCTIONALITY ====================

// ✅ SEARCH MODAL - CLICK OUTSIDE TO CLOSE
const searchIcon = document.querySelector('img[alt="search-icon"]');
const searchModal = document.getElementById('searchModal');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
const closeSearchModal = document.getElementById('closeSearchModal');

// Define your pages with search keywords
const pages = [
    { page: 1, title: "Cover Page", keywords: ["cover", "front", "home", "title"] },
    { page: 2, title: "Introduction", keywords: ["intro", "introduction", "about"] },
    { page: 4, title: "Chapter 1", keywords: ["chapter 1", "getting started"] },
    { page: 6, title: "Chapter 2", keywords: ["chapter 2", "features"] },
    { page: 8, title: "Chapter 3", keywords: ["chapter 3", "examples"] },
    { page: 10, title: "Conclusion", keywords: ["conclusion", "end", "summary"] },
];

// ✅ CLOSE SEARCH FUNCTION
const closeSearch = () => {
    searchModal.classList.add('hidden');
    searchInput.value = '';
};

// ✅ OPEN SEARCH MODAL
if (searchIcon) {
    searchIcon.addEventListener('click', (e) => {
        e.stopPropagation();
        searchModal.classList.remove('hidden');
        searchInput.focus();
        searchInput.value = '';
        searchResults.innerHTML = '<p class="text-gray-500 text-center">Type to search pages...</p>';
    });
}

// ✅ CLOSE BUTTON CLICK
if (closeSearchModal) {
    closeSearchModal.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        closeSearch();
    });
}

// ✅ CLICK ANYWHERE OUTSIDE MODAL TO CLOSE - THIS IS THE KEY!
document.addEventListener('click', (e) => {
    // Check if click is outside the search modal AND the search icon
    const isClickInsideModal = searchModal.contains(e.target);
    const isClickOnIcon = searchIcon && searchIcon.contains(e.target);
    
    // If click is outside modal and not on the search icon, close it
    if (!isClickInsideModal && !isClickOnIcon && !searchModal.classList.contains('hidden')) {
        closeSearch();
    }
});

// ✅ SEARCH INPUT - TYPE TO FILTER
if (searchInput) {
    searchInput.addEventListener('input', function() {
        const query = this.value.toLowerCase().trim();
        
        if (!query) {
            searchResults.innerHTML = '<p class="text-gray-500 text-center">Type to search pages...</p>';
            return;
        }

        const filtered = pages.filter(page => 
            page.title.toLowerCase().includes(query) ||
            page.keywords.some(kw => kw.toLowerCase().includes(query))
        );

        if (filtered.length === 0) {
            searchResults.innerHTML = '<p class="text-gray-500 text-center">No results found</p>';
            return;
        }

        searchResults.innerHTML = filtered.map(page => `
            <div class="search-result-item p-3 hover:bg-gray-700 cursor-pointer border-b" data-page="${page.page}">
                <div class="text-white font-semibold">${page.title}</div>
                <div class="text-gray-400 text-sm">Page ${page.page}</div>
            </div>
        `).join('');

        // Click on result to go to page
        document.querySelectorAll('.search-result-item').forEach(item => {
            item.addEventListener('click', () => {
                const pageNum = parseInt(item.dataset.page);
                if ($('#flipbook').turn) {
                    $('#flipbook').turn('page', pageNum);
                }
                closeSearch();
            });
        });
    });

    // Enter key to search
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const firstResult = document.querySelector('.search-result-item');
            if (firstResult) firstResult.click();
        }
    });
}

// ✅ ESC KEY TO CLOSE
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !searchModal.classList.contains('hidden')) {
        closeSearch();
    }
});

// ✅ PREVENT CLICK INSIDE MODAL FROM CLOSING IT
searchModal.addEventListener('click', (e) => {
    e.stopPropagation();
});
// *****************************search icon code end*******************************



// *********************************zoom in zoom out button start ********************************** */


// ==================== ZOOM CONTROL FUNCTIONALITY ====================

const zoomInBtn = document.getElementById('zoomInBtn');
const zoomOutBtn = document.getElementById('zoomOutBtn');
const zoomSlider = document.getElementById('zoomSlider');
const zoomPercentage = document.getElementById('zoomPercentage');
const flipbookContainer = document.getElementById('flipbook');

let currentZoom = 100;

// Apply zoom to flipbook
function applyZoom(zoomLevel) {
    currentZoom = zoomLevel;
    const scale = zoomLevel / 100;
    
    if (flipbookContainer) {
        flipbookContainer.style.transform = `scale(${scale})`;
        flipbookContainer.style.transformOrigin = 'center center';
    }
    
    // Update display
    zoomPercentage.textContent = `${zoomLevel}%`;
    zoomSlider.value = zoomLevel;
}

// Zoom In
zoomInBtn.addEventListener('click', function() {
    if (currentZoom < 150) {
        currentZoom += 10;
        applyZoom(currentZoom);
    }
});

// Zoom Out
zoomOutBtn.addEventListener('click', function() {
    if (currentZoom > 50) {
        currentZoom -= 10;
        applyZoom(currentZoom);
    }
});

// Slider Change
zoomSlider.addEventListener('input', function() {
    applyZoom(parseInt(this.value));
});

// Mouse Wheel Zoom (Optional - hold Ctrl/Cmd + scroll)
document.addEventListener('wheel', function(e) {
    if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        
        if (e.deltaY < 0) {
            // Scroll up - zoom in
            if (currentZoom < 150) {
                currentZoom += 5;
                applyZoom(currentZoom);
            }
        } else {
            // Scroll down - zoom out
            if (currentZoom > 50) {
                currentZoom -= 5;
                applyZoom(currentZoom);
            }
        }
    }
}, { passive: false });

// Keyboard Shortcuts (Optional)
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + Plus for zoom in
    if ((e.ctrlKey || e.metaKey) && (e.key === '+' || e.key === '=')) {
        e.preventDefault();
        if (currentZoom < 150) {
            currentZoom += 10;
            applyZoom(currentZoom);
        }
    }
    
    // Ctrl/Cmd + Minus for zoom out
    if ((e.ctrlKey || e.metaKey) && e.key === '-') {
        e.preventDefault();
        if (currentZoom > 50) {
            currentZoom -= 10;
            applyZoom(currentZoom);
        }
    }
    
    // Ctrl/Cmd + 0 to reset zoom
    if ((e.ctrlKey || e.metaKey) && e.key === '0') {
        e.preventDefault();
        applyZoom(100);
    }
});

// Initialize
applyZoom(100);


// ********************************zoom in zoom out button end ********************************** */


// *************************************autoplay flipbook code start************************************ */

// ==================== AUTO PLAY WITH CONTINUOUS SMOOTH TIMELINE ====================
const autoPlayBtn = document.getElementById('autoPlayBtn');
const playIcon = document.getElementById('playIcon');
const pauseIcon = document.getElementById('pauseIcon');
const autoPlayProgressFill = document.getElementById('autoPlayProgressFill');
const autoPlayThumb = document.getElementById('autoPlayThumb');
const progressContainer = document.querySelector('.autoplay-progress-container');

let isAutoPlaying = false;
let progressInterval = null;
let currentProgress = 0;
const pageWaitTime = 2000;
let totalPages = 0;
let startTime = 0;
let elapsedTime = 0;
let pausedTime = 0;
let isDragging = false;

// Initialize
$(document).ready(function() {
    totalPages = $('#flipbook').turn ? $('#flipbook').turn('pages') : 12;
    const currentPage = $('#flipbook').turn('page') || 1;
    currentProgress = ((currentPage - 1) / totalPages) * 100;
    updateProgressBar(currentProgress);
});

// Update progress bar and thumb position
function updateProgressBar(percentage) {
    const clampedPercentage = Math.min(Math.max(percentage, 0), 100);
    autoPlayProgressFill.style.width = `${clampedPercentage}%`;
    autoPlayThumb.style.left = `${clampedPercentage}%`;
}

// Smooth progress animation
function animateProgress() {
    if (isDragging) return; // Don't update if user is dragging
    
    const currentTime = Date.now();
    elapsedTime = pausedTime + (currentTime - startTime);
    
    const totalDuration = totalPages * pageWaitTime;
    currentProgress = (elapsedTime / totalDuration) * 100;
    
    updateProgressBar(currentProgress);
    
    const targetPage = Math.min(Math.floor(elapsedTime / pageWaitTime) + 1, totalPages);
    const currentPage = $('#flipbook').turn('page');
    
    if (targetPage !== currentPage && targetPage <= totalPages) {
        $('#flipbook').turn('page', targetPage);
    }
    
    if (currentProgress >= 100 || targetPage >= totalPages) {
        stopAutoPlay();
    }
}

// Start auto play
function startAutoPlay() {
    isAutoPlaying = true;
    autoPlayBtn.classList.add('playing');
    playIcon.classList.add('hidden');
    pauseIcon.classList.remove('hidden');
    
    const currentPage = $('#flipbook').turn('page') || 1;
    startTime = Date.now();
    pausedTime = (currentPage - 1) * pageWaitTime;
    
    progressInterval = setInterval(animateProgress, 16);
}

// Stop auto play
function stopAutoPlay() {
    isAutoPlaying = false;
    autoPlayBtn.classList.remove('playing');
    playIcon.classList.remove('hidden');
    pauseIcon.classList.add('hidden');
    
    if (progressInterval) {
        clearInterval(progressInterval);
        progressInterval = null;
    }
    
    pausedTime = elapsedTime;
}

// Toggle auto play
autoPlayBtn.addEventListener('click', function() {
    if (isAutoPlaying) {
        stopAutoPlay();
    } else {
        startAutoPlay();
    }
});

// ✅ DRAGGABLE THUMB FUNCTIONALITY
let startDragX = 0;

autoPlayThumb.addEventListener('mousedown', function(e) {
    isDragging = true;
    startDragX = e.clientX;
    if (isAutoPlaying) stopAutoPlay();
    e.preventDefault();
});

document.addEventListener('mousemove', function(e) {
    if (!isDragging) return;
    
    const containerRect = progressContainer.getBoundingClientRect();
    const offsetX = e.clientX - containerRect.left;
    const percentage = (offsetX / containerRect.width) * 100;
    
    currentProgress = Math.min(Math.max(percentage, 0), 100);
    updateProgressBar(currentProgress);
    
    // Update page based on progress
    const targetPage = Math.max(1, Math.ceil((currentProgress / 100) * totalPages));
    if ($('#flipbook').turn) {
        $('#flipbook').turn('page', targetPage);
    }
});

document.addEventListener('mouseup', function() {
    if (isDragging) {
        isDragging = false;
        pausedTime = (currentProgress / 100) * totalPages * pageWaitTime;
        elapsedTime = pausedTime;
    }
});

// Click on progress bar to jump
progressContainer.addEventListener('click', function(e) {
    if (isDragging) return;
    
    const rect = this.getBoundingClientRect();
    const offsetX = e.clientX - rect.left;
    const percentage = (offsetX / rect.width) * 100;
    
    currentProgress = Math.min(Math.max(percentage, 0), 100);
    updateProgressBar(currentProgress);
    
    const targetPage = Math.max(1, Math.ceil((currentProgress / 100) * totalPages));
    if ($('#flipbook').turn) {
        $('#flipbook').turn('page', targetPage);
    }
    
    pausedTime = (currentProgress / 100) * totalPages * pageWaitTime;
    elapsedTime = pausedTime;
    
    if (isAutoPlaying) {
        stopAutoPlay();
    }
});

// Update on page turn
$('#flipbook').bind('turned', function(event, page) {
    const totalPagesCount = $('#flipbook').turn('pages');
    const pageNoElement = document.getElementById('page-no');
    
    if (pageNoElement) {
        if (page === 1) {
            pageNoElement.textContent = `1 / ${totalPagesCount}`;
        } else if (page === totalPagesCount) {
            pageNoElement.textContent = `${totalPagesCount} / ${totalPagesCount}`;
        } else if (page % 2 === 0) {
            pageNoElement.textContent = `${page}-${page + 1} / ${totalPagesCount}`;
        } else {
            pageNoElement.textContent = `${page - 1}-${page} / ${totalPagesCount}`;
        }
    }
    
    updateActiveThumbnail(page);
    
    if (!isAutoPlaying && !isDragging) {
        currentProgress = ((page - 1) / totalPages) * 100;
        elapsedTime = (page - 1) * pageWaitTime;
        pausedTime = elapsedTime;
        updateProgressBar(currentProgress);
    }
});

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    if (e.code === 'Space' && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        if (isAutoPlaying) {
            stopAutoPlay();
        } else {
            startAutoPlay();
        }
    }
    
    if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && isAutoPlaying) {
        stopAutoPlay();
    }
});

// Initialize
updateProgressBar(0);

// */*************************************autoplay flipbook code end************************************ */