// منتظر بارگذاری کامل صفحه
document.addEventListener('DOMContentLoaded', function() {
    
    // ==================== منوی موبایل ====================
    const menuBtn = document.querySelector('.menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    menuBtn.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        menuBtn.querySelector('i').classList.toggle('fa-bars');
        menuBtn.querySelector('i').classList.toggle('fa-times');
    });
    
    // بستن منو با کلیک روی لینک
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuBtn.querySelector('i').classList.remove('fa-times');
            menuBtn.querySelector('i').classList.add('fa-bars');
        });
    });
    
    // ==================== اسکرول ناوبری ====================
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // فعال کردن لینک بخش فعال
        const sections = document.querySelectorAll('section');
        const navItems = document.querySelectorAll('.nav-links a');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
            }
        });
    });
    
    // ==================== انیمیشن شمارنده ====================
    function animateCounter(element, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const value = Math.floor(progress * (end - start) + start);
            element.textContent = value;
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }
    
    // ==================== انیمیشن اسکرول ====================
    function checkScroll() {
        const elements = document.querySelectorAll('.about-text p, .portfolio-item, .teaching-card, .skill-category');
        
        elements.forEach(element => {
            const elementTop = element.getAttribute('data-animated') 
                ? element.getAttribute('data-animated') 
                : element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100) {
                if (element.classList.contains('about-text')) {
                    element.querySelectorAll('p').forEach((p, index) => {
                        setTimeout(() => {
                            p.style.opacity = '1';
                            p.style.transform = 'translateX(0)';
                        }, index * 300);
                    });
                } else {
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                    element.setAttribute('data-animated', 'true');
                }
                
                // اگر عنصر شمارنده است
                if (element.classList.contains('stat-number')) {
                    const count = parseInt(element.getAttribute('data-count'));
                    animateCounter(element, 0, count, 2000);
                }
            }
        });
        
        // انیمیشن مهارت‌ها
        const skills = document.querySelectorAll('.skill-level');
        skills.forEach(skill => {
            const skillTop = skill.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (skillTop < windowHeight - 100 && !skill.getAttribute('data-animated')) {
                const width = skill.style.width;
                skill.style.width = '0';
                setTimeout(() => {
                    skill.style.transition = 'width 1.5s ease-in-out';
                    skill.style.width = width;
                    skill.setAttribute('data-animated', 'true');
                }, 500);
            }
        });
    }
    
    // اجرای اولیه و هنگام اسکرول
    checkScroll();
    window.addEventListener('scroll', checkScroll);
    
    // ==================== فرم تماس ====================
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // جمع‌آوری داده‌ها
            const formData = {
                name: this.querySelector('input[type="text"]').value,
                email: this.querySelector('input[type="email"]').value,
                subject: this.querySelectorAll('input[type="text"]')[1].value,
                message: this.querySelector('textarea').value
            };
            
            // در اینجا می‌توانید داده‌ها را به سرور ارسال کنید
            console.log('فرم ارسال شد:', formData);
            
            // نمایش پیام موفقیت
            alert('پیام شما با موفقیت ارسال شد! به زودی با شما تماس می‌گیرم.');
            
            // ریست فرم
            this.reset();
        });
    }
    
    // ==================== افکت تایپ ====================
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
    
    // تایپ کردن متن عنوان
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        setTimeout(() => {
            typeWriter(heroTitle, originalText, 50);
        }, 1000);
    }
    
    // ==================== دکمه بازگشت به بالا ====================
    // ایجاد دکمه
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    scrollTopBtn.className = 'scroll-top-btn';
    document.body.appendChild(scrollTopBtn);
    
    // استایل دکمه
    scrollTopBtn.style.position = 'fixed';
    scrollTopBtn.style.bottom = '30px';
    scrollTopBtn.style.left = '30px';
    scrollTopBtn.style.width = '50px';
    scrollTopBtn.style.height = '50px';
    scrollTopBtn.style.backgroundColor = 'var(--gold)';
    scrollTopBtn.style.color = 'var(--black)';
    scrollTopBtn.style.border = 'none';
    scrollTopBtn.style.borderRadius = '50%';
    scrollTopBtn.style.fontSize = '1.2rem';
    scrollTopBtn.style.cursor = 'pointer';
    scrollTopBtn.style.display = 'none';
    scrollTopBtn.style.zIndex = '1000';
    scrollTopBtn.style.boxShadow = '0 4px 15px rgba(212, 175, 55, 0.3)';
    scrollTopBtn.style.transition = 'all 0.3s ease';
    
    scrollTopBtn.addEventListener('mouseover', function() {
        this.style.transform = 'scale(1.1)';
        this.style.boxShadow = '0 6px 20px rgba(212, 175, 55, 0.5)';
    });
    
    scrollTopBtn.addEventListener('mouseout', function() {
        this.style.transform = 'scale(1)';
        this.style.boxShadow = '0 4px 15px rgba(212, 175, 55, 0.3)';
    });
    
    // نمایش/مخفی کردن دکمه
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            scrollTopBtn.style.display = 'flex';
            scrollTopBtn.style.alignItems = 'center';
            scrollTopBtn.style.justifyContent = 'center';
        } else {
            scrollTopBtn.style.display = 'none';
        }
    });
    
    // عملکرد دکمه
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // ==================== افکت Hover روی کارت‌ها ====================
    const cards = document.querySelectorAll('.portfolio-item, .teaching-card, .contact-item');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.zIndex = '10';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.zIndex = '1';
        });
    });
    
    // ==================== تغییر رنگ فعال منو ====================
    // اضافه کردن کلاس active به لینک خانه به طور پیش‌فرض
    document.querySelector('.nav-links a[href="#home"]').classList.add('active');
    
    // ==================== شبیه‌سازی بارگذاری ====================
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
        
        // شروع انیمیشن شمارنده‌ها بعد از بارگذاری
        setTimeout(() => {
            const stats = document.querySelectorAll('.stat-number');
            stats.forEach(stat => {
                const count = parseInt(stat.getAttribute('data-count'));
                animateCounter(stat, 0, count, 2000);
            });
        }, 1500);
    });
    
    // ==================== انیمیشن اسکرول پارالاکس ====================
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        const heroContent = document.querySelector('.hero-content');
        
        if (hero && heroContent) {
            const rate = scrolled * -0.5;
            hero.style.backgroundPosition = `center ${rate}px`;
            
            // افکت محو شدن مختصر
            if (scrolled > 100) {
                heroContent.style.opacity = 1 - (scrolled / 500);
            } else {
                heroContent.style.opacity = 1;
            }
        }
    });
    
    // ==================== سیستم موضوع تاریک/روشن (اضافی) ====================
    // این قسمت می‌تواند برای اضافه کردن حالت روشن استفاده شود
    const themeToggle = document.createElement('button');
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    themeToggle.className = 'theme-toggle';
    document.querySelector('.navbar .container').appendChild(themeToggle);
    
    // استایل دکمه تغییر تم
    themeToggle.style.background = 'transparent';
    themeToggle.style.border = '1px solid var(--gold)';
    themeToggle.style.color = 'var(--gold)';
    themeToggle.style.width = '40px';
    themeToggle.style.height = '40px';
    themeToggle.style.borderRadius = '50%';
    themeToggle.style.cursor = 'pointer';
    themeToggle.style.marginRight = '20px';
    themeToggle.style.display = 'flex';
    themeToggle.style.alignItems = 'center';
    themeToggle.style.justifyContent = 'center';
    themeToggle.style.transition = 'all 0.3s ease';
    
    themeToggle.addEventListener('mouseover', function() {
        this.style.backgroundColor = 'rgba(212, 175, 55, 0.1)';
    });
    
    themeToggle.addEventListener('mouseout', function() {
        this.style.backgroundColor = 'transparent';
    });
    
    // ==================== انیمیشن موجی برای دکمه‌ها ====================
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const x = e.clientX - e.target.offsetLeft;
            const y = e.clientY - e.target.offsetTop;
            
            const ripple = document.createElement('span');
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.backgroundColor = 'rgba(255, 255, 255, 0.5)';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple 0.6s linear';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.style.width = '100px';
            ripple.style.height = '100px';
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // اضافه کردن استایل انیمیشن موجی
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        .btn {
            position: relative;
            overflow: hidden;
        }
        
        /* انیمیشن ورود عناصر */
        .about-text p, .portfolio-item, .teaching-card, .skill-category {
            transition: opacity 0.8s ease, transform 0.8s ease;
        }
    `;
    document.head.appendChild(style);
    
    // ==================== نمایش تاریخ فعلی در فوتر ====================
    const footer = document.querySelector('.footer p:first-child');
    if (footer) {
        const currentYear = new Date().getFullYear();
        footer.innerHTML = footer.innerHTML.replace('2024', currentYear);
    }
});

// تابع برای تولید رنگ طلایی تصادفی (افکت زیبا)
function generateGoldGradient() {
    const goldShades = [
        '#D4AF37', '#FFD700', '#F4D03F', '#FFDF00', '#CFB53B'
    ];
    const randomIndex = Math.floor(Math.random() * goldShades.length);
    return `linear-gradient(45deg, ${goldShades[randomIndex]}, ${goldShades[(randomIndex + 1) % goldShades.length]})`;
}

// اعمال گرادینت تصادفی به برخی عناصر
document.addEventListener('DOMContentLoaded', function() {
    const goldElements = document.querySelectorAll('.gold-text, .btn-primary');
    goldElements.forEach(element => {
        if (Math.random() > 0.7) { // 30% شانس برای اعمال گرادینت
            element.style.background = generateGoldGradient();
            element.style.webkitBackgroundClip = 'text';
            element.style.webkitTextFillColor = 'transparent';
        }
    });
});

// تابع برای ارسال فرم به سرور (شبیه‌سازی)
async function submitForm(formData) {
    // در واقعیت، اینجا درخواست fetch به سرور ارسال می‌شود
    try {
        // شبیه‌سازی تاخیر شبکه
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // شبیه‌سازی پاسخ موفق
        return {
            success: true,
            message: 'پیام شما با موفقیت ارسال شد!'
        };
    } catch (error) {
        return {
            success: false,
            message: 'خطا در ارسال پیام. لطفا دوباره تلاش کنید.'
        };
    }
}

// فعال کردن انیمیشن‌ها هنگام اسکرول
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

// مشاهده عناصر برای انیمیشن
document.querySelectorAll('.about-text p, .portfolio-item, .teaching-card').forEach(el => {
    observer.observe(el);
});