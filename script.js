document.addEventListener('DOMContentLoaded', () => {

    /* =========================================
       1. Quick Exit Feature (Safety Logic)
       ========================================= */
    const quickExitBtn = document.getElementById('quickExitBtn');
    
    quickExitBtn.addEventListener('click', (e) => {
        e.preventDefault();
        // Replace current history entry with a neutral site so the "Back" button won't return here.
        window.location.replace("https://www.google.com");
    });

    // Keyboard shortcut (Escape key) for quick exit
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            window.location.replace("https://www.google.com");
        }
    });


    /* =========================================
       2. Quick Support Modal Logic
       ========================================= */
    const helpModal = document.getElementById('helpModal');
    const openModalBtn = document.getElementById('openModalBtn');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const quickHelpForm = document.getElementById('quickHelpForm');

    openModalBtn.addEventListener('click', () => {
        helpModal.classList.add('active');
    });

    closeModalBtn.addEventListener('click', () => {
        helpModal.classList.remove('active');
    });

    // Close modal when clicking outside content
    helpModal.addEventListener('click', (e) => {
        if (e.target === helpModal) {
            helpModal.classList.remove('active');
        }
    });

    quickHelpForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // In a real application, data would be securely sent to a backend here.
        alert("Request sent securely. Our team will contact you shortly.");
        helpModal.classList.remove('active');
        quickHelpForm.reset();
    });


    /* =========================================
       3. Story Submission Portal
       ========================================= */
    const storyForm = document.getElementById('storyForm');
    
    storyForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // In a real application, this would securely POST to a backend.
        alert("Thank you for sharing your story. Your voice matters and your submission has been securely received.");
        storyForm.reset();
    });


    /* =========================================
       4. Case Studies Filtering Logic
       ========================================= */
    const caseStudies = [
        {
            category: 'mental-health',
            title: 'Finding My Voice Again',
            summary: 'After years of gaslighting and emotional manipulation, Jane rebuilt her reality, established non-negotiable boundaries, and reclaimed her sense of self through trauma-informed therapy.'
        },
        {
            category: 'harassment',
            title: 'Reclaiming Online Spaces',
            summary: 'Mark successfully navigated severe digital stalking by documenting evidence, securing his accounts, and working with authorities to enforce a restraining order.'
        },
        {
            category: 'violence',
            title: 'Breaking the Cycle',
            summary: 'Elena escaped a violent childhood home. Through somatic experiencing therapy and survivor support groups, she found healing and broke the cycle of abuse.'
        },
        {
            category: 'mental-health',
            title: 'Overcoming Isolation',
            summary: 'David reconnected with his estranged family after leaving a manipulative relationship, proving that it is never too late to rebuild a support network.'
        },
        {
            category: 'harassment',
            title: 'Standing Firm in the Workplace',
            summary: 'Sarah faced persistent workplace harassment but used the "grey rock" method and formal reporting to protect her career and mental well-being.'
        }
    ];

    const caseStudiesGrid = document.getElementById('caseStudiesGrid');
    const filterBtns = document.querySelectorAll('.filter-btn');

    function renderCaseStudies(filter) {
        // Clear current grid
        caseStudiesGrid.innerHTML = '';
        
        // Filter case studies
        const filteredStudies = filter === 'all' 
            ? caseStudies 
            : caseStudies.filter(study => study.category === filter);
        
        // Render cards
        filteredStudies.forEach((study, index) => {
            const card = document.createElement('div');
            card.className = 'edu-card';
            
            const images = [
                "https://picsum.photos/seed/healing1/400/250",
                "https://picsum.photos/seed/healing2/400/250",
                "https://picsum.photos/seed/healing3/400/250",
                "https://picsum.photos/seed/healing4/400/250",
                "https://picsum.photos/seed/healing5/400/250"
            ];
            const imgSrc = images[index % images.length];

            card.innerHTML = `
                <img src="${imgSrc}" alt="${study.title}" class="card-img">
                <h3>${study.title}</h3>
                <p style="margin-top: 1rem; color: var(--text-muted);">${study.summary}</p>
            `;
            caseStudiesGrid.appendChild(card);
        });
    }

    // Initial render of all case studies
    renderCaseStudies('all');

    // Add click event to filter buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Render filtered
            renderCaseStudies(btn.dataset.filter);
        });
    });
    });

    /* =========================================
       5. Scroll Reveal Animations
       ========================================= */
    const elementsToAnimate = document.querySelectorAll('.section-title, .edu-card, .form-container, .disclaimer, .hero h2, .hero p, .hero a');
    
    // Add base class and staggered delay for grid items
    elementsToAnimate.forEach((el, index) => {
        el.classList.add('reveal-on-scroll');
        if (el.classList.contains('edu-card')) {
            const delay = (index % 4) * 100; // 0, 100, 200, 300ms
            el.style.setProperty('transition-delay', `${delay}ms`, 'important');
        }
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                
                // Remove the transition delay after the animation completes so hover effects are instant
                setTimeout(() => {
                    entry.target.style.setProperty('transition-delay', '0ms', 'important');
                }, 1000);
                
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    document.querySelectorAll('.reveal-on-scroll').forEach(el => {
        revealObserver.observe(el);
    });
