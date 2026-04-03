// script.js
document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Navbar Effect
    const navbar = document.querySelector('.navbar');
    
    // Check initial scroll
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    }
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            // Only remove if we aren't hardcoding it on courses.html
            // Check if page header exists (courses page logic)
            if(!document.querySelector('.page-header')) {
                navbar.classList.remove('scrolled');
            }
        }
    });

    // 2. Scroll Reveal Animations
    const revealElements = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const revealPoint = 100;

        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            
            if (elementTop < windowHeight - revealPoint) {
                el.classList.add('active');
            }
        });
    };

    // Trigger once on load
    revealOnScroll();
    window.addEventListener('scroll', revealOnScroll);

    // 3. 3D Tilt Effect for specific cards
    const courseCards = document.querySelectorAll('.course-card');
    
    courseCards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -5;
            const rotateY = ((x - centerX) / centerX) * 5;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)`;
            setTimeout(() => {
                if(!card.matches(':hover')) {
                    card.style.transform = '';
                }
            }, 300);
        });
    });

    // 4. Modal Logic (Login / Signup)
    const authModal = document.getElementById('authModal');
    const authBtns = document.querySelectorAll('.auth-btn');
    const closeModal = document.querySelector('.close-modal');
    
    const modalTitle = document.getElementById('modalTitle');
    const modalSubtitle = document.getElementById('modalSubtitle');
    const submitBtn = document.getElementById('submitBtn');
    const form = document.getElementById('authForm');
    const signupOnlyGroup = document.querySelector('.signup-only');
    const successMsg = document.querySelector('.auth-success-msg');
    
    // Open modal with specific type
    authBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const type = btn.getAttribute('data-auth'); // 'login' or 'signup'
            
            // Reset form UI just in case
            form.reset();
            form.classList.remove('hidden');
            successMsg.classList.add('hidden');
            
            if (type === 'signup') {
                modalTitle.textContent = 'Create an Account';
                modalSubtitle.textContent = 'Join 100k+ learners building the future.';
                submitBtn.textContent = 'Sign Up';
                signupOnlyGroup.classList.remove('hidden');
            } else {
                modalTitle.textContent = 'Welcome Back';
                modalSubtitle.textContent = 'Sign in to continue your learning journey.';
                submitBtn.textContent = 'Log In';
                signupOnlyGroup.classList.add('hidden');
            }
            
            authModal.classList.add('active');
        });
    });

    const closeAuthModal = () => authModal.classList.remove('active');

    closeModal.addEventListener('click', closeAuthModal);
    
    authModal.addEventListener('click', (e) => {
        if(e.target === authModal) {
            closeAuthModal();
        }
    });

    // Handle Form Submit
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Hide form and show success
        form.classList.add('hidden');
        successMsg.classList.remove('hidden');
        
        const isSignup = submitBtn.textContent === 'Sign Up';
        document.getElementById('successTitle').textContent = isSignup ? 'Account Created!' : 'Login Successful!';
        
        // Simulate redirect
        setTimeout(() => {
            closeAuthModal();
            setTimeout(() => {
                // Reset for next time
                form.classList.remove('hidden');
                successMsg.classList.add('hidden');
            }, 500);
        }, 2000);
    });

    // 5. Chatbot Logic
    const chatToggle = document.querySelector('.chat-toggle');
    const chatWindow = document.querySelector('.chat-window');
    const closeChat = document.querySelector('.close-chat');
    
    const chatInput = document.getElementById('chatInputArea');
    const sendChatBtn = document.getElementById('sendChat');
    const chatBody = document.getElementById('chatBody');

    // Toggle Chat visibility
    chatToggle.addEventListener('click', () => {
        chatWindow.classList.toggle('hidden');
        if(!chatWindow.classList.contains('hidden')) {
            chatInput.focus();
        }
    });

    closeChat.addEventListener('click', () => {
        chatWindow.classList.add('hidden');
    });

    const appendMessage = (text, sender) => {
        const msgDiv = document.createElement('div');
        msgDiv.classList.add('chat-msg', sender === 'user' ? 'user-msg' : 'bot-msg');
        msgDiv.innerHTML = `<div class="msg-content">${text}</div>`;
        chatBody.appendChild(msgDiv);
        chatBody.scrollTop = chatBody.scrollHeight;
    };

    const handleChatSubmit = () => {
        const val = chatInput.value.trim();
        if(!val) return;
        
        // Add user msg
        appendMessage(val, 'user');
        chatInput.value = '';

        // Simulate Bot thinking then replying
        setTimeout(() => {
            let reply = "I can help you find a course! Are you interested in Frontend, Backend, or Data Science?";
            
            const lower = val.toLowerCase();
            if(lower.includes('front')) reply = "Awesome! Check out our 'Advanced UI/UX with Modern CSS' course.";
            else if (lower.includes('back') || lower.includes('node')) reply = "We have a great Scalable Node.js course for you.";
            else if (lower.includes('python') || lower.includes('data')) reply = "Python for Data Professionals is our top rated course!";
            else if (lower.includes('price') || lower.includes('cost')) reply = "Our courses range from $39.99 to $120.00. We also have sales frequently!";
            
            appendMessage(reply, 'bot');
        }, 1000);
    };

    sendChatBtn.addEventListener('click', handleChatSubmit);
    
    chatInput.addEventListener('keypress', (e) => {
        if(e.key === 'Enter') {
            handleChatSubmit();
        }
    });
});
