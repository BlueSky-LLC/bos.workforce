// ==========================================
// THEME TOGGLE
// ==========================================

const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Check for saved theme preference or default to light theme
const currentTheme = localStorage.getItem('theme') || 'light-theme';
body.className = currentTheme;

themeToggle.addEventListener('click', () => {
    if (body.classList.contains('light-theme')) {
        body.classList.replace('light-theme', 'dark-theme');
        localStorage.setItem('theme', 'dark-theme');
    } else {
        body.classList.replace('dark-theme', 'light-theme');
        localStorage.setItem('theme', 'light-theme');
    }
});

// ==========================================
// ANIMATED COUNTER
// ==========================================

function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16); // 60fps
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = formatNumber(target);
            clearInterval(timer);
        } else {
            element.textContent = formatNumber(Math.floor(current));
        }
    }, 16);
}

function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toFixed(1);
}

// ==========================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ==========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationPlayState = 'running';
            
            // Animate counters when they become visible
            const counterElements = entry.target.querySelectorAll('.stat-number[data-target], .kpi-value[data-target]');
            counterElements.forEach(element => {
                const target = parseFloat(element.getAttribute('data-target'));
                if (target && !element.classList.contains('counted')) {
                    element.classList.add('counted');
                    animateCounter(element, target);
                }
            });
            
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all animated elements
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll(
        '.fade-in, .slide-up, .fade-in-up, .fade-in-right, .fade-in-left, .fade-in-scale, .stat-item, .kpi-card'
    );
    
    animatedElements.forEach(element => {
        element.style.animationPlayState = 'paused';
        observer.observe(element);
    });
});

// ==========================================
// SMOOTH SCROLL WITH OFFSET
// ==========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80; // Offset for fixed header if any
            const targetPosition = target.offsetTop - offset;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ==========================================
// PARALLAX EFFECT FOR HERO ORBS
// ==========================================

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const orbs = document.querySelectorAll('.gradient-orb');
    
    orbs.forEach((orb, index) => {
        const speed = 0.5 + (index * 0.2);
        const yPos = -(scrolled * speed);
        orb.style.transform = `translateY(${yPos}px)`;
    });
});

// ==========================================
// CHART SEGMENT INTERACTION
// ==========================================

const chartSegments = document.querySelectorAll('.chart-segment');
const legendItems = document.querySelectorAll('.legend-item');

chartSegments.forEach((segment, index) => {
    segment.addEventListener('mouseenter', () => {
        // Highlight corresponding legend item
        legendItems[index]?.classList.add('highlighted');
    });
    
    segment.addEventListener('mouseleave', () => {
        legendItems[index]?.classList.remove('highlighted');
    });
});

legendItems.forEach((item, index) => {
    item.addEventListener('mouseenter', () => {
        // Highlight corresponding chart segment
        chartSegments[index]?.style.opacity = '1';
        chartSegments[index]?.style.strokeWidth = '70';
    });
    
    item.addEventListener('mouseleave', () => {
        chartSegments[index]?.style.opacity = '';
        chartSegments[index]?.style.strokeWidth = '60';
    });
});

// ==========================================
// TECH ITEM RANDOM HIGHLIGHT
// ==========================================

function randomHighlight() {
    const techItems = document.querySelectorAll('.tech-item');
    const randomIndex = Math.floor(Math.random() * techItems.length);
    const randomItem = techItems[randomIndex];
    
    randomItem.style.transform = 'scale(1.1)';
    randomItem.style.background = 'var(--gradient-1)';
    randomItem.style.color = 'white';
    
    setTimeout(() => {
        randomItem.style.transform = '';
        randomItem.style.background = '';
        randomItem.style.color = '';
    }, 1000);
}

// Randomly highlight tech items every 3 seconds
setInterval(randomHighlight, 3000);

// ==========================================
// PROGRESS BAR ON SCROLL
// ==========================================

const progressBar = document.createElement('div');
progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    height: 4px;
    background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
    width: 0%;
    z-index: 9999;
    transition: width 0.1s ease;
`;
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.pageYOffset / windowHeight) * 100;
    progressBar.style.width = scrolled + '%';
});

// ==========================================
// BUTTON CLICK EFFECTS
// ==========================================

document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.5);
            left: ${x}px;
            top: ${y}px;
            pointer-events: none;
            animation: ripple-effect 0.6s ease-out;
        `;
        
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple-effect {
        from {
            transform: scale(0);
            opacity: 1;
        }
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .legend-item.highlighted {
        transform: translateX(15px) scale(1.05);
        box-shadow: var(--shadow-lg);
    }
`;
document.head.appendChild(style);

// ==========================================
// COPY TO CLIPBOARD FUNCTIONALITY
// ==========================================

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification('Copied to clipboard!');
    });
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        background: var(--gradient-1);
        color: white;
        padding: 1rem 2rem;
        border-radius: var(--radius-md);
        box-shadow: var(--shadow-xl);
        z-index: 10000;
        animation: slideInUp 0.3s ease, slideOutDown 0.3s ease 2.7s;
    `;
    
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 3000);
}

