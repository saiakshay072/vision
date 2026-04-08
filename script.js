document.addEventListener('DOMContentLoaded', () => {
    // --- Auth Logic ---
    const authView = document.getElementById('auth-view');
    const dashboardView = document.getElementById('dashboard-view');
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabIndicator = document.getElementById('tab-indicator');
    const roleGroup = document.getElementById('role-group');
    const submitBtn = document.getElementById('submit-btn');
    const authForm = document.getElementById('auth-form');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const emailError = document.getElementById('email-error');
    const passwordError = document.getElementById('password-error');
    const logoutBtn = document.getElementById('logout-btn');

    let currentTab = 'login';

    // Tab Switching
    tabBtns.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            // Update active class
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Move indicator
            tabIndicator.style.transform = `translateX(${index * 100}%)`;

            currentTab = btn.dataset.tab;

            // Toggle fields based on tab
            if (currentTab === 'signup') {
                roleGroup.classList.remove('hidden');
                submitBtn.querySelector('span').textContent = 'Create Account';
            } else {
                roleGroup.classList.add('hidden');
                submitBtn.querySelector('span').textContent = 'Login to Orbit';
            }

            // Clear errors
            emailError.textContent = '';
            passwordError.textContent = '';
        });
    });

    // Form Validation & Submission
    authForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;

        // Reset errors
        emailError.textContent = '';
        passwordError.textContent = '';

        // Basic Email Validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailInput.value.trim()) {
            emailError.textContent = 'Email is required';
            isValid = false;
        } else if (!emailRegex.test(emailInput.value.trim())) {
            emailError.textContent = 'Please enter a valid email';
            isValid = false;
        }

        // Basic Password Validation
        if (!passwordInput.value) {
            passwordError.textContent = 'Password is required';
            isValid = false;
        } else if (passwordInput.value.length < 6) {
            passwordError.textContent = 'Password must be at least 6 characters';
            isValid = false;
        }

        if (isValid) {
            // Simulate authentication process
            submitBtn.querySelector('span').textContent = 'Authenticating...';
            submitBtn.style.opacity = '0.8';

            setTimeout(() => {
                // Transition to dashboard
                authView.classList.remove('fade-in');
                authView.classList.add('fade-out');

                setTimeout(() => {
                    authView.classList.add('hidden');
                    dashboardView.classList.remove('hidden');
                    // Reset button state
                    submitBtn.querySelector('span').textContent = currentTab === 'login' ? 'Login to Orbit' : 'Create Account';
                    submitBtn.style.opacity = '1';
                }, 300); // Wait for fade-out animation
            }, 800); // Fake delay for UX
        }
    });

    // Logout logic
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            dashboardView.classList.add('hidden');
            authView.classList.remove('hidden', 'fade-out');
            authView.classList.add('fade-in');
            authForm.reset();
        });
    }

    // --- Dashboard Sidebar Logic ---
    const menuToggle = document.getElementById('menu-toggle');
    const sidebar = document.getElementById('sidebar');
    const navLinks = document.querySelectorAll('.nav-link');
    const pageViews = document.querySelectorAll('.page-view');

    // --- Dashboard Interactions ---
    const heatmapContainer = document.getElementById('heatmap-container');
    if (heatmapContainer) {
        // Generate 168 cells for heatmap (approx 24 weeks)
        for (let i = 0; i < 168; i++) {
            const cell = document.createElement('div');
            cell.classList.add('heatmap-cell');
            
            // Randomly assign activity levels
            const rand = Math.random();
            if (rand > 0.9) cell.classList.add('level-4');
            else if (rand > 0.75) cell.classList.add('level-3');
            else if (rand > 0.6) cell.classList.add('level-2');
            else if (rand > 0.4) cell.classList.add('level-1');
            
            heatmapContainer.appendChild(cell);
        }
    }

    const animateDashboard = () => {
        const xpBar = document.getElementById('xp-bar');
        if (xpBar) {
            // Reset to 0 then animate to 81%
            xpBar.style.width = '0%';
            setTimeout(() => {
                xpBar.style.width = '81%';
            }, 100);
        }
    };

    // Call initially if dashboard is active
    if (document.getElementById('view-dashboard').classList.contains('active-view')) {
        animateDashboard();
    }

    // --- Events Interactions ---
    // Events Tabs
    const eventTabs = document.querySelectorAll('.event-tab');
    eventTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            eventTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            const target = tab.getAttribute('data-target');
            document.getElementById('events-upcoming').classList.add('hidden');
            document.getElementById('events-past').classList.add('hidden');
            
            document.getElementById(`events-${target}`).classList.remove('hidden');
        });
    });

    // Countdown Timer
    const updateCountdowns = () => {
        const countdowns = document.querySelectorAll('.countdown');
        const now = new Date().getTime();

        countdowns.forEach(el => {
            const targetDateStr = el.getAttribute('data-date');
            if (!targetDateStr) return;
            
            const targetDate = new Date(targetDateStr).getTime();
            const distance = targetDate - now;

            if (distance < 0) {
                el.textContent = "Event Started / Ended";
                return;
            }

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            el.textContent = `${days}d ${hours}h ${minutes}m ${seconds}s`;
        });
    };
    setInterval(updateCountdowns, 1000);
    updateCountdowns();

    // Modal Logic
    const modal = document.getElementById('event-modal');
    const closeModalBtn = document.getElementById('close-modal');
    const eventCards = document.querySelectorAll('.event-card');
    
    if (modal && closeModalBtn) {
        eventCards.forEach(card => {
            card.addEventListener('click', (e) => {
                // Populate modal
                document.getElementById('modal-banner').style.backgroundImage = `url('${card.getAttribute('data-img')}')`;
                document.getElementById('modal-title').textContent = card.getAttribute('data-title');
                document.getElementById('modal-time').textContent = card.querySelector('.event-time').textContent;
                document.getElementById('modal-desc').textContent = card.getAttribute('data-desc');
                
                const isPast = card.classList.contains('past-event');
                const modalBtn = document.getElementById('modal-register-btn');
                if(isPast) {
                    modalBtn.textContent = 'View Recap';
                    modalBtn.classList.add('disabled');
                    modalBtn.disabled = true;
                } else {
                    modalBtn.textContent = 'Confirm Registration';
                    modalBtn.classList.remove('disabled');
                    modalBtn.disabled = false;
                }

                modal.classList.remove('hidden');
            });
        });

        closeModalBtn.addEventListener('click', () => {
            modal.classList.add('hidden');
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.add('hidden');
            }
        });
    }

    // --- Challenges Interactions ---
    const filterDifficulty = document.getElementById('filter-difficulty');
    const filterCategory = document.getElementById('filter-category');
    const challengeCards = document.querySelectorAll('.challenge-card');
    const selectedChallengeText = document.getElementById('selected-challenge-text');
    const githubInput = document.getElementById('github-link');
    const submitSolutionBtn = document.getElementById('submit-solution-btn');
    const previewCard = document.getElementById('preview-card');
    const previewLink = document.getElementById('preview-link');
    const historyList = document.getElementById('history-list');

    let currentSelectedChallenge = null;

    const filterChallenges = () => {
        const diff = filterDifficulty.value;
        const cat = filterCategory.value;

        challengeCards.forEach(card => {
            const cardDiff = card.getAttribute('data-difficulty');
            const cardCat = card.getAttribute('data-category');
            
            const matchDiff = diff === 'all' || cardDiff === diff;
            const matchCat = cat === 'all' || cardCat === cat;

            if (matchDiff && matchCat) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    };

    if (filterDifficulty && filterCategory) {
        filterDifficulty.addEventListener('change', filterChallenges);
        filterCategory.addEventListener('change', filterChallenges);
    }

    challengeCards.forEach(card => {
        card.addEventListener('click', () => {
            // Remove selected from all
            challengeCards.forEach(c => c.classList.remove('selected'));
            // Add to clicked
            card.classList.add('selected');
            
            currentSelectedChallenge = card.querySelector('h3').textContent;
            selectedChallengeText.textContent = `Submitting for: ${currentSelectedChallenge}`;
            selectedChallengeText.style.color = 'var(--secondary)';
            
            githubInput.disabled = false;
            submitSolutionBtn.disabled = false;
            githubInput.focus();
        });
    });

    if (githubInput) {
        githubInput.addEventListener('input', (e) => {
            const val = e.target.value;
            if (val.length > 0) {
                previewCard.classList.remove('hidden');
                previewLink.textContent = val;
            } else {
                previewCard.classList.add('hidden');
            }
        });
    }

    if (submitSolutionBtn) {
        submitSolutionBtn.addEventListener('click', () => {
            if (!githubInput.value) return;

            // Add to history
            const li = document.createElement('li');
            li.className = 'history-item';
            li.innerHTML = `<span>✅ ${currentSelectedChallenge}</span> <small>Just now</small>`;
            historyList.prepend(li);

            // Reset
            githubInput.value = '';
            previewCard.classList.add('hidden');
            submitSolutionBtn.textContent = 'Submitted!';
            submitSolutionBtn.style.background = 'var(--secondary)';
            
            setTimeout(() => {
                submitSolutionBtn.textContent = 'Submit';
                submitSolutionBtn.style.background = '';
                // Deselect
                challengeCards.forEach(c => c.classList.remove('selected'));
                currentSelectedChallenge = null;
                selectedChallengeText.textContent = 'Select a challenge to submit.';
                selectedChallengeText.style.color = 'var(--text-muted)';
                githubInput.disabled = true;
                submitSolutionBtn.disabled = true;
            }, 2000);
        });
    }

    // --- Leaderboard Interactions ---
    const animateLeaderboard = () => {
        const rows = document.querySelectorAll('.leaderboard-row');
        rows.forEach((row, index) => {
            // Reset animation
            row.style.animation = 'none';
            row.offsetHeight; /* trigger reflow */
            row.style.animation = null;
            // Stagger delay
            row.style.animationDelay = `${0.8 + (index * 0.1)}s`;
        });
        
        const podiums = document.querySelectorAll('.podium-item');
        podiums.forEach((item) => {
            item.style.animation = 'none';
            item.offsetHeight;
            item.style.animation = null;
            // Rank 1 is index 1, Rank 2 is index 0, Rank 3 is index 2 in DOM
            let delay = 0.2;
            if(item.classList.contains('rank-2')) delay = 0.4;
            if(item.classList.contains('rank-3')) delay = 0.6;
            item.style.animationDelay = `${delay}s`;
        });
    };

    // --- Projects Interactions ---
    const filterProjectTech = document.getElementById('filter-project-tech');
    const projectCards = document.querySelectorAll('.project-card');

    if (filterProjectTech) {
        filterProjectTech.addEventListener('change', (e) => {
            const tech = e.target.value;
            projectCards.forEach(card => {
                const cardTech = card.getAttribute('data-tech');
                if (tech === 'all' || cardTech === tech) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }

    const likeBtns = document.querySelectorAll('.like-btn');
    likeBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent card click if we add one later
            btn.classList.toggle('liked');
            
            // Add a little pop animation
            btn.style.transform = 'scale(1.2)';
            setTimeout(() => {
                btn.style.transform = '';
            }, 150);
        });
    });

    // --- Gallery Interactions ---
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightboxModal = document.getElementById('lightbox-modal');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const closeLightboxBtn = document.getElementById('close-lightbox');

    if (lightboxModal && galleryItems.length > 0) {
        galleryItems.forEach(item => {
            item.addEventListener('click', () => {
                const img = item.querySelector('img');
                const caption = item.querySelector('.gallery-caption');
                
                lightboxImg.src = img.src;
                lightboxCaption.textContent = caption.textContent;
                
                lightboxModal.classList.remove('hidden');
                // Small delay to allow display:block to apply before opacity transition
                setTimeout(() => {
                    lightboxModal.classList.add('active');
                }, 10);
            });
        });

        const closeLightbox = () => {
            lightboxModal.classList.remove('active');
            setTimeout(() => {
                lightboxModal.classList.add('hidden');
                lightboxImg.src = ''; // Clear source
            }, 300); // Match CSS transition duration
        };

        closeLightboxBtn.addEventListener('click', closeLightbox);
        
        lightboxModal.addEventListener('click', (e) => {
            if (e.target === lightboxModal) {
                closeLightbox();
            }
        });

        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightboxModal.classList.contains('active')) {
                closeLightbox();
            }
        });
    }

    // --- Team Interactions ---
    const filterTeamDomain = document.getElementById('filter-team-domain');
    const teamCards = document.querySelectorAll('.team-card-wrapper');

    if (filterTeamDomain) {
        filterTeamDomain.addEventListener('change', (e) => {
            const domain = e.target.value;
            teamCards.forEach(card => {
                const cardDomain = card.getAttribute('data-domain');
                if (domain === 'all' || cardDomain === domain) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }

    // --- Settings Interactions ---
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        // Check local storage for theme
        if (localStorage.getItem('theme') === 'light') {
            document.body.classList.add('light-theme');
            themeToggle.checked = true;
        }

        themeToggle.addEventListener('change', (e) => {
            if (e.target.checked) {
                document.body.classList.add('light-theme');
                localStorage.setItem('theme', 'light');
            } else {
                document.body.classList.remove('light-theme');
                localStorage.setItem('theme', 'dark');
            }
        });
    }

    // SPA Routing Logic
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('data-target');

            // Update active link
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            // Update active view
            pageViews.forEach(view => {
                view.classList.remove('active-view');
                view.classList.add('hidden');
            });

            const targetView = document.getElementById(`view-${targetId}`);
            if (targetView) {
                targetView.classList.remove('hidden');
                targetView.classList.add('active-view');
                
                if (targetId === 'dashboard') {
                    animateDashboard();
                } else if (targetId === 'leaderboard') {
                    animateLeaderboard();
                }
            }

            // Close sidebar on mobile after clicking a link
            if (window.innerWidth <= 768 && sidebar) {
                sidebar.classList.remove('open');
            }
        });
    });

    if (menuToggle && sidebar) {
        // Toggle sidebar on mobile
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            sidebar.classList.toggle('open');
        });

        // Close sidebar when clicking outside on mobile
        document.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
                    sidebar.classList.remove('open');
                }
            }
        });

        // Handle window resize to reset sidebar state
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                sidebar.classList.remove('open');
            }
        });
    }
});
