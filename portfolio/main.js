const projects = [
    {
        title: "Real-Time Fuel Prediction",
        category: "ai",
        description: "Predicting fuel consumption patterns using real-time data analysis and machine learning models.",
        link: "https://github.com/himanshikana/real-time-fuel-prediction",
        icon: "⛽"
    },
    {
        title: "Smart AI Museum",
        category: "ai",
        description: "An interactive museum system featuring face recognition, chatbot assistance, and automated event management.",
        link: "https://github.com/himanshikana/smart_-ai-museum",
        icon: "🏛️"
    },
    {
        title: "Groundwater Irrigation",
        category: "data",
        description: "Smart irrigation system leveraging groundwater level monitoring for sustainable agriculture.",
        link: "https://github.com/himanshikana/ground_water_level_irrigation",
        icon: "💧"
    },
    {
        title: "Jaicob Chatbot",
        category: "ai",
        description: "A specialized data science chatbot designed to assist with technical queries and data processing tasks.",
        link: "https://github.com/himanshikana/jaicob-data-science-chatbot-",
        icon: "🤖"
    },
    {
        title: "Fake Voice Detection",
        category: "ai",
        description: "Deep learning based system for identifying computer-generated voices and preventing audio spoofing.",
        link: "https://github.com/himanshikana/a-computer-genereated-voice-fake-voice-detection-using-deep-learning",
        icon: "🎙️"
    },
    {
        title: "Daily Transactions",
        category: "data",
        description: "Analysis and visualization of daily financial transactions to track spending habits and budget trends.",
        link: "https://github.com/himanshikana/daily-transactions",
        icon: "📊"
    }
];

const roles = [
    "Aspiring Data Analyst",
    "CSE Student",
    "ML Enthusiast",
    "Data Storyteller"
];

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initial State
    const loader = document.getElementById('loader');
    const typewriterElement = document.getElementById('typewriter');
    const dot = document.querySelector('.cursor-dot');
    const outline = document.querySelector('.cursor-outline');

    // 2. Custom Cursor (Smoother)
    let mouseX = 0, mouseY = 0;
    let outlineX = 0, outlineY = 0;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
    });

    function animateCursor() {
        outlineX += (mouseX - outlineX) * 0.15;
        outlineY += (mouseY - outlineY) * 0.15;
        outline.style.transform = `translate(${outlineX - 20}px, ${outlineY - 20}px)`;
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Interaction states
    document.querySelectorAll('a, button, .filter-btn').forEach(el => {
        el.addEventListener('mouseenter', () => {
            outline.style.width = '70px';
            outline.style.height = '70px';
            outline.style.background = 'rgba(102, 252, 241, 0.1)';
            outline.style.borderColor = 'transparent';
        });
        el.addEventListener('mouseleave', () => {
            outline.style.width = '40px';
            outline.style.height = '40px';
            outline.style.background = 'transparent';
            outline.style.borderColor = 'var(--primary)';
        });
    });

    // 3. Typewriter Refined
    let roleIdx = 0;
    let charIdx = 0;
    let isDeleting = false;

    function type() {
        const currentRole = roles[roleIdx];
        if (isDeleting) {
            typewriterElement.textContent = currentRole.substring(0, charIdx--);
        } else {
            typewriterElement.textContent = currentRole.substring(0, charIdx++);
        }

        let speed = isDeleting ? 40 : 100;

        if (!isDeleting && charIdx === currentRole.length + 1) {
            isDeleting = true;
            speed = 2000; // Delay after finish
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            roleIdx = (roleIdx + 1) % roles.length;
            speed = 500;
        }
        setTimeout(type, speed);
    }

    // 4. Project Logic
    const projectsContainer = document.getElementById('projects-container');
    const filterBtns = document.querySelectorAll('.filter-btn');

    function renderProjects(category = 'all') {
        projectsContainer.innerHTML = '';
        const filtered = category === 'all'
            ? projects
            : projects.filter(p => p.category === category);

        filtered.forEach((p, i) => {
            const card = document.createElement('div');
            card.className = 'project-card';
            card.setAttribute('data-aos', 'fade-up');
            card.setAttribute('data-aos-delay', i * 50);
            card.innerHTML = `
                <span class="project-icon">${p.icon}</span>
                <h4>${p.title}</h4>
                <p>${p.description}</p>
                <a href="${p.link}" target="_blank" class="project-link">View Repo →</a>
            `;
            projectsContainer.appendChild(card);
        });

        // Initialize Tilt for new elements
        if (window.VanillaTilt) {
            VanillaTilt.init(document.querySelectorAll(".project-card"), {
                max: 10,
                speed: 400,
                glare: true,
                "max-glare": 0.3
            });
        }
    }

    // 5. App Initialization after Loader
    function initApp() {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
            // Start typewriter
            type();
            // Init AOS
            AOS.init({
                duration: 1000,
                once: true,
                easing: 'ease-out-quad'
            });
            // Initial render
            renderProjects();
        }, 800);
    }

    window.addEventListener('load', initApp);

    // Filtering logic
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderProjects(btn.dataset.filter);
        });
    });

    // Nav Scroll
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('.glass-nav');
        if (window.scrollY > 50) nav.classList.add('scrolled');
        else nav.classList.remove('scrolled');
    });
});
