// Wait for DOM content to load
document.addEventListener('DOMContentLoaded', () => {



    /* ==========================================================================
       2. CREEPY EYE BUTTON INTERACTIVE PUPIL TRACKING ENGINE
       ========================================================================== */
    const creepyButtons = document.querySelectorAll('.creepy-btn');

    const updateCreepyEyes = (e, btn) => {
        const eyesContainer = btn.querySelector('.creepy-btn__eyes');
        if (!eyesContainer) return;

        const userEvent = e.touches ? e.touches[0] : e;
        const eyesRect = eyesContainer.getBoundingClientRect();
        
        const eyesCenter = {
            x: eyesRect.left + eyesRect.width / 2,
            y: eyesRect.top + eyesRect.height / 2
        };

        const cursor = {
            x: userEvent.clientX,
            y: userEvent.clientY
        };

        const dx = cursor.x - eyesCenter.x;
        const dy = cursor.y - eyesCenter.y;
        const angle = Math.atan2(-dy, dx) + Math.PI / 2;

        const visionRangeX = 180;
        const visionRangeY = 75;
        const distance = Math.hypot(dx, dy);

        const x = (Math.sin(angle) * distance) / visionRangeX;
        const y = (Math.cos(angle) * distance) / visionRangeY;

        const translateX = `${-50 + x * 50}%`;
        const translateY = `${-50 + y * 50}%`;

        const pupils = btn.querySelectorAll('.creepy-btn__pupil');
        pupils.forEach((pupil) => {
            pupil.style.transform = `translate(${translateX}, ${translateY})`;
        });
    };

    creepyButtons.forEach((btn) => {
        btn.addEventListener('mousemove', (e) => updateCreepyEyes(e, btn));
        btn.addEventListener('touchmove', (e) => updateCreepyEyes(e, btn));
    });

    window.addEventListener('mousemove', (e) => {
        creepyButtons.forEach((btn) => updateCreepyEyes(e, btn));
    });

    /* ==========================================================================
       3. Dynamic Accent Theme Switcher
       ========================================================================== */
    const colorDots = document.querySelectorAll('.color-dot');
    colorDots.forEach((dot) => {
        dot.addEventListener('click', () => {
            colorDots.forEach((d) => d.classList.remove('active'));
            dot.classList.add('active');

            const newColor = dot.getAttribute('data-color');
            const root = document.documentElement;

            root.style.setProperty('--accent-lime', newColor);
            
            // Generate glowing rgba version
            let hex = newColor.replace('#', '');
            let r = parseInt(hex.substring(0, 2), 16);
            let g = parseInt(hex.substring(2, 4), 16);
            let b = parseInt(hex.substring(4, 6), 16);
            root.style.setProperty('--accent-lime-glow', `rgba(${r}, ${g}, ${b}, 0.3)`);
            root.style.setProperty('--border-card-hover', `rgba(${r}, ${g}, ${b}, 0.5)`);

            playClickSound(900);
            showToast(`Theme Accent Changed!`);
        });
    });

    /* ==========================================================================
       4. Web Audio Synth Sound Effects
       ========================================================================== */
    let soundEnabled = true;
    let audioCtx = null;

    const playClickSound = (freq = 800) => {
        if (!soundEnabled) return;
        try {
            if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(freq / 2, audioCtx.currentTime + 0.08);

            gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);

            osc.connect(gain);
            gain.connect(audioCtx.destination);

            osc.start();
            osc.stop(audioCtx.currentTime + 0.08);
        } catch (e) {
            console.log('Audio Context restricted:', e);
        }
    };

    const soundToggle = document.getElementById('sound-toggle');
    if (soundToggle) {
        soundToggle.addEventListener('click', () => {
            soundEnabled = !soundEnabled;
            const icon = soundToggle.querySelector('i');
            if (soundEnabled) {
                soundToggle.classList.add('active');
                icon.className = 'fas fa-volume-high';
                showToast('Audio Feedback: Enabled');
                playClickSound(1000);
            } else {
                soundToggle.classList.remove('active');
                icon.className = 'fas fa-volume-xmark';
                showToast('Audio Feedback: Muted');
            }
        });
    }

    // Attach click sound to interactive buttons
    document.querySelectorAll('.btn, .creepy-btn, .filter-btn, .social-pill, .email-copy-pill, .cli-btn').forEach((btn) => {
        btn.addEventListener('click', () => playClickSound(650));
    });

    /* ==========================================================================
       5. ROTATABLE MOUSE-DRAG FUTURISTIC RADIAL KNOB ENGINE (7 SECTIONS)
       ========================================================================== */
    const selector = document.getElementById('futuristic-selector');
    let isDraggingKnob = false;

    if (selector) {
        const knob = selector.querySelector('.knob');
        const listItems = selector.querySelectorAll('ul li');
        const radios = selector.querySelectorAll('input[type="radio"]');

        let dragHasMoved = false;

        // Angle mapping for 7 radial items: Index(0°), About(51.4°), Experience(102.9°), Skills(154.3°), Workflow(205.7°), Works(257.1°), Contact(308.6°)
        const totalItems = 7;
        const step = 360 / totalItems;
        const sectionAngles = Array.from({ length: totalItems }, (_, i) => i * step);
        const sectionTargets = ['#home', '#about', '#experience', '#skills', '#process', '#projects', '#contact'];

        const setKnobAngle = (deg) => {
            const cssAngle = deg - 90;
            selector.style.setProperty('--angle', `${cssAngle}deg`);
        };

        const navigateToSectionIndex = (index) => {
            if (index < 0 || index >= sectionTargets.length) return;

            if (radios[index]) radios[index].checked = true;
            setKnobAngle(sectionAngles[index]);

            const targetEl = document.querySelector(sectionTargets[index]);
            if (targetEl) {
                targetEl.scrollIntoView({ behavior: 'smooth' });
                playClickSound(1000 + index * 90);
            }
        };

        const handleKnobClick = (e) => {
            if (dragHasMoved) return;

            selector.classList.toggle('active');
            playClickSound(1100);
        };

        knob.addEventListener('click', handleKnobClick);

        const getAngleFromEvent = (e) => {
            const rect = selector.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            const clientX = e.touches ? e.touches[0].clientX : e.clientX;
            const clientY = e.touches ? e.touches[0].clientY : e.clientY;

            const deltaX = clientX - centerX;
            const deltaY = clientY - centerY;

            let rad = Math.atan2(deltaY, deltaX);
            let deg = rad * (180 / Math.PI) + 90;
            if (deg < 0) deg += 360;
            return deg;
        };

        const onDragStart = (e) => {
            if (!selector.classList.contains('active')) return;
            isDraggingKnob = true;
            dragHasMoved = false;
            document.body.style.userSelect = 'none';
        };

        const onDragMove = (e) => {
            if (!isDraggingKnob) return;
            dragHasMoved = true;

            const currentAngle = getAngleFromEvent(e);
            setKnobAngle(currentAngle);

            let closestIdx = 0;
            let minDiff = 360;

            sectionAngles.forEach((angle, idx) => {
                let diff = Math.abs(currentAngle - angle);
                if (diff > 180) diff = 360 - diff;
                if (diff < minDiff) {
                    minDiff = diff;
                    closestIdx = idx;
                }
            });

            listItems.forEach((li, idx) => {
                if (idx === closestIdx) {
                    li.classList.add('hovered');
                } else {
                    li.classList.remove('hovered');
                }
            });
        };

        const onDragEnd = (e) => {
            if (!isDraggingKnob) return;
            isDraggingKnob = false;
            document.body.style.userSelect = '';

            if (dragHasMoved) {
                const finalAngle = getAngleFromEvent(e);
                let closestIdx = 0;
                let minDiff = 360;

                sectionAngles.forEach((angle, idx) => {
                    let diff = Math.abs(finalAngle - angle);
                    if (diff > 180) diff = 360 - diff;
                    if (diff < minDiff) {
                        minDiff = diff;
                        closestIdx = idx;
                    }
                });

                listItems.forEach((li) => li.classList.remove('hovered'));
                navigateToSectionIndex(closestIdx);
            }
        };

        knob.addEventListener('mousedown', onDragStart);
        window.addEventListener('mousemove', onDragMove);
        window.addEventListener('mouseup', onDragEnd);

        knob.addEventListener('touchstart', onDragStart, { passive: true });
        window.addEventListener('touchmove', onDragMove, { passive: true });
        window.addEventListener('touchend', onDragEnd);

        radios.forEach((radio, index) => {
            radio.addEventListener('click', (e) => {
                e.stopPropagation();
                navigateToSectionIndex(index);
            });
        });
    }

    /* ==========================================================================
       6. FEATURE 1: INTERACTIVE CLI TERMINAL ENGINE
       ========================================================================== */
    const terminalOutput = document.getElementById('terminal-output');
    const terminalForm = document.getElementById('terminal-form');
    const terminalInput = document.getElementById('terminal-input');
    const cliBtns = document.querySelectorAll('.cli-btn');

    const commands = {
        help: `AVAILABLE COMMANDS:<br>
          <span class="cli-highlight">help</span>        - Display available CLI commands<br>
          <span class="cli-highlight">skills</span>      - List core frontend & UI/UX tech stack<br>
          <span class="cli-highlight">experience</span>  - Show career journey & roles<br>
          <span class="cli-highlight">contact</span>     - Show email & direct contact info<br>
          <span class="cli-highlight">hire</span>        - Freelance & full-time availability<br>
          <span class="cli-highlight">clear</span>       - Clear terminal console`,
        
        skills: `TECH STACK & EXPERTISE:<br>
          • Frontend: <span class="cli-highlight">React.js, Vue.js, JavaScript ES6+, TypeScript, HTML5/CSS3</span><br>
          • Design: <span class="cli-highlight">Figma, Design Tokens, UI/UX Wireframing, Micro-interactions</span><br>
          • Motion: <span class="cli-highlight">GSAP, CSS Animations, WebGL 3D</span><br>
          • Quality: <span class="cli-highlight">100/100 Lighthouse Performance, Core Web Vitals, Git</span>`,
        
        experience: `CAREER JOURNEY:<br>
          • <span class="cli-highlight">2024 - PRESENT</span> | Lead Creative Developer @ Independent Studio<br>
          • <span class="cli-highlight">2022 - 2024</span> | Senior Frontend Architect @ Digital Product Lab<br>
          • <span class="cli-highlight">2021 - 2022</span> | UI/UX & Frontend Specialist @ Tech Solutions`,
        
        contact: `DIRECT CONTACT INFO:<br>
          • Email: <span class="cli-highlight">chanchal.40403@gmail.com</span><br>
          • Phone: <span class="cli-highlight">+91 70684 87573</span><br>
          • Location: <span class="cli-highlight">New Delhi, India (UTC +05:30)</span><br>
          • GitHub: <span class="cli-highlight">github.com/chanchal7068</span>`,
        
        hire: `<span class="cli-highlight">⚡ STATUS: AVAILABLE FOR FREELANCE & CONTRACT ROLES</span><br>
          Ready to build ambitious web apps, custom design systems, or high-performance motion sites.<br>
          Send a direct message via the contact form below or email <span class="cli-highlight">chanchal.40403@gmail.com</span>!`
    };

    const processCommand = (cmdRaw) => {
        if (!terminalOutput) return;
        const cmd = cmdRaw.trim().toLowerCase();
        
        if (cmd === 'clear') {
            terminalOutput.innerHTML = `<div class="cli-line">Console cleared. Type <span class="cli-highlight">'help'</span> for commands.</div>`;
            return;
        }

        const inputLine = document.createElement('div');
        inputLine.className = 'cli-line';
        inputLine.innerHTML = `<span class="cli-prompt">chanchal@dev:~$</span> ${cmdRaw}`;
        terminalOutput.appendChild(inputLine);

        const responseLine = document.createElement('div');
        responseLine.className = 'cli-line';

        if (commands[cmd]) {
            responseLine.innerHTML = commands[cmd];
        } else if (cmd !== '') {
            responseLine.innerHTML = `<span style="color:#ff5f56">Command not found: '${cmdRaw}'. Type <span class="cli-highlight">'help'</span> for available commands.</span>`;
        } else {
            return;
        }

        terminalOutput.appendChild(responseLine);
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
    };

    if (terminalForm && terminalInput) {
        terminalForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const value = terminalInput.value;
            if (value) {
                processCommand(value);
                terminalInput.value = '';
                playClickSound(850);
            }
        });
    }

    cliBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            const cmd = btn.getAttribute('data-cmd');
            if (cmd) {
                processCommand(cmd);
                playClickSound(900);
            }
        });
    });

    /* ==========================================================================
       7. Live System Time Digital Clock
       ========================================================================== */
    const liveClock = document.getElementById('live-clock');
    if (liveClock) {
        const updateClock = () => {
            const now = new Date();
            let hours = now.getHours();
            let minutes = now.getMinutes();
            let seconds = now.getSeconds();
            const ampm = hours >= 12 ? 'PM' : 'AM';

            hours = hours % 12;
            hours = hours ? hours : 12;
            hours = hours < 10 ? '0' + hours : hours;
            minutes = minutes < 10 ? '0' + minutes : minutes;
            seconds = seconds < 10 ? '0' + seconds : seconds;

            liveClock.innerText = `${hours}:${minutes}:${seconds} ${ampm}`;
        };
        updateClock();
        setInterval(updateClock, 1000);
    }

    /* ==========================================================================
       8. REMOVED 3D TILT ROTATION FOR BENTO CARDS (CLEAN HOVER ONLY)
       ========================================================================== */

    /* ==========================================================================
       9. Click to Copy Email & Toast Notification
       ========================================================================== */
    const emailCopyBtn = document.getElementById('email-copy-btn');
    const toast = document.getElementById('toast');

    const showToast = (msg) => {
        if (!toast) return;
        if (msg) toast.querySelector('span').innerText = msg;
        toast.classList.add('active');
        setTimeout(() => {
            toast.classList.remove('active');
        }, 3200);
    };

    if (emailCopyBtn) {
        emailCopyBtn.addEventListener('click', () => {
            const emailText = document.getElementById('email-address')?.innerText || 'chanchal.40403@gmail.com';
            navigator.clipboard.writeText(emailText).then(() => {
                showToast('Email copied to clipboard!');
            }).catch(() => {
                showToast('Failed to copy email');
            });
        });
    }

    // Resume CV Download Buttons Handler
    const cvButtons = [document.getElementById('cv-btn'), document.getElementById('hero-cv-btn')];
    cvButtons.forEach((btn) => {
        if (btn) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                showToast('Chanchal_Chauhan_Resume.pdf downloading...');
                playClickSound(1200);
            });
        }
    });

    /* ==========================================================================
       10. Scroll Reveal & Animated Number Counter
       ========================================================================== */
    const revealElements = document.querySelectorAll('.reveal');
    const counters = document.querySelectorAll('.counter');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;

        revealElements.forEach((el) => {
            const revealTop = el.getBoundingClientRect().top;
            if (revealTop < windowHeight - 80) {
                el.classList.add('active');
            }
        });

        counters.forEach((counter) => {
            const top = counter.getBoundingClientRect().top;
            if (top < windowHeight - 50 && !counter.classList.contains('counted')) {
                counter.classList.add('counted');
                const target = parseInt(counter.getAttribute('data-target'), 10);
                let current = 0;
                const increment = Math.ceil(target / 40);
                const speed = 40;

                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        counter.innerText = target;
                        clearInterval(timer);
                    } else {
                        counter.innerText = current;
                    }
                }, speed);
            }
        });
    };

    revealOnScroll();
    window.addEventListener('scroll', revealOnScroll);

    /* ==========================================================================
       11. Navbar Scroll Effects & Mobile Drawer Navigation Toggle
       ========================================================================== */
    const navbar = document.getElementById('main-navbar');
    const hamburger = document.getElementById('hamburger-toggle');
    const navLinks = document.getElementById('nav-links');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('nav-active');
            if (selector) selector.classList.toggle('active');

            const icon = hamburger.querySelector('i');
            if (navLinks.classList.contains('nav-active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });

        navLinks.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                if (navLinks.classList.contains('nav-active')) {
                    navLinks.classList.remove('nav-active');
                    const icon = hamburger.querySelector('i');
                    if (icon) {
                        icon.classList.remove('fa-xmark');
                        icon.classList.add('fa-bars');
                    }
                }
            });
        });
    }

    // Active link highlighting on scroll & ALWAYS sync 7-item radial knob angle
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-item');
    const radialRadios = document.querySelectorAll('input[name="choice-radial"]');

    const step7 = 360 / 7;
    const sectionAnglesMap = {
        'home': 0 * step7,
        'about': 1 * step7,
        'experience': 2 * step7,
        'skills': 3 * step7,
        'process': 4 * step7,
        'projects': 5 * step7,
        'contact': 6 * step7
    };

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            if (window.pageYOffset >= sectionTop - 220) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach((item) => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
            }
        });

        if (current && sectionAnglesMap[current] !== undefined && !isDraggingKnob && selector) {
            const deg = sectionAnglesMap[current];
            selector.style.setProperty('--angle', `${deg - 90}deg`);

            radialRadios.forEach((radio) => {
                if (radio.getAttribute('data-target') === `#${current}`) {
                    radio.checked = true;
                }
            });
        }
    });

    /* ==========================================================================
       12. Portfolio Category Filtering
       ========================================================================== */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            filterBtns.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach((card) => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.classList.remove('hide');
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.85)';
                    setTimeout(() => {
                        card.classList.add('hide');
                    }, 300);
                }
            });
        });
    });

    /* ==========================================================================
       13. Interactive Project Lightbox Modal
       ========================================================================== */
    const modal = document.getElementById('project-modal');
    const modalImg = document.getElementById('modal-img');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');
    const modalCategory = document.getElementById('modal-category');
    const modalTags = document.getElementById('modal-tags');
    const modalDemoBtn = document.getElementById('modal-demo-btn');
    const modalGithubBtn = document.getElementById('modal-github-btn');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalBackdrop = document.getElementById('modal-backdrop');

    if (modal) {
        document.querySelectorAll('.project-card').forEach((card) => {
            card.addEventListener('click', (e) => {
                const img = card.getAttribute('data-img');
                const title = card.getAttribute('data-title');
                const desc = card.getAttribute('data-desc');
                const category = card.querySelector('.project-cat-pill')?.innerText || 'PROJECT';
                const tags = card.getAttribute('data-tags')?.split(',') || [];
                const demo = card.getAttribute('data-demo') || '#';
                const github = card.getAttribute('data-github') || '#';

                if (modalImg) modalImg.src = img;
                if (modalTitle) modalTitle.innerText = title;
                if (modalDesc) modalDesc.innerText = desc;
                if (modalCategory) modalCategory.innerText = category;
                if (modalDemoBtn) modalDemoBtn.href = demo;
                if (modalGithubBtn) modalGithubBtn.href = github;

                if (modalTags) {
                    modalTags.innerHTML = tags.map((t) => `<span class="stack-pill">${t.trim()}</span>`).join('');
                }

                modal.classList.add('active');
                playClickSound(1000);
            });
        });

        const closeModal = () => {
            modal.classList.remove('active');
        };

        if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
        if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);
        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
        });
    }

    /* ==========================================================================
       14. Custom Form Submission
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = document.getElementById('submit-btn');
            const coverSpan = submitBtn.querySelector('.creepy-btn__cover span');
            const originalText = coverSpan ? coverSpan.innerText : 'SEND MESSAGE';

            if (coverSpan) coverSpan.innerText = 'SENDING...';
            submitBtn.disabled = true;

            playClickSound(950);

            setTimeout(() => {
                if (coverSpan) coverSpan.innerText = 'MESSAGE SENT!';
                showToast('Thank you! Your message has been sent.');
                contactForm.reset();

                setTimeout(() => {
                    if (coverSpan) coverSpan.innerText = originalText;
                    submitBtn.disabled = false;
                }, 3000);
            }, 1400);
        });
    }

    /* ==========================================================================
       15. PREMIUM CUSTOM CURSOR ENGINE
       ========================================================================== */
    const cursorDot = document.getElementById('custom-cursor');
    const cursorRing = document.getElementById('cursor-follower');

    if (cursorDot && cursorRing) {
        let mouseX = -100, mouseY = -100;
        let ringX = -100, ringY = -100;
        const lerpFactor = 0.12;

        // Hide native cursor on desktop
        document.body.style.cursor = 'none';
        document.querySelectorAll('a, button, input, textarea, [role="button"], .hover-target, .color-dot, .filter-btn, .social-clock__button, .cli-btn, label').forEach(el => {
            el.style.cursor = 'none';
        });

        // Track mouse position
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursorDot.style.left = mouseX + 'px';
            cursorDot.style.top = mouseY + 'px';
        });

        // Smooth follower ring with lerp
        const animateRing = () => {
            ringX += (mouseX - ringX) * lerpFactor;
            ringY += (mouseY - ringY) * lerpFactor;
            cursorRing.style.left = ringX + 'px';
            cursorRing.style.top = ringY + 'px';
            requestAnimationFrame(animateRing);
        };
        animateRing();

        // Hover state on interactive elements
        const hoverTargets = document.querySelectorAll('a, button, .hover-target, .color-dot, .filter-btn, .social-clock__button, .cli-btn, input, textarea, label, .bento-card, .back-to-top, .email-copy-pill, .tool-badge');
        hoverTargets.forEach(el => {
            el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
            el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
        });

        // Click burst effect
        document.addEventListener('mousedown', () => {
            document.body.classList.add('cursor-click');
        });
        document.addEventListener('mouseup', () => {
            document.body.classList.remove('cursor-click');
        });

        // Hide when mouse leaves window
        document.addEventListener('mouseleave', () => {
            cursorDot.style.opacity = '0';
            cursorRing.style.opacity = '0';
        });
        document.addEventListener('mouseenter', () => {
            cursorDot.style.opacity = '1';
            cursorRing.style.opacity = '';
        });
    }

    /* ==========================================================================
       17. CEILING WIRE PULL INTERACTIVE SWITCH
       ========================================================================== */
    const cableContainer = document.getElementById('contact-cable-pull');
    const contactFormBento = document.querySelector('.contact-form-bento');

    if (cableContainer && contactFormBento) {
        const handle = cableContainer.querySelector('.cable-handle');
        const line = cableContainer.querySelector('.cable-line');
        const tag = cableContainer.querySelector('.pull-tag');

        let isDragging = false;
        let startY = 0;
        let deltaY = 0;
        const maxPull = 60; // Max pull distance in pixels

        const toggleForm = () => {
            const isCollapsed = contactFormBento.classList.toggle('form-collapsed');
            
            if (isCollapsed) {
                cableContainer.classList.remove('form-active');
                if (tag) tag.innerText = 'PULL';
                showToast('Form hidden');
            } else {
                cableContainer.classList.add('form-active');
                if (tag) tag.innerText = 'CLOSE';
                showToast('Contact form opened');
                // Scroll smoothly to contact section so user sees form
                document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
            }

            // Play synth sound feedback
            if (typeof playClickSound === 'function') {
                playClickSound(isCollapsed ? 500 : 1200);
            }
        };

        const startPull = (e) => {
            isDragging = true;
            startY = e.clientY || (e.touches && e.touches[0].clientY);
            deltaY = 0;
            cableContainer.classList.add('pulling');
            document.body.style.userSelect = 'none';
        };

        const movePull = (e) => {
            if (!isDragging) return;
            const currentY = e.clientY || (e.touches && e.touches[0].clientY);
            deltaY = currentY - startY;

            // Only allow pulling downwards
            if (deltaY < 0) deltaY = 0;
            if (deltaY > maxPull) deltaY = maxPull;

            // Apply interactive stretch
            line.style.height = (150 + deltaY) + 'px';
            handle.style.transform = `translateY(${deltaY}px)`;
        };

        const endPull = () => {
            if (!isDragging) return;
            isDragging = false;
            cableContainer.classList.remove('pulling');
            document.body.style.userSelect = '';

            // Clean up inline styles so CSS transitions/spring can take over
            line.style.height = '';
            handle.style.transform = '';

            // If pulled more than 20px, toggle state
            if (deltaY > 20) {
                toggleForm();
            }
        };

        // Click fallback (if user just clicks the handle)
        handle.addEventListener('click', (e) => {
            if (deltaY <= 2) { // Only trigger on pure click, not drag release
                // Play pulling animation classes sequentially
                cableContainer.classList.add('pulling');
                setTimeout(() => {
                    cableContainer.classList.remove('pulling');
                    toggleForm();
                }, 200);
            }
        });

        // Mouse events
        handle.addEventListener('mousedown', startPull);
        window.addEventListener('mousemove', movePull);
        window.addEventListener('mouseup', endPull);

        // Touch events
        handle.addEventListener('touchstart', startPull, { passive: true });
        window.addEventListener('touchmove', movePull, { passive: true });
        window.addEventListener('touchend', endPull);
    }

    /* ==========================================================================
       16. WARP SPEED STAR FIELD — 3D DEPTH ILLUSION BACKGROUND
       ========================================================================== */
    const starCanvas = document.getElementById('starfield');
    if (starCanvas) {
        const sCtx = starCanvas.getContext('2d');

        let W = starCanvas.width = window.innerWidth;
        let H = starCanvas.height = window.innerHeight;

        // Center point — shifts subtly with mouse for parallax
        let cx = W / 2, cy = H / 2;
        let targetCX = cx, targetCY = cy;

        const NUM_STARS  = 700;
        const MAX_DEPTH  = 1200;
        const WARP_SPEED = 4;

        // Star color palette — matches site accent colors
        const STAR_COLORS = [
            [255, 255, 255],  // white  (most common)
            [255, 255, 255],
            [255, 255, 255],
            [204, 255,   0],  // lime accent
            [  0, 240, 255],  // cyan accent
        ];

        class WarpStar {
            constructor(randomDepth = false) { this.init(randomDepth); }

            init(randomDepth = false) {
                this.x  = (Math.random() - 0.5) * W * 2.5;
                this.y  = (Math.random() - 0.5) * H * 2.5;
                this.z  = randomDepth ? Math.random() * MAX_DEPTH : MAX_DEPTH;
                this.pz = this.z;
                this.col = STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)];
            }

            update() {
                this.pz = this.z;
                this.z -= WARP_SPEED;
                if (this.z <= 1) this.init(false);
            }

            draw() {
                // Project 3D → 2D
                const sx = (this.x / this.z)  * (W / 2) + cx;
                const sy = (this.y / this.z)  * (H / 2) + cy;
                const px = (this.x / this.pz) * (W / 2) + cx;
                const py = (this.y / this.pz) * (H / 2) + cy;

                // Cull stars outside viewport
                if (sx < -60 || sx > W + 60 || sy < -60 || sy > H + 60) {
                    this.init(false); return;
                }

                const progress = 1 - this.z / MAX_DEPTH;          // 0 (far) → 1 (close)
                const alpha    = Math.min(1, progress * 1.6);
                const width    = Math.max(0.3, progress * 2.2);
                const [r, g, b] = this.col;

                sCtx.beginPath();
                sCtx.moveTo(px, py);
                sCtx.lineTo(sx, sy);
                sCtx.strokeStyle = `rgba(${r},${g},${b},${alpha})`;
                sCtx.lineWidth   = width;
                sCtx.stroke();
            }
        }

        // Seed stars at random depths so field is full from the start
        const stars = Array.from({ length: NUM_STARS }, () => new WarpStar(true));

        // Subtle mouse parallax — center follows cursor slightly
        document.addEventListener('mousemove', (e) => {
            targetCX = W / 2 + (e.clientX - W / 2) * 0.06;
            targetCY = H / 2 + (e.clientY - H / 2) * 0.06;
        });

        const warpAnimate = () => {
            // Smooth lerp of center point
            cx += (targetCX - cx) * 0.04;
            cy += (targetCY - cy) * 0.04;

            // Semi-transparent fill = trails fade naturally (warp speed effect)
            sCtx.fillStyle = 'rgba(8, 9, 10, 0.22)';
            sCtx.fillRect(0, 0, W, H);

            stars.forEach(s => { s.update(); s.draw(); });
            requestAnimationFrame(warpAnimate);
        };

        // Fill solid dark on first frame — no transparent flash
        sCtx.fillStyle = '#08090a';
        sCtx.fillRect(0, 0, W, H);

        warpAnimate();

        window.addEventListener('resize', () => {
            W = starCanvas.width  = window.innerWidth;
            H = starCanvas.height = window.innerHeight;
            cx = targetCX = W / 2;
            cy = targetCY = H / 2;
        });
    }

});
