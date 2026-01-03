document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    // Note: We need to add a hamburger menu icon to the HTML first for this to work effectively.
    // For now, I'll inject the hamburger button and add the functionality.

    const headerContainer = document.querySelector('header .container');
    const nav = document.querySelector('nav');
    const navMenu = document.querySelector('.nav-menu');

    // Create Hamburger Button
    const hamburger = document.createElement('div');
    hamburger.className = 'hamburger';
    hamburger.innerHTML = '<i class="fa-solid fa-bars"></i>';
    hamburger.style.fontSize = '1.5rem';
    hamburger.style.cursor = 'pointer';
    hamburger.style.display = 'none'; // Hidden on desktop

    // Insert hamburger before contact button or after logo
    // Let's insert it before the contact btn so it's between logo and contact btn, or adjust flex order
    // Actually, usually it's on the right.
    // Let's simply append it to container and control visibility with CSS
    headerContainer.appendChild(hamburger);

    // CSS for Hamburger and Mobile Menu
    const style = document.createElement('style');
    style.innerHTML = `
        @media (max-width: 768px) {
            .hamburger {
                display: block !important;
                margin-left: auto;
                margin-right: 20px;
                color: var(--color-primary);
            }
            .nav-menu {
                position: fixed;
                top: 80px;
                left: 0;
                width: 100%;
                background-color: white;
                flex-direction: column;
                align-items: center;
                gap: 20px;
                padding: 40px 0;
                box-shadow: 0 5px 10px rgba(0,0,0,0.1);
                /* Hidden by default */
                display: none; 
            }
            .nav-menu.active {
                display: flex;
            }
            .contact-btn {
                display: none; /* Hide contact button on mobile header if space is tight, or keep it */
            }
             /* Optional: keep contact btn but smaller? -> simplified: hide/integrate into menu */
             /* Integrating Contact Btn into menu for mobile */
             .nav-menu .mobile-contact {
                 display: block;
             }
        }
    `;
    document.head.appendChild(style);

    // Toggle Function
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = hamburger.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.querySelector('i').classList.remove('fa-times');
            hamburger.querySelector('i').classList.add('fa-bars');
        });
    });
});