const notificationStyle = document.createElement('style');
notificationStyle.textContent = `
    @keyframes slideInUp {
        from {
            transform: translateY(100px);
            opacity: 0;
        }
        to {
            transform: translateY(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutDown {
        from {
            transform: translateY(0);
            opacity: 1;
        }
        to {
            transform: translateY(100px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(notificationStyle);

// ==========================================
// TIMELINE PROGRESS INDICATOR
// ==========================================

window.addEventListener('scroll', () => {
    const timelineItems = document.querySelectorAll('.timeline-item');
    const windowHeight = window.innerHeight;
    
    timelineItems.forEach(item => {
        const rect = item.getBoundingClientRect();
        const isVisible = rect.top < windowHeight * 0.75 && rect.bottom > 0;
        
        if (isVisible) {
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }
    });
});

// ==========================================
// FEATURE CARD STAGGER ANIMATION
// ==========================================

const featureCards = document.querySelectorAll('.feature-card');
featureCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
});

// ==========================================
// KPI CARDS PULSE ON HOVER
// ==========================================

document.querySelectorAll('.kpi-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.animation = 'pulse 0.5s ease';
    });
    
    card.addEventListener('animationend', function() {
        this.style.animation = '';
    });
});

// ==========================================
// DYNAMIC GRADIENT BACKGROUND
// ==========================================

let hue = 0;
setInterval(() => {
    hue = (hue + 1) % 360;
    document.documentElement.style.setProperty('--dynamic-hue', hue);
}, 50);

// ==========================================
// TYPING EFFECT FOR HERO TITLE (OPTIONAL)
// ==========================================

function typeWriter(element, text, speed = 50) {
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

// Uncomment to enable typing effect
// const heroTitle = document.querySelector('.hero-title');
// const originalText = heroTitle.textContent;
// typeWriter(heroTitle, originalText);

// ==========================================
// DOWNLOAD PDF FUNCTIONALITY
// ==========================================

document.querySelectorAll('.btn').forEach(btn => {
    if (btn.textContent.includes('Download')) {
        btn.addEventListener('click', () => {
            showNotification('PDF download will be available soon!');
        });
    }
    
    if (btn.textContent.includes('Schedule') || btn.textContent.includes('Demo')) {
        btn.addEventListener('click', () => {
            showNotification('Redirecting to calendar booking...');
            setTimeout(() => {
                // window.location.href = 'https://calendly.com/your-link';
            }, 1500);
        });
    }
});

// ==========================================
// LAZY LOADING FOR IMAGES (IF ANY)
// ==========================================

const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.classList.add('loaded');
            observer.unobserve(img);
        }
    });
});

document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
});

// ==========================================
// PERFORMANCE MONITORING
// ==========================================

if ('performance' in window) {
    window.addEventListener('load', () => {
        const perfData = performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`Page loaded in ${pageLoadTime}ms`);
    });
}

// ==========================================
// ACCESSIBILITY ENHANCEMENTS
// ==========================================

// Add keyboard navigation for cards
document.querySelectorAll('.feature-card, .summary-card, .kpi-card').forEach(card => {
    card.setAttribute('tabindex', '0');
    
    card.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            card.click();
        }
    });
});

// ==========================================
// MOBILE MENU (IF NEEDED IN FUTURE)
// ==========================================

const mobileMenuToggle = document.createElement('button');
mobileMenuToggle.className = 'mobile-menu-toggle';
mobileMenuToggle.innerHTML = '☰';
mobileMenuToggle.style.cssText = `
    display: none;
    position: fixed;
    top: 2rem;
    left: 2rem;
    width: 48px;
    height: 48px;
    border: none;
    border-radius: 50%;
    background: var(--gradient-1);
    color: white;
    font-size: 1.5rem;
    cursor: pointer;
    z-index: 1000;
`;

// Show mobile menu on small screens
if (window.innerWidth < 768) {
    document.body.appendChild(mobileMenuToggle);
    mobileMenuToggle.style.display = 'flex';
}

// ==========================================
// PRINT STYLES TRIGGER
// ==========================================

window.addEventListener('beforeprint', () => {
    document.body.classList.add('printing');
});

window.addEventListener('afterprint', () => {
    document.body.classList.remove('printing');
});

// ==========================================
// EASTER EGG: KONAMI CODE
// ==========================================

const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIndex = 0;

document.addEventListener('keydown', (e) => {
    if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
            activateEasterEgg();
            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
});

function activateEasterEgg() {
    document.body.style.animation = 'rainbow 2s linear infinite';
    showNotification('🎉 Easter Egg Activated! You found the secret!');
    
    setTimeout(() => {
        document.body.style.animation = '';
    }, 5000);
}

const rainbowStyle = document.createElement('style');
rainbowStyle.textContent = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(rainbowStyle);

// ==========================================
// INITIALIZE ON PAGE LOAD
// ==========================================

console.log('%c🚀 Workforce Monitoring Analytics', 'font-size: 24px; font-weight: bold; color: #667eea;');
console.log('%c$1M Implementation Blueprint Loaded', 'font-size: 14px; color: #764ba2;');
console.log('%cBuilt with expertise from 20+ years at McKinsey, Apple, Accenture, Google, Meta & Amazon', 'font-size: 12px; color: #4facfe;');

// Analytics tracking (placeholder)
function trackEvent(category, action, label) {
    console.log(`Event tracked: ${category} - ${action} - ${label}`);
    // Integrate with Google Analytics, Mixpanel, etc.
}

// Track button clicks
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', () => {
        trackEvent('Button', 'Click', btn.textContent);
    });
});

// Track section views
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const sectionName = entry.target.className.split(' ')[1] || 'unknown';
            trackEvent('Section', 'View', sectionName);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.section').forEach(section => {
    sectionObserver.observe(section);
});

console.log('✅ All scripts initialized successfully!');