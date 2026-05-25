/* ==========================================================================
   INTERACTIVE LOGIC AND ANIMATIONS FOR MANDALA KARTHIK'S PORTFOLIO
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initLoader();
    initStarfield();
    initParticles();
    initNavbar();
    initMobileMenu();
    initScrollReveal();
    initTypingEffect();
    initCountUp();
    initFilters();
    initFAQ();
    initTimelineProgress();
    initFormSubmission();
    initClipboardCopy();
});

/* ===== PRELOADER MANAGEMENT ===== */
function initLoader() {
    const loader = document.getElementById('loader');
    const progress = document.getElementById('loaderProgress');
    const loaderText = document.querySelector('.loader-text');
    
    if (!loader || !progress) return;

    let width = 0;
    const loadingPhrases = [
        'Booting core systems...',
        'Loading structural matrix...',
        'Syncing neural weights...',
        'Initializing interactive modules...',
        'Ready!'
    ];

    const interval = setInterval(() => {
        width += Math.random() * 18 + 4;
        
        if (width >= 100) {
            width = 100;
            clearInterval(interval);
            
            // Set phrase to ready
            if (loaderText) loaderText.textContent = loadingPhrases[loadingPhrases.length - 1];
            
            setTimeout(() => {
                loader.classList.add('hidden');
                document.body.style.overflow = '';
            }, 300);
        } else {
            // Update percentage phrases
            const phraseIndex = Math.floor((width / 100) * (loadingPhrases.length - 1));
            if (loaderText) loaderText.textContent = loadingPhrases[phraseIndex];
        }
        
        progress.style.width = width + '%';
    }, 80);

    // Disable scroll while loading
    document.body.style.overflow = 'hidden';
}

/* ===== COSMIC STARFIELD DUST GENERATOR ===== */
function initStarfield() {
    const starfield = document.querySelector('.starfield');
    if (!starfield) return;

    const starCount = 90;
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        
        // Random layout coordinates
        const top = Math.random() * 100;
        const left = Math.random() * 100;
        const size = Math.random() * 1.8 + 0.6;
        const delay = Math.random() * 8;
        const duration = Math.random() * 6 + 4;

        star.style.top = `${top}vh`;
        star.style.left = `${left}vw`;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.animationDelay = `${delay}s`;
        star.style.animationDuration = `${duration}s`;

        fragment.appendChild(star);
    }

    starfield.appendChild(fragment);
}

/* ===== FLOATING DUST PARTICLES (DARK MODE ONLY) ===== */
function initParticles() {
    const container = document.getElementById('particles');
    if (!container) return;

    const particleCount = 25;
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < particleCount; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        
        const left = Math.random() * 100;
        const duration = Math.random() * 12 + 8;
        const delay = Math.random() * 10;
        const size = Math.random() * 3 + 1;
        const opacity = Math.random() * 0.4 + 0.15;

        p.style.left = `${left}%`;
        p.style.width = `${size}px`;
        p.style.height = `${size}px`;
        p.style.opacity = opacity;
        p.style.animationDuration = `${duration}s`;
        p.style.animationDelay = `${delay}s`;

        fragment.appendChild(p);
    }

    container.appendChild(fragment);
}

/* ===== HEADER SCROLL & LINK OBSERVER ===== */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        // Sticky scroll background
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active Section Link Tracker
        let currentSectionId = '';
        sections.forEach(section => {
            const top = section.offsetTop - 140;
            const bottom = top + section.offsetHeight;
            if (window.scrollY >= top && window.scrollY < bottom) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });
}

/* ===== RESPONSIVE MOBILE MENU FLIP ===== */
function initMobileMenu() {
    const toggle = document.getElementById('navToggle');
    const menu = document.getElementById('mobileMenu');
    
    if (!toggle || !menu) return;

    toggle.addEventListener('click', () => {
        toggle.classList.toggle('open');
        menu.classList.toggle('open');
        document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
    });

    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => {
            toggle.classList.remove('open');
            menu.classList.remove('open');
            document.body.style.overflow = '';
        });
    });
}

/* ===== SCROLL REVEAL OBSERVER ===== */
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    if (reveals.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.08,
        rootMargin: '0px 0px -40px 0px'
    });

    reveals.forEach(el => observer.observe(el));
}

