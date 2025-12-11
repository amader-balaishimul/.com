// বালাইশিমুল ইউনিয়ন - JavaScript Functions

// Show/Hide Sections
function showSection(sectionName) {
    // Hide all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.remove('active');
        // Close any open sub-options grids when switching sections
        section.querySelectorAll('.sub-options-grid').forEach(subGrid => {
            subGrid.style.display = 'none';
            // Update button text back to original text
            const parentItem = subGrid.closest('.gallery-item');
            if (parentItem && parentItem.dataset.closedText) {
                parentItem.innerHTML = parentItem.dataset.closedText;
                delete parentItem.dataset.closedText;
            } else {
                const btn = subGrid.previousElementSibling;
                if (btn && btn.classList.contains('btn')) {
                    btn.textContent = btn.dataset.closedText || 'সাব-অপশন দেখুন';
                }
            }
        });
    });

    // Hide home section
    const homeSection = document.getElementById('home-section');
    if (homeSection) {
        homeSection.style.display = 'none';
    }

    // Hide quick nav on other pages
    const quickNav = document.querySelector('.quick-nav');
    if (quickNav) {
        quickNav.style.display = 'none';
    }

    // Show home page
    if (sectionName === 'home') {
        if (homeSection) {
            homeSection.style.display = 'block';
        }
        if (quickNav) {
            quickNav.style.display = 'block';
        }
    } else {
        // Show selected section
        const targetSection = document.getElementById(sectionName);
        if (targetSection) {
            targetSection.classList.add('active');
        }
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Close mobile menu if open
    const navLinks = document.getElementById('navLinks');
    if (navLinks) {
        navLinks.classList.remove('active');
    }
}

// Toggle Mobile Menu
function toggleMobileMenu() {
    const navLinks = document.getElementById('navLinks');
    if (navLinks) {
        navLinks.classList.toggle('active');
    }
}

// Toggle Dark/Light Theme
function toggleTheme() {
    const body = document.body;
    const themeToggle = document.querySelector('.theme-toggle');
    
    body.classList.toggle('dark-mode');
    
    // Change icon
    if (body.classList.contains('dark-mode')) {
        themeToggle.textContent = '☀️';
    } else {
        themeToggle.textContent = '🌙';
    }
    
    // Save preference to localStorage
    const isDark = body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDark);
}

// Sub-Options Toggle Function (সংশোধিত)
function toggleSubOptions(element, event) { // event প্যারামিটার যোগ করা হয়েছে
    if (event) {
        event.preventDefault(); 
        event.stopPropagation(); 
    }
    
    let subOptionsGrid;
    let buttonElement = element; 

    // আপনার গ্যালারি আইটেমের জন্য, sub-options-grid হলো ক্লিক করা আইটেমের সরাসরি শিশু
    if (element.classList.contains('gallery-item')) {
        subOptionsGrid = element.querySelector('.sub-options-grid');
    } else {
        // অন্যান্য কার্ডের জন্য, এটি পরের উপাদান হতে পারে
        subOptionsGrid = element.nextElementSibling;
    }
    
    if (!subOptionsGrid || !subOptionsGrid.classList.contains('sub-options-grid')) {
        return;
    }

    const isCurrentlyOpen = subOptionsGrid.style.display === 'grid';
    
    // অন্যান্য সাব-অপশন গ্রিড বন্ধ করা
    const parentSection = element.closest('.section');
    if (parentSection) {
        parentSection.querySelectorAll('.sub-options-grid').forEach(grid => {
            if (grid !== subOptionsGrid) {
                grid.style.display = 'none';
                
                // বন্ধ হওয়া আইটেমের টেক্সট রিসেট
                const mainGalleryItem = grid.closest('.gallery-item');
                if (mainGalleryItem && mainGalleryItem.dataset.closedText) {
                    mainGalleryItem.innerHTML = mainGalleryItem.dataset.closedText;
                    delete mainGalleryItem.dataset.closedText; 
                }
            }
        });
    }

    // বর্তমান আইটেমটি টগল করুন
    if (isCurrentlyOpen) {
        subOptionsGrid.style.display = 'none';
        
        // বাটন/আইটেমের টেক্সট রিসেট
        if (buttonElement.dataset.closedText) {
             buttonElement.innerHTML = buttonElement.dataset.closedText;
             delete buttonElement.dataset.closedText;
        }
    } else {
        subOptionsGrid.style.display = 'grid';
        
        // আসল টেক্সট সেভ করুন ও টেক্সট পরিবর্তন করুন
        if (!buttonElement.dataset.closedText) {
            buttonElement.dataset.closedText = buttonElement.innerHTML; 
        }

        // HTML টেক্সটটি বের করে প্রথম শব্দটি (ইমোজি সহ ক্যাটাগরি নাম) নিন এবং নতুন টেক্সট যোগ করুন
        const originalTextMatch = buttonElement.dataset.closedText.match(/^(.*?)\s/);
        const prefix = originalTextMatch ? originalTextMatch[1] : ''; // ইমোজি এবং প্রথম শব্দটি
        
        buttonElement.innerHTML = prefix + ' সাব-অপশন বন্ধ করুন';
        
        // অন্য কোনো কার্ডের ক্লিক হ্যান্ডলার অপসারণের কোড এই প্রেক্ষাপটে দরকার নেই
    }
}


