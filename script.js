        // Global variables
        let currentPage = 0;
        const itemsPerPage = 4;
        let portfolioItems = [];

        // Initialize
        document.addEventListener('DOMContentLoaded', function() {
            initializePortfolio();
            initializeAnimations();
            initializeNavigation();
            initializeFilters();
        });

        // Portfolio navigation
        function initializePortfolio() {
            const items = document.querySelectorAll('.portfolio-item');
            portfolioItems = Array.from(items);
            updatePortfolioDisplay();
        }

        function updatePortfolioDisplay() {
            const startIndex = currentPage * itemsPerPage;
            const endIndex = startIndex + itemsPerPage;
            
            portfolioItems.forEach((item, index) => {
                if (index >= startIndex && index < endIndex) {
                    item.style.display = 'flex';
                } else {
                    item.style.display = 'none';
                }
            });

            // Update navigation buttons
            const prevBtn = document.getElementById('prev-btn');
            const nextBtn = document.getElementById('next-btn');
            
            prevBtn.disabled = currentPage === 0;
            nextBtn.disabled = (currentPage + 1) * itemsPerPage >= portfolioItems.length;
        }

        function nextPage() {
            if ((currentPage + 1) * itemsPerPage < portfolioItems.length) {
                currentPage++;
                updatePortfolioDisplay();
            }
        }

        function previousPage() {
            if (currentPage > 0) {
                currentPage--;
                updatePortfolioDisplay();
            }
        }

        // Lightbox functionality
        function openLightbox(title, description) {
            const lightbox = document.getElementById('lightbox');
            const titleElement = document.getElementById('lightbox-title');
            const descriptionElement = document.getElementById('lightbox-description');
            
            titleElement.textContent = title;
            descriptionElement.textContent = description;
            
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeLightbox() {
            const lightbox = document.getElementById('lightbox');
            lightbox.classList.remove('active');
            document.body.style.overflow = 'auto';
        }

        // Close lightbox when clicking outside
        document.getElementById('lightbox').addEventListener('click', function(e) {
            if (e.target === this) {
                closeLightbox();
            }
        });

        // Service filters
        function initializeFilters() {
            const filterButtons = document.querySelectorAll('.filter-btn');
            const serviceCards = document.querySelectorAll('.service-card');

            filterButtons.forEach(button => {
                button.addEventListener('click', function() {
                    // Remove active class from all buttons
                    filterButtons.forEach(btn => btn.classList.remove('active'));
                    // Add active class to clicked button
                    this.classList.add('active');

                    const filter = this.dataset.filter;
                    
                    serviceCards.forEach(card => {
                        if (filter === 'all' || card.dataset.category === filter) {
                            card.style.display = 'block';
                            card.style.animation = 'fadeInUp 0.5s ease forwards';
                        } else {
                            card.style.display = 'none';
                        }
                    });
                });
            });
        }

        // Scroll animations
        function initializeAnimations() {
            const observerOptions = {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            };

            const observer = new IntersectionObserver(function(entries) {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            }, observerOptions);

            document.querySelectorAll('.fade-in').forEach(el => {
                observer.observe(el);
            });
        }

        // Navigation
        function initializeNavigation() {
            const burger = document.getElementById('burger');
            const navLinks = document.getElementById('nav-links');

            burger.addEventListener('click', function() {
                navLinks.classList.toggle('active');
            });

            // Smooth scrolling for navigation links
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function (e) {
                    e.preventDefault();
                    const target = document.querySelector(this.getAttribute('href'));
                    const offsetTop = target.offsetTop - 70;
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });

                    // Close mobile menu
                    navLinks.classList.remove('active');
                });
            });

            // Navbar background on scroll
            window.addEventListener('scroll', function() {
                const navbar = document.getElementById('navbar');
                if (window.scrollY > 100) {
                    navbar.style.background = 'rgba(255, 255, 255, 0.98)';
                    navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
                } else {
                    navbar.style.background = 'rgba(255, 255, 255, 0.95)';
                    navbar.style.boxShadow = 'none';
                }
            });
        }

        // Form submission
        function handleSubmit(event) {
            event.preventDefault();
            const formData = new FormData(event.target);
            const data = Object.fromEntries(formData.entries());
            
            // Simulate form submission
            const submitBtn = event.target.querySelector('.submit-btn');
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                alert('Thank you for your message! We\'ll get back to you soon.');
                event.target.reset();
                submitBtn.textContent = 'Send Message';
                submitBtn.disabled = false;
            }, 2000);
        }

        // Keyboard navigation for lightbox
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeLightbox();
            }
        });

        // Add parallax effect to hero section
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const parallax = document.querySelector('.hero-bg');
            const speed = scrolled * 0.5;
            parallax.style.transform = `translateY(${speed}px)`;
        });

        // Counter animation for stats
        function animateCounters() {
            const counters = document.querySelectorAll('.stat-number');
            const speed = 200;

            counters.forEach(counter => {
                const updateCount = () => {
                    const target = parseInt(counter.textContent.replace(/\D/g, ''));
                    const count = parseInt(counter.dataset.count || 0);
                    const inc = target / speed;

                    if (count < target) {
                        counter.dataset.count = Math.min(Math.ceil(count + inc), target);
                        if (counter.textContent.includes('+')) {
                            counter.textContent = counter.dataset.count + '+';
                        } else if (counter.textContent.includes('/')) {
                            counter.textContent = counter.dataset.count + '/7';
                        } else {
                            counter.textContent = counter.dataset.count;
                        }
                        setTimeout(updateCount, 1);
                    } else {
                        counter.textContent = counter.textContent;
                    }
                };
                updateCount();
            });
        }

        // Trigger counter animation when about section is visible
        const aboutSection = document.getElementById('about');
        const aboutObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    aboutObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        aboutObserver.observe(aboutSection);

        // Add loading animation
        window.addEventListener('load', function() {
            document.body.style.opacity = '0';
            document.body.style.transition = 'opacity 0.5s ease';
            setTimeout(() => {
                document.body.style.opacity = '1';
            }, 100);
        });

        // Add hover sound effect simulation
        function addHoverEffects() {
            const interactiveElements = document.querySelectorAll('.service-card, .portfolio-item, .nav-btn, .cta-button, .submit-btn');
            
            interactiveElements.forEach(element => {
                element.addEventListener('mouseenter', function() {
                    this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
                });
            });
        }

        addHoverEffects();

        // Typing effect for hero text
        function typeWriter(element, text, speed = 100) {
            let i = 0;
            element.textContent = '';
            
            function type() {
                if (i < text.length) {
                    element.textContent += text.charAt(i);
                    i++;
                    setTimeout(type, speed);
                }
            }
            type();
        }

        // Initialize typing effect after page load
        setTimeout(() => {
            const heroTitle = document.querySelector('.hero h1');
            const originalText = heroTitle.textContent;
            typeWriter(heroTitle, originalText, 80);
        }, 1000);

        // Add floating animation to service icons
        function addFloatingAnimation() {
            const icons = document.querySelectorAll('.service-icon');
            
            icons.forEach((icon, index) => {
                icon.style.animation = `float 3s ease-in-out infinite ${index * 0.2}s`;
            });
        }

        addFloatingAnimation();

        // Smooth reveal animation for portfolio items
        function revealPortfolioItems() {
            const items = document.querySelectorAll('.portfolio-item');
            
            items.forEach((item, index) => {
                setTimeout(() => {
                    item.style.opacity = '0';
                    item.style.transform = 'translateY(50px)';
                    item.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
                    
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, 100);
                }, index * 150);
            });
        }

        // Trigger portfolio reveal when section is visible
        const portfolioSection = document.getElementById('portfolio');
        const portfolioObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    revealPortfolioItems();
                    portfolioObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        portfolioObserver.observe(portfolioSection);

        // Add gradient animation to buttons
        function addGradientAnimation() {
            const style = document.createElement('style');
            style.textContent = `
                @keyframes gradientShift {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }
                
                .animated-gradient {
                    background: linear-gradient(-45deg, #6366f1, #06b6d4, #f59e0b, #ef4444);
                    background-size: 400% 400%;
                    animation: gradientShift 8s ease infinite;
                }
            `;
            document.head.appendChild(style);
            
            // Apply to hero background and service icons
            document.querySelector('.hero').classList.add('animated-gradient');
        }

        addGradientAnimation();