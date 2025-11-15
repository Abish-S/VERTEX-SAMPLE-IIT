// Mobile Menu Toggle
function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (!menuToggle || !navMenu) {
        console.warn('Menu toggle elements not found');
        return;
    }
    
    menuToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        navMenu.classList.toggle('active');
        menuToggle.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuToggle.classList.remove('active');
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
            if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
            }
        }
    });
}

// Smooth Scrolling
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const navMenu = document.getElementById('navMenu');
                const menuToggle = document.getElementById('menuToggle');
                if (navMenu && menuToggle && window.innerWidth <= 768) {
                    navMenu.classList.remove('active');
                    menuToggle.classList.remove('active');
                }
            }
        });
    });
}

// Animated Counter
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// Simple Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Animate counters when stats section is visible
            if (entry.target.classList.contains('stat-number')) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                if (!entry.target.classList.contains('animated')) {
                    animateCounter(entry.target, target);
                    entry.target.classList.add('animated');
                }
            }
        }
    });
}, observerOptions);

// Observe all fade-in elements
document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// Observe stat numbers
document.querySelectorAll('.stat-number').forEach(el => {
    observer.observe(el);
});

// Navbar scroll effects (optimized with throttling)
const navbar = document.querySelector('.navbar');
let ticking = false;

function updateNavbar() {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(updateNavbar);
        ticking = true;
    }
});

// Form Submission
const registerForm = document.getElementById('registerForm');

registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        team: document.getElementById('team').value,
        experience: document.getElementById('experience').value
    };
    
    // Simulate form submission
    const submitButton = registerForm.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    
    submitButton.textContent = 'Registering...';
    submitButton.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        alert(`Thank you ${formData.name}! Your registration has been received. We'll send a confirmation email to ${formData.email}.`);
        registerForm.reset();
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }, 1500);
});

// Simple parallax for hero background orbs (optimized)
let parallaxTicking = false;
function updateParallax() {
    const scrolled = window.pageYOffset;
    const orbs = document.querySelectorAll('.gradient-orb');
    
    orbs.forEach((orb, index) => {
        const speed = (index + 1) * 0.3;
        orb.style.transform = `translate(${scrolled * speed * 0.1}px, ${scrolled * speed * 0.1}px)`;
    });
    parallaxTicking = false;
}

window.addEventListener('scroll', () => {
    if (!parallaxTicking) {
        window.requestAnimationFrame(updateParallax);
        parallaxTicking = true;
    }
});

// Active state for navigation links based on scroll position (optimized)
const sections = document.querySelectorAll('section[id]');
let navHighlightTicking = false;

function highlightNavigation() {
    const scrollY = window.pageYOffset + 150;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop;
        const sectionId = section.getAttribute('id');
        
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
    navHighlightTicking = false;
}

window.addEventListener('scroll', () => {
    if (!navHighlightTicking) {
        window.requestAnimationFrame(highlightNavigation);
        navHighlightTicking = true;
    }
});
highlightNavigation();

// Add glow effect on hover for buttons
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});


// 3D Robot Mouse Interaction
function initRobot3DInteractions() {
    const robots = document.querySelectorAll('.robot-3d');
    const hero = document.querySelector('.hero');
    
    if (!hero || robots.length === 0) return;
    
    hero.addEventListener('mousemove', (e) => {
        const rect = hero.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        robots.forEach((robot, index) => {
            const delay = index * 0.1;
            setTimeout(() => {
                robot.style.transform = `
                    translateY(${robot.style.transform.match(/translateY\(([^)]+)\)/)?.[1] || '0'}) 
                    rotateY(${rotateY}deg) 
                    rotateX(${rotateX}deg)
                `;
            }, delay);
        });
    });
    
    hero.addEventListener('mouseleave', () => {
        robots.forEach(robot => {
            robot.style.transform = '';
        });
    });
}

// Three.js Master Robot Scene
let masterRobotScene, masterRobotCamera, masterRobotRenderer;
let masterRobot, particleSystem, energyField;
let animationFrameId;

