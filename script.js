 // Header scroll effect
        window.addEventListener('scroll', function() {
            const header = document.getElementById('header');
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });

        // Mobile menu toggle
        document.getElementById('mobileMenuBtn').addEventListener('click', function() {
            const navLinks = document.querySelector('.nav-links');
            const navCta = document.querySelector('.nav-cta');
            
            if (navLinks.style.display === 'flex') {
                navLinks.style.display = 'none';
                navCta.style.display = 'none';
            } else {
                navLinks.style.display = 'flex';
                navCta.style.display = 'block';
                
                // Adjust for mobile
                if (window.innerWidth <= 768) {
                    navLinks.style.flexDirection = 'column';
                    navLinks.style.position = 'absolute';
                    navLinks.style.top = '100%';
                    navLinks.style.left = '0';
                    navLinks.style.width = '100%';
                    navLinks.style.backgroundColor = 'var(--dark)';
                    navLinks.style.padding = '20px';
                    navLinks.style.gap = '15px';
                    navLinks.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)';
                    
                    navCta.style.position = 'absolute';
                    navCta.style.top = 'calc(100% + 150px)';
                    navCta.style.left = '20px';
                    navCta.style.right = '20px';
                    navCta.style.textAlign = 'center';
                }
            }
        });

        // Form submission
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your inquiry! I will get back to you soon.');
            this.reset();
        });

        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                    
                    // Close mobile menu if open
                    if (window.innerWidth <= 768) {
                        const navLinks = document.querySelector('.nav-links');
                        const navCta = document.querySelector('.nav-cta');
                        navLinks.style.display = 'none';
                        navCta.style.display = 'none';
                    }
                }
            });
        });