// Modal Functions
const modal = document.getElementById('infoModal');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');

function showModal(title, bodyText) {
    event.stopPropagation(); // Prevent toggling the sub-options when clicking a sub-option card
    
    modalTitle.textContent = title;
    modalBody.textContent = bodyText;
    modal.style.display = 'block';
}

function closeModal() {
    modal.style.display = 'none';
}

// Close the modal when the user clicks anywhere outside of the modal
window.onclick = function(event) {
    if (event.target == modal) {
        closeModal();
    }
}


// Search Functionality
function search() {
    const searchInput = document.getElementById('searchInput');
    const query = searchInput.value.toLowerCase().trim();
    
    if (query.length < 2) return;
    
    // Search keywords mapping
    const searchMap = {
        'পর্যটন': 'tourism',
        'tourist': 'tourism',
        'ঘুরে': 'tourism',
        'মসজিদ': 'tourism',
        'নদী': 'tourism',
        'ঐতিহ্য': 'culture',
        'সংস্কৃতি': 'culture',
        'culture': 'culture',
        'পোশাক': 'culture',
        'খাবার': 'culture',
        'গুণী': 'people',
        'মানুষ': 'people',
        'শিক্ষক': 'people',
        'ডাক্তার': 'people',
        'শিল্পী': 'people',
        'ইতিহাস': 'history',
        'history': 'history',
        'যোগাযোগ': 'contact',
        'contact': 'contact',
        'গ্যালারি': 'gallery',
        'gallery': 'gallery',
        'ছবি': 'gallery'
    };
    
    // Find matching section
    for (const [keyword, section] of Object.entries(searchMap)) {
        if (query.includes(keyword)) {
            showSection(section);
            break;
        }
    }
}

// Handle Contact Form Submit
function handleSubmit(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const message = document.getElementById('message').value;
    
    // Show success message
    alert(`ধন্যবাদ ${name}! আপনার বার্তা পাঠানো হয়েছে। শীঘ্রই আমরা আপনার সাথে যোগাযোগ করব।`);
    
    // Reset form
    event.target.reset();
    
    // Log data (in real application, send to server)
    console.log('Form Data:', { name, email, phone, message });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Check saved theme preference
    const savedTheme = localStorage.getItem('darkMode');
    if (savedTheme === 'true') {
        document.body.classList.add('dark-mode');
        const themeToggle = document.querySelector('.theme-toggle');
        if (themeToggle) {
            themeToggle.textContent = '☀️';
        }
    }
    
    // Make sure home is visible on load
    const homeSection = document.getElementById('home-section');
    const quickNav = document.querySelector('.quick-nav');

    if (homeSection) {
        homeSection.style.display = 'block';
    }
    if (quickNav) {
        quickNav.style.display = 'block';
    }
    
    // Add smooth scroll behavior
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Add animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all cards and place items
    document.querySelectorAll('.card, .place-card, .person-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
});

// Add Enter key support for search
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                search();
            }
        });
    }
});