function initMasterRobot() {
    const canvas = document.getElementById('masterRobotCanvas');
    if (!canvas || typeof THREE === 'undefined') return;

    // Scene setup
    masterRobotScene = new THREE.Scene();
    masterRobotScene.fog = new THREE.Fog(0x0a0a0f, 50, 200);

    // Camera setup
    const hero = document.querySelector('.hero');
    const width = hero ? hero.offsetWidth : window.innerWidth;
    const height = hero ? hero.offsetHeight : window.innerHeight;
    
    masterRobotCamera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    masterRobotCamera.position.set(0, 2, 8);

    // Renderer setup
    masterRobotRenderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true
    });
    masterRobotRenderer.setSize(width, height);
    masterRobotRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    masterRobotRenderer.shadowMap.enabled = true;
    masterRobotRenderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // Lights
    const ambientLight = new THREE.AmbientLight(0xa855f7, 0.3);
    masterRobotScene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xa855f7, 1);
    directionalLight.position.set(5, 10, 5);
    directionalLight.castShadow = true;
    masterRobotScene.add(directionalLight);

    const pointLight1 = new THREE.PointLight(0x9333ea, 1, 100);
    pointLight1.position.set(-5, 3, 5);
    masterRobotScene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x7c3aed, 1, 100);
    pointLight2.position.set(5, 3, -5);
    masterRobotScene.add(pointLight2);

    // Create Master Robot
    const robotGroup = new THREE.Group();

    // Robot Head
    const headGeometry = new THREE.BoxGeometry(1.2, 1.2, 1.2);
    const headMaterial = new THREE.MeshStandardMaterial({
        color: 0xa855f7,
        emissive: 0x330066,
        metalness: 0.8,
        roughness: 0.2
    });
    const head = new THREE.Mesh(headGeometry, headMaterial);
    head.position.y = 2.5;
    head.castShadow = true;
    robotGroup.add(head);

    // Robot Eyes
    const eyeGeometry = new THREE.SphereGeometry(0.15, 16, 16);
    const eyeMaterial = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0xa855f7,
        emissiveIntensity: 2
    });
    
    const leftEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
    leftEye.position.set(-0.3, 2.6, 0.6);
    robotGroup.add(leftEye);

    const rightEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
    rightEye.position.set(0.3, 2.6, 0.6);
    robotGroup.add(rightEye);

    // Robot Body
    const bodyGeometry = new THREE.BoxGeometry(1.5, 2, 1);
    const bodyMaterial = new THREE.MeshStandardMaterial({
        color: 0x9333ea,
        emissive: 0x330066,
        metalness: 0.7,
        roughness: 0.3
    });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.position.y = 0.5;
    body.castShadow = true;
    robotGroup.add(body);

    // Robot Chest Panel
    const chestGeometry = new THREE.BoxGeometry(0.8, 0.6, 0.1);
    const chestMaterial = new THREE.MeshStandardMaterial({
        color: 0x7c3aed,
        emissive: 0x440088,
        emissiveIntensity: 1.5
    });
    const chest = new THREE.Mesh(chestGeometry, chestMaterial);
    chest.position.set(0, 1.2, 0.51);
    robotGroup.add(chest);

    // Robot Arms
    const armGeometry = new THREE.BoxGeometry(0.3, 1.5, 0.3);
    const armMaterial = new THREE.MeshStandardMaterial({
        color: 0xa855f7,
        emissive: 0x330066,
        metalness: 0.8,
        roughness: 0.2
    });

    const leftArm = new THREE.Mesh(armGeometry, armMaterial);
    leftArm.position.set(-1, 1, 0);
    leftArm.castShadow = true;
    robotGroup.add(leftArm);

    const rightArm = new THREE.Mesh(armGeometry, armMaterial);
    rightArm.position.set(1, 1, 0);
    rightArm.castShadow = true;
    robotGroup.add(rightArm);

    // Robot Hands
    const handGeometry = new THREE.BoxGeometry(0.4, 0.4, 0.4);
    const handMaterial = new THREE.MeshStandardMaterial({
        color: 0x9333ea,
        emissive: 0x440088,
        emissiveIntensity: 1.2
    });

    const leftHand = new THREE.Mesh(handGeometry, handMaterial);
    leftHand.position.set(-1, 0.2, 0);
    robotGroup.add(leftHand);

    const rightHand = new THREE.Mesh(handGeometry, handMaterial);
    rightHand.position.set(1, 0.2, 0);
    robotGroup.add(rightHand);

    // Robot Legs
    const legGeometry = new THREE.BoxGeometry(0.4, 1.5, 0.4);
    const legMaterial = new THREE.MeshStandardMaterial({
        color: 0x7c3aed,
        emissive: 0x330066,
        metalness: 0.7,
        roughness: 0.3
    });

    const leftLeg = new THREE.Mesh(legGeometry, legMaterial);
    leftLeg.position.set(-0.4, -1.2, 0);
    leftLeg.castShadow = true;
    robotGroup.add(leftLeg);

    const rightLeg = new THREE.Mesh(legGeometry, legMaterial);
    rightLeg.position.set(0.4, -1.2, 0);
    rightLeg.castShadow = true;
    robotGroup.add(rightLeg);

    // Store references for animation
    masterRobot = {
        group: robotGroup,
        head: head,
        body: body,
        leftEye: leftEye,
        rightEye: rightEye,
        leftArm: leftArm,
        rightArm: rightArm,
        leftHand: leftHand,
        rightHand: rightHand,
        chest: chest
    };

    masterRobotScene.add(robotGroup);

    // Particle System VFX
    const particleCount = 500;
    const particles = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
        positions[i] = (Math.random() - 0.5) * 20;
        positions[i + 1] = (Math.random() - 0.5) * 20;
        positions[i + 2] = (Math.random() - 0.5) * 20;

        const color = new THREE.Color();
        color.setHSL(0.75 + Math.random() * 0.1, 1, 0.5 + Math.random() * 0.5);
        colors[i] = color.r;
        colors[i + 1] = color.g;
        colors[i + 2] = color.b;
    }

    particles.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particles.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMaterial = new THREE.PointsMaterial({
        size: 0.1,
        vertexColors: true,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending
    });

    particleSystem = new THREE.Points(particles, particleMaterial);
    masterRobotScene.add(particleSystem);

    // Energy Field VFX
    const energyGeometry = new THREE.RingGeometry(2, 3, 32);
    const energyMaterial = new THREE.MeshBasicMaterial({
        color: 0xa855f7,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.3,
        blending: THREE.AdditiveBlending
    });
    
    energyField = new THREE.Mesh(energyGeometry, energyMaterial);
    energyField.rotation.x = -Math.PI / 2;
    energyField.position.y = -1.5;
    masterRobotScene.add(energyField);

    // Add multiple energy rings
    for (let i = 0; i < 3; i++) {
        const ring = energyField.clone();
        ring.position.y = -1.5 + i * 0.5;
        ring.material = energyMaterial.clone();
        ring.material.opacity = 0.2 - i * 0.05;
        masterRobotScene.add(ring);
    }

    // Mouse interaction
    let mouseX = 0, mouseY = 0;
    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth) * 2 - 1;
        mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    });

    // Animation loop
    function animate() {
        animationFrameId = requestAnimationFrame(animate);

        if (!masterRobot || !masterRobot.group) return;

        const time = Date.now() * 0.001;

        // Robot rotation and floating
        masterRobot.group.rotation.y = Math.sin(time * 0.5) * 0.2;
        masterRobot.group.position.y = Math.sin(time * 0.8) * 0.3;

        // Head rotation
        masterRobot.head.rotation.y = Math.sin(time) * 0.1 + mouseX * 0.3;
        masterRobot.head.rotation.x = Math.cos(time * 0.7) * 0.05 + mouseY * 0.2;

        // Eye pulsing
        const eyeScale = 1 + Math.sin(time * 3) * 0.2;
        masterRobot.leftEye.scale.set(1, eyeScale, 1);
        masterRobot.rightEye.scale.set(1, eyeScale, 1);

        // Arm swinging
        masterRobot.leftArm.rotation.x = Math.sin(time) * 0.3;
        masterRobot.rightArm.rotation.x = -Math.sin(time) * 0.3;

        // Chest panel pulsing
        masterRobot.chest.material.emissiveIntensity = 1.5 + Math.sin(time * 2) * 0.5;

        // Particle system rotation
        if (particleSystem) {
            particleSystem.rotation.y += 0.001;
            particleSystem.rotation.x += 0.0005;
        }

        // Energy field rotation and pulsing
        if (energyField) {
            energyField.rotation.z += 0.01;
            energyField.material.opacity = 0.3 + Math.sin(time * 2) * 0.1;
        }

        // Camera orbit
        masterRobotCamera.position.x = Math.cos(time * 0.3) * 2;
        masterRobotCamera.position.z = 8 + Math.sin(time * 0.3) * 1;
        masterRobotCamera.lookAt(masterRobot.group.position);

        masterRobotRenderer.render(masterRobotScene, masterRobotCamera);
    }

    animate();

    // Handle resize
    function handleResize() {
        const hero = document.querySelector('.hero');
        const width = hero ? hero.offsetWidth : window.innerWidth;
        const height = hero ? hero.offsetHeight : window.innerHeight;
        
        masterRobotCamera.aspect = width / height;
        masterRobotCamera.updateProjectionMatrix();
        masterRobotRenderer.setSize(width, height);
    }

    window.addEventListener('resize', handleResize);
}

// Page Load Timing
let pageLoadStartTime = performance.now();
let loaderShown = false;
const LOAD_THRESHOLD = 500; // Show loader only if load takes > 500ms

// Loading Screen with conditional display
function initLoader() {
    const loader = document.getElementById('loader');
    const loaderBar = document.getElementById('loaderBar');
    const loaderBinary = document.getElementById('loaderBinary');
    
    if (!loader || !loaderBar) return;
    
    // Check if page load is taking too long
    const checkLoadTime = () => {
        const loadTime = performance.now() - pageLoadStartTime;
        if (loadTime > LOAD_THRESHOLD && !loaderShown) {
            loaderShown = true;
            loader.style.display = 'flex';
            loader.classList.remove('hidden');
            animateLoader(loader, loaderBar, loaderBinary);
        } else if (loadTime <= LOAD_THRESHOLD) {
            // Hide loader immediately if load is fast
            setTimeout(() => {
                if (!loaderShown) {
                    loader.classList.add('hidden');
                    setTimeout(() => {
                        loader.style.display = 'none';
                    }, 500);
                }
            }, loadTime);
        }
    };
    
    // Check immediately and after threshold
    checkLoadTime();
    setTimeout(checkLoadTime, LOAD_THRESHOLD);
    
    // Hide loader when page is fully loaded
    if (document.readyState === 'complete') {
        hideLoader(loader);
    } else {
        window.addEventListener('load', () => {
            hideLoader(loader);
        });
    }
}

function animateLoader(loader, loaderBar, loaderBinary) {
    let progress = 0;
    const interval = setInterval(() => {
        // Smoother acceleration curve with exponential backoff
        const delta = Math.random() * (progress < 50 ? 20 : progress < 80 ? 12 : 5);
        progress += delta;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
        }
        loaderBar.style.width = progress + '%';
        
        // Generate binary code with smoother animation
        if (loaderBinary) {
            const binaryChars = '01';
            let binaryText = '';
            for (let i = 0; i < 20; i++) {
                binaryText += binaryChars[Math.floor(Math.random() * binaryChars.length)] + ' ';
            }
            loaderBinary.textContent = binaryText;
        }
    }, 150); // Slightly slower update for smoother feel
}

function hideLoader(loader) {
    if (!loader) return;
    // Smooth delayed fade-out with longer duration
    setTimeout(() => {
        loader.classList.add('hidden');
        setTimeout(() => {
            loader.style.display = 'none';
            loaderShown = false;
        }, 800); // Match CSS transition duration (0.8s)
    }, 200); // Shorter initial delay for snappier response
}

// Binary Code Background Animation (optimized)
function initBinaryBackground() {
    const binaryBackground = document.getElementById('binaryBackground');
    if (!binaryBackground) return;
    
    // Reduce columns on mobile for performance
    const isMobile = window.innerWidth <= 768;
    const columns = isMobile ? 10 : 20;
    const binaryChars = '01';
    
    for (let i = 0; i < columns; i++) {
        const column = document.createElement('div');
        column.className = 'binary-column';
        column.style.left = (i * (100 / columns)) + '%';
        column.style.animationDuration = (Math.random() * 3 + 2) + 's';
        column.style.animationDelay = Math.random() * 2 + 's';
        column.style.willChange = 'transform';
        
        let binaryText = '';
        const lines = isMobile ? 8 : Math.floor(Math.random() * 15) + 10;
        for (let j = 0; j < lines; j++) {
            let line = '';
            for (let k = 0; k < 8; k++) {
                line += binaryChars[Math.floor(Math.random() * binaryChars.length)];
            }
            binaryText += line + '<br>';
        }
        column.innerHTML = binaryText;
        binaryBackground.appendChild(column);
    }
    
    // Continuously update binary columns (less frequently for performance)
    setInterval(() => {
        const columns = binaryBackground.querySelectorAll('.binary-column');
        columns.forEach(column => {
            const lines = isMobile ? 8 : Math.floor(Math.random() * 15) + 10;
            let binaryText = '';
            for (let j = 0; j < lines; j++) {
                let line = '';
                for (let k = 0; k < 8; k++) {
                    line += binaryChars[Math.floor(Math.random() * binaryChars.length)];
                }
                binaryText += line + '<br>';
            }
            column.innerHTML = binaryText;
        });
    }, 8000); // Increased interval for better performance
}

// Slider Functionality
function initSliders() {
    // Team Slider
    const teamSlider = document.getElementById('teamSlider');
    const teamPrev = document.getElementById('teamPrev');
    const teamNext = document.getElementById('teamNext');
    
    if (teamSlider && teamPrev && teamNext) {
        let teamPosition = 0;
        const teamCardWidth = 280 + 30; // card width + gap
        
        teamNext.addEventListener('click', () => {
            const maxScroll = -(teamSlider.children.length - 3) * teamCardWidth;
            teamPosition = Math.max(teamPosition - teamCardWidth, maxScroll);
            teamSlider.style.transform = `translateX(${teamPosition}px)`;
        });
        
        teamPrev.addEventListener('click', () => {
            teamPosition = Math.min(teamPosition + teamCardWidth, 0);
            teamSlider.style.transform = `translateX(${teamPosition}px)`;
        });
    }
    
    // Sponsors Slider
    const sponsorsSlider = document.getElementById('sponsorsSlider');
    const sponsorsPrev = document.getElementById('sponsorsPrev');
    const sponsorsNext = document.getElementById('sponsorsNext');
    
    if (sponsorsSlider && sponsorsPrev && sponsorsNext) {
        let sponsorsPosition = 0;
        const sponsorCardWidth = 250 + 30;
        
        sponsorsNext.addEventListener('click', () => {
            const maxScroll = -(sponsorsSlider.children.length - 3) * sponsorCardWidth;
            sponsorsPosition = Math.max(sponsorsPosition - sponsorCardWidth, maxScroll);
            sponsorsSlider.style.transform = `translateX(${sponsorsPosition}px)`;
        });
        
        sponsorsPrev.addEventListener('click', () => {
            sponsorsPosition = Math.min(sponsorsPosition + sponsorCardWidth, 0);
            sponsorsSlider.style.transform = `translateX(${sponsorsPosition}px)`;
        });
    }
    
    // Memories Slider
    const memoriesSlider = document.getElementById('memoriesSlider');
    const memoriesPrev = document.getElementById('memoriesPrev');
    const memoriesNext = document.getElementById('memoriesNext');
    
    if (memoriesSlider && memoriesPrev && memoriesNext) {
        let memoriesPosition = 0;
        const memoryCardWidth = 400 + 30;
        
        memoriesNext.addEventListener('click', () => {
            const maxScroll = -(memoriesSlider.children.length - 2) * memoryCardWidth;
            memoriesPosition = Math.max(memoriesPosition - memoryCardWidth, maxScroll);
            memoriesSlider.style.transform = `translateX(${memoriesPosition}px)`;
        });
        
        memoriesPrev.addEventListener('click', () => {
            memoriesPosition = Math.min(memoriesPosition + memoryCardWidth, 0);
            memoriesSlider.style.transform = `translateX(${memoriesPosition}px)`;
        });
        
        // Auto-slide memories
        setInterval(() => {
            const maxScroll = -(memoriesSlider.children.length - 2) * memoryCardWidth;
            if (memoriesPosition <= maxScroll) {
                memoriesPosition = 0;
            } else {
                memoriesPosition -= memoryCardWidth;
            }
            memoriesSlider.style.transform = `translateX(${memoriesPosition}px)`;
        }, 4000);
    }
}

// Text Animation Effects
function initTextAnimations() {
    // Typing effect for hero title
    const typingTexts = document.querySelectorAll('.typing-text');
    typingTexts.forEach((text, index) => {
        const dataText = text.getAttribute('data-text');
        if (dataText) {
            const originalText = text.textContent;
            text.textContent = '';
            let charIndex = 0;
            setTimeout(() => {
                const typeInterval = setInterval(() => {
                    if (charIndex < dataText.length) {
                        text.textContent += dataText.charAt(charIndex);
                        charIndex++;
                    } else {
                        clearInterval(typeInterval);
                        // Remove cursor after typing
                        text.classList.add('complete');
                    }
                }, 100);
            }, index * 2000);
        }
    });
    
    // Animate text on scroll
    const animateTexts = document.querySelectorAll('.animate-text');
    const textObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'text-slide-in 1s ease-out';
                entry.target.style.opacity = '1';
            }
        });
    }, { threshold: 0.1 });
    
    animateTexts.forEach(text => {
        textObserver.observe(text);
    });
}

// Dropdown Menu Handling
function initDropdownMenus() {
    const dropdownItems = document.querySelectorAll('.nav-item-dropdown');
    
    dropdownItems.forEach(item => {
        const link = item.querySelector('.nav-link');
        const menu = item.querySelector('.dropdown-menu');
        
        if (link && menu) {
            link.addEventListener('click', (e) => {
                if (window.innerWidth <= 768) {
                    e.preventDefault();
                    e.stopPropagation();
                    // Toggle dropdown
                    item.classList.toggle('active');
                }
            });
        }
    });
    
    // Close dropdowns when clicking outside (desktop)
    document.addEventListener('click', (e) => {
        if (window.innerWidth > 768) {
            dropdownItems.forEach(item => {
                if (!item.contains(e.target)) {
                    const menu = item.querySelector('.dropdown-menu');
                    if (menu) {
                        menu.style.opacity = '0';
                        menu.style.visibility = 'hidden';
                    }
                }
            });
        } else {
            // On mobile, close dropdowns when clicking outside
            dropdownItems.forEach(item => {
                if (!item.contains(e.target)) {
                    item.classList.remove('active');
                }
            });
        }
    });
}

// AJAX Loading System
function initAjaxLoading() {
    const ajaxLinks = document.querySelectorAll('a[data-ajax="true"]');
    
    ajaxLinks.forEach(link => {
        link.addEventListener('click', async (e) => {
            e.preventDefault();
            const url = link.getAttribute('href');
            const ajaxLoadStart = performance.now();
            
            // Show loader if needed
            const loader = document.getElementById('loader');
            if (loader) {
                loader.style.display = 'flex';
                loader.classList.remove('hidden');
                loaderShown = true;
                const loaderBar = document.getElementById('loaderBar');
                const loaderBinary = document.getElementById('loaderBinary');
                animateLoader(loader, loaderBar, loaderBinary);
            }
            
            try {
                const response = await fetch(url);
                const html = await response.text();
                const parser = new DOMParser();
                const doc = parser.parseFromString(html, 'text/html');
                
                // Extract main content (everything between nav and footer)
                const nav = document.querySelector('nav');
                const footer = document.querySelector('footer');
                const newContent = doc.querySelector('body');
                
                // Find main content section
                const mainSections = Array.from(newContent.children).filter(
                    el => el.tagName !== 'NAV' && el.tagName !== 'FOOTER' && 
                    el.id !== 'loader' && el.className !== 'binary-background'
                );
                
                // Replace content
                if (nav && footer) {
                    const currentSections = Array.from(document.body.children).filter(
                        el => el.tagName !== 'NAV' && el.tagName !== 'FOOTER' && 
                        el.id !== 'loader' && el.className !== 'binary-background'
                    );
                    
                    currentSections.forEach(section => {
                        if (section.tagName === 'SCRIPT') return;
                        section.remove();
                    });
                    
                    mainSections.forEach(section => {
                        if (section.tagName === 'SCRIPT') return;
                        nav.insertAdjacentElement('afterend', section);
                    });
                }
                
                // Update URL without reload
                window.history.pushState({}, '', url);
                
                // Re-initialize page scripts
                setTimeout(() => {
                    initSliders();
                    initTextAnimations();
                    hideLoader(loader);
                }, 100);
                
            } catch (error) {
                console.error('AJAX load failed:', error);
                // Fallback to full page load
                window.location.href = url;
            }
        });
    });
    
    // Handle browser back/forward
    window.addEventListener('popstate', () => {
        window.location.reload();
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Initialize mobile menu first
    initMobileMenu();
    
    // Initialize smooth scrolling
    initSmoothScrolling();
    
    // Initialize loader with conditional display
    initLoader();
    
    // Initialize binary background
    initBinaryBackground();
    
    // Initialize AJAX loading
    initAjaxLoading();
    
    // Add smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Trigger initial animations
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        setTimeout(() => {
            heroContent.style.opacity = '1';
            heroContent.style.transform = 'translateY(0)';
        }, 100);
    }

    // Initialize 3D robot interactions
    initRobot3DInteractions();

    // Initialize Three.js Master Robot
    initMasterRobot();
    
    // Initialize sliders
    setTimeout(() => {
        initSliders();
    }, 2000);
    
    // Initialize text animations
    setTimeout(() => {
        initTextAnimations();
    }, 2500);
    
    // Initialize dropdown menus
    initDropdownMenus();
});

// Add ripple effect to buttons
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add CSS for ripple effect dynamically
const style = document.createElement('style');
style.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .nav-link.active {
        color: var(--purple-neon-1);
    }
    
    .nav-link.active::after {
        width: 100%;
    }
`;
document.head.appendChild(style);