/* ===== ADVANCED TYPING SUBTITLE INTERFACES ===== */
function initTypingEffect() {
    const target = document.getElementById('typedText');
    if (!target) return;

    const phrases = [
        'AI Engineer',
        'Deep Learning Researcher',
        'Systems & IoT Specialist',
        'Parallel Computing Geek'
    ];
    
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            target.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Deletes faster
        } else {
            target.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 120; // Types slower
        }

        // Handle full word typed
        if (!isDeleting && charIndex === currentPhrase.length) {
            isDeleting = true;
            typingSpeed = 2000; // Standby duration
        } 
        // Handle deletion complete
        else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 500; // Pause before typing next word
        }

        setTimeout(type, typingSpeed);
    }

    // Launch typing loop
    setTimeout(type, 1000);
}

/* ===== SMOOTH COUNTER ACCELERATOR ===== */
function initCountUp() {
    const statNumbers = document.querySelectorAll('[data-target]');
    if (statNumbers.length === 0) return;

    const statsContainer = document.querySelector('.hero-stats');
    if (!statsContainer) return;

    let hasCounted = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasCounted) {
                hasCounted = true;
                
                statNumbers.forEach(num => {
                    const target = parseFloat(num.getAttribute('data-target'));
                    const isDecimal = target % 1 !== 0;
                    const duration = 2000; // 2 seconds
                    const startTime = performance.now();

                    function update(currentTime) {
                        const elapsed = currentTime - startTime;
                        const progress = Math.min(elapsed / duration, 1);
                        
                        // Cubic ease-out
                        const easedProgress = 1 - Math.pow(1 - progress, 3);
                        const currentValue = easedProgress * target;

                        if (isDecimal) {
                            num.textContent = currentValue.toFixed(2);
                        } else {
                            num.textContent = Math.floor(currentValue);
                        }

                        if (progress < 1) {
                            requestAnimationFrame(update);
                        }
                    }

                    requestAnimationFrame(update);
                });
            }
        });
    }, { threshold: 0.3 });

    observer.observe(statsContainer);
}

/* ===== FILTERABLE PROJECTS GRID ===== */
function initFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.project-card');
    
    if (filterBtns.length === 0 || cards.length === 0) return;

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active classes
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            cards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || category.includes(filterValue)) {
                    card.style.display = 'flex';
                    // Trigger reflow for transition
                    card.offsetHeight;
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1) translateY(0)';
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.9) translateY(15px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 250);
                }
            });
        });
    });
}

/* ===== FAQ ACCORDION COLLAPSE ===== */
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    if (faqItems.length === 0) return;

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        if (!question || !answer) return;

        question.addEventListener('click', () => {
            const isOpen = item.classList.contains('open');

            // Close all items
            faqItems.forEach(i => {
                i.classList.remove('open');
                i.querySelector('.faq-answer').style.maxHeight = '0';
            });

            // If it wasn't open, open it
            if (!isOpen) {
                item.classList.add('open');
                // Calculate actual height for transition
                const scrollHeight = answer.scrollHeight;
                answer.style.maxHeight = `${scrollHeight}px`;
            }
        });
    });
}

/* ===== VERTICAL SCROLL PROGRESS TIMELINE ===== */
function initTimelineProgress() {
    const timeline = document.getElementById('timelineProgress');
    const timelineSection = document.getElementById('how-it-works');
    const dots = document.querySelectorAll('.timeline-dot');
    const items = document.querySelectorAll('.timeline-item');
    
    if (!timeline || !timelineSection) return;

    window.addEventListener('scroll', () => {
        const rect = timelineSection.getBoundingClientRect();
        const sectionHeight = timelineSection.offsetHeight;
        const windowHeight = window.innerHeight;

        // Calculate progress relative to screen visibility
        if (rect.top < windowHeight && rect.bottom > 0) {
            // Interpolate progress percentage
            const scrolledHeight = windowHeight - rect.top;
            const totalTravel = sectionHeight + windowHeight - 350;
            const progressPercent = Math.min(Math.max((scrolledHeight / totalTravel) * 100, 0), 100);
            timeline.style.height = `${progressPercent}%`;

            // Active State for Timeline Nodes as we scroll
            items.forEach((item, index) => {
                const itemRect = item.getBoundingClientRect();
                const dot = dots[index];
                if (itemRect.top < windowHeight * 0.7 && dot) {
                    dot.classList.add('active');
                } else if (dot) {
                    dot.classList.remove('active');
                }
            });
        }
    });
}

