document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // Theme Switcher Logic
    // ----------------------------------------------------
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    
    // Check if user has a stored preference, fallback to system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
    } else {
        htmlElement.setAttribute('data-theme', systemPrefersDark ? 'dark' : 'light');
    }
    
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    // ----------------------------------------------------
    // Navbar Scroll Effect
    // ----------------------------------------------------
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ----------------------------------------------------
    // Modal Overlay and Window Behavior
    // ----------------------------------------------------
    const modalOverlay = document.getElementById('modal-overlay');
    const modalContainer = document.getElementById('modal-container');
    const modalCloseBtn = document.getElementById('modal-close');
    const openModalButtons = [
        document.getElementById('navbar-cta-btn'),
        document.getElementById('hero-main-cta-btn'),
        document.getElementById('about-cta-btn'),
        document.getElementById('footer-involve-trigger')
    ];
    
    const formContent = document.getElementById('modal-form-content');
    const successContent = document.getElementById('modal-success-content');
    const involvementForm = document.getElementById('involvement-form');
    const successCloseBtn = document.getElementById('modal-success-close-btn');

    // Function to open the modal
    const openModal = (e) => {
        if (e) e.preventDefault();
        
        // Reset form and UI state before showing
        involvementForm.reset();
        formContent.style.display = 'block';
        successContent.style.display = 'none';
        
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Lock background scrolling
        
        // Focus first form element
        setTimeout(() => {
            const firstInput = document.getElementById('user-name');
            if (firstInput) firstInput.focus();
        }, 100);
    };

    // Function to close the modal
    const closeModal = () => {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = ''; // Restore scrolling
    };

    // Attach listeners to all trigger buttons
    openModalButtons.forEach(btn => {
        if (btn) {
            btn.addEventListener('click', openModal);
        }
    });

    // Close button listeners
    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
    if (successCloseBtn) successCloseBtn.addEventListener('click', closeModal);

    // Close on overlay backdrop click
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });

    // Close on Escape key press
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
            closeModal();
        }
    });

    // ----------------------------------------------------
    // Form Submissions
    // ----------------------------------------------------
    if (involvementForm) {
        involvementForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('user-name').value;
            const roleSelect = document.getElementById('user-role');
            const roleText = roleSelect.options[roleSelect.selectedIndex].text.toLowerCase();
            
            // Customize success state content dynamically
            const successText = document.getElementById('success-text');
            successText.innerHTML = `Thank you, <strong>${escapeHTML(name)}</strong>, for requesting to <strong>${escapeHTML(roleText)}</strong>. Our team will review your application and reach out to you within 48 hours.`;
            
            // Transition view
            formContent.style.display = 'none';
            successContent.style.display = 'flex';
        });
    }

    // Helper function to escape HTML to prevent XSS issues in dynamically populated text
    function escapeHTML(str) {
        return str.replace(/[&<>'"]/g, 
            tag => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                "'": '&#39;',
                '"': '&quot;'
            }[tag] || tag)
        );
    }

    // Newsletter Submission Mock
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = document.getElementById('newsletter-email');
            
            // Temporary micro notification feedback
            const email = emailInput.value;
            const originalButtonContent = document.getElementById('newsletter-submit-btn').innerHTML;
            
            // Visual success feedback
            emailInput.value = '';
            emailInput.disabled = true;
            
            const submitBtn = document.getElementById('newsletter-submit-btn');
            submitBtn.disabled = true;
            submitBtn.style.background = 'hsl(142, 70%, 45%)'; // Success Green color
            submitBtn.innerHTML = `
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="20 6 9 17 4 12"/>
                </svg>
            `;
            
            setTimeout(() => {
                emailInput.disabled = false;
                emailInput.placeholder = 'Subscribed successfully!';
                submitBtn.disabled = false;
                submitBtn.style.background = '';
                submitBtn.innerHTML = originalButtonContent;
                
                // Reset placeholder after a few seconds
                setTimeout(() => {
                    emailInput.placeholder = 'email@domain.com';
                }, 3000);
            }, 1500);
        });
    }

    // ----------------------------------------------------
    // Intersection Observer for Scroll Animations
    // ----------------------------------------------------
    const revealElements = document.querySelectorAll('.reveal');
    
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    // Stop observing once animated
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        revealElements.forEach(el => {
            revealObserver.observe(el);
        });
    } else {
        // Fallback: instantly reveal everything if browser does not support Intersection Observer
        revealElements.forEach(el => el.classList.add('active'));
    }
});