/* ===== ANIMATED FEEDBACK CONTACT FORM (WEB3FORMS INTEGRATION) ===== */
function initFormSubmission() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const submitBtn = form.querySelector('button[type="submit"]');
        if (!submitBtn) return;

        const originalHTML = submitBtn.innerHTML;
        const accessKeyInput = document.getElementById('web3formsAccessKey');
        const accessKey = accessKeyInput ? accessKeyInput.value.trim() : '';

        // Check if access key is still the default placeholder
        const isMockMode = (accessKey === '' || accessKey === 'YOUR_ACCESS_KEY_HERE');

        // Button loading state
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Dispatching...';
        submitBtn.style.pointerEvents = 'none';

        if (isMockMode) {
            // Simulated development fallback
            setTimeout(() => {
                submitBtn.innerHTML = '<i class="fas fa-check"></i> Dispatched (Mock)!';
                submitBtn.style.background = 'var(--success)';
                showToast('Mock Submission: Access key is not configured yet.');
                
                setTimeout(() => {
                    submitBtn.innerHTML = originalHTML;
                    submitBtn.style.background = '';
                    submitBtn.style.pointerEvents = '';
                    form.reset();
                }, 3000);
            }, 1500);
        } else {
            // Real Web3Forms serverless submission
            const formData = new FormData(form);
            
            fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Accept': 'application/json'
                },
                body: formData
            })
            .then(async (response) => {
                const json = await response.json();
                if (response.status === 200) {
                    submitBtn.innerHTML = '<i class="fas fa-check"></i> Message Dispatched!';
                    submitBtn.style.background = 'var(--success)';
                    showToast('Transmission completed! Message successfully received.');
                    form.reset();
                } else {
                    console.error(json);
                    submitBtn.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Failed';
                    submitBtn.style.background = 'var(--red)';
                    showToast(json.message || 'Submission failed. Please try again.');
                }
            })
            .catch((error) => {
                console.error(error);
                submitBtn.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Error';
                submitBtn.style.background = 'var(--red)';
                showToast('Network error occurred. Unable to send.');
            })
            .finally(() => {
                setTimeout(() => {
                    submitBtn.innerHTML = originalHTML;
                    submitBtn.style.background = '';
                    submitBtn.style.pointerEvents = '';
                }, 4000);
            });
        }
    });
}

/* ===== SECURE CLIPBOARD QUICK-COPY ===== */
function initClipboardCopy() {
    const contactItems = document.querySelectorAll('.contact-item[data-copy]');
    if (contactItems.length === 0) return;

    contactItems.forEach(item => {
        item.addEventListener('click', () => {
            const textToCopy = item.getAttribute('data-copy');
            if (!textToCopy) return;

            navigator.clipboard.writeText(textToCopy)
                .then(() => {
                    const label = item.querySelector('.contact-item-details strong');
                    const originalText = label ? label.textContent : '';
                    
                    if (label) {
                        label.textContent = 'Copied to Clipboard!';
                        label.style.color = 'var(--tertiary)';
                        
                        setTimeout(() => {
                            label.textContent = originalText;
                            label.style.color = '';
                        }, 2000);
                    }
                    showToast(`Copied: ${textToCopy}`);
                })
                .catch(err => {
                    console.error('Could not copy text: ', err);
                });
        });
    });
}

/* ===== TOAST ALERTS ===== */
function showToast(message) {
    // Check if a toast already exists, delete it
    let toast = document.querySelector('.toast');
    if (toast) toast.remove();

    toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fas fa-circle-check"></i> <span>${message}</span>`;
    document.body.appendChild(toast);

    // Trigger reflow
    toast.offsetHeight;

    // Show toast
    toast.classList.add('show');

    // Auto-remove toast
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, 3500);
}

/* ===== MODERN NEO-BRUTALISM THEME TOGGLER ===== */
function initThemeToggle() {
    const toggle = document.getElementById('themeToggle');
    if (!toggle) return;

    const icon = toggle.querySelector('i');

    // Restore cached theme state
    const savedTheme = localStorage.getItem('karthik-portfolio-theme');
    if (savedTheme === 'neo-brutalism') {
        document.body.classList.add('neo-brutalism');
        toggle.classList.add('active');
        if (icon) icon.className = 'fas fa-sparkles';
    }

    toggle.addEventListener('click', () => {
        const isBrutal = document.body.classList.toggle('neo-brutalism');
        toggle.classList.toggle('active', isBrutal);

        // Animate the icon twist
        if (icon) {
            icon.style.transform = 'rotate(180deg) scale(0)';
            setTimeout(() => {
                icon.className = isBrutal ? 'fas fa-sparkles' : 'fas fa-cube';
                icon.style.transform = 'rotate(0deg) scale(1)';
            }, 150);
        }

        // Persist preferences
        localStorage.setItem('karthik-portfolio-theme', isBrutal ? 'neo-brutalism' : 'default');
        
        showToast(isBrutal ? 'Neo-Brutalism Theme Enabled!' : 'Cosmic Futuristic Dark Mode Enabled!');
    });
}
