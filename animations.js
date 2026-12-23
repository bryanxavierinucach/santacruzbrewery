document.documentElement.classList.add('motion-enabled');

const whatsapp = document.createElement('a');
whatsapp.className = 'whatsapp-float';
whatsapp.href = 'https://api.whatsapp.com/send/?phone=593984295295&text=Hola+Santa+Cruz+Brewery%2C+quiero+recibir+informaci%C3%B3n.&type=phone_number&app_absent=0';
whatsapp.target = '_blank';
whatsapp.rel = 'noopener noreferrer';
whatsapp.setAttribute('aria-label', 'Contáctanos por WhatsApp (abre en otra pestaña)');
whatsapp.innerHTML = `
    <span aria-hidden="true">Contáctanos</span>
    <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0a11.8 11.8 0 0 0-10.2 17.7L0 24l6.5-1.7A11.9 11.9 0 1 0 12 0zm0 21.8a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.9 1 1-3.8-.3-.4A9.9 9.9 0 1 1 12 21.8z"/>
        <path d="M9 6.5c-.2-.5-.4-.5-.7-.5h-.6c-.3 0-.6.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3a13.1 13.1 0 0 0 5.2 4.6c1.3.5 1.8.5 2.5.4.8-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4l-2.5-1.3c-.4-.2-.6-.3-.8.1l-.8 1c-.2.3-.4.3-.7.1-1.8-.8-3-1.9-3.8-3.4-.2-.3 0-.5.2-.7l.6-.8c.1-.2.1-.4 0-.6z"/>
    </svg>`;
document.body.append(whatsapp);

whatsapp.addEventListener('pointerenter', () => whatsapp.classList.remove('tooltip-dismissed'));
whatsapp.addEventListener('focus', () => whatsapp.classList.remove('tooltip-dismissed'));
document.addEventListener('keydown', event => {
    if (event.key === 'Escape') whatsapp.classList.add('tooltip-dismissed');
});

function trackPhoto(frame) {
    const image = frame.querySelector('img');
    const status = document.createElement('span');
    status.className = 'photo-load-status';
    status.setAttribute('role', 'status');
    frame.append(status);

    const timer = setTimeout(() => {
        status.classList.add('is-loading');
        status.textContent = 'Cargando imagen…';
    }, 300);

    function updateStatus() {
        clearTimeout(timer);
        status.classList.remove('is-loading');
        status.textContent = image.naturalWidth ? '' : 'No se pudo cargar la imagen.';
    }

    image.addEventListener('load', updateStatus);
    image.addEventListener('error', updateStatus);
    if (image.complete) updateStatus();
}

const photoFrames = document.querySelectorAll('[data-loading-image]');
if (photoFrames.length && 'IntersectionObserver' in window) {
    const photos = new IntersectionObserver(entries => {
        for (const entry of entries) {
            if (entry.isIntersecting) {
                photos.unobserve(entry.target);
                trackPhoto(entry.target);
            }
        }
    });
    photoFrames.forEach(frame => photos.observe(frame));
} else {
    photoFrames.forEach(trackPhoto);
}

document.addEventListener('DOMContentLoaded', () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) return;

    const revealSelectors = [
        '.featured-header', '.products-item', '.hero-art-content', '.hero-art-image',
        '.about-text', '.about-image', '.mv-card', '.values-header', '.value-card',
        '.process-header', '.process-step', '.cta-container',
        '.beer-detail-art', '.beer-detail-content',
        '.plant-intro-copy', '.plant-intro-photo', '.plant-section-heading',
        '.plant-package', '.plant-flexibility-copy', '.plant-flexibility-photos',
        '.plant-gallery-item', '.plant-agencies-content', '.plant-agencies-photo',
        '.restaurant-copy', '.restaurant-photo', '.food-photo',
        '.restaurant-music-content', '.restaurant-groups-content',
        '.shop-intro', '.product-card', '.checkout-heading', '.checkout-layout',
        '.contact-quick-card', '.contacto-info', '.contacto-formulario'
    ];

    const elements = [...document.querySelectorAll(revealSelectors.join(','))];
    // Read the initial layout before applying any reveal transforms.
    const inView = new Set(elements.filter(element => {
        const rect = element.getBoundingClientRect();
        return rect.height > 0 && rect.top < window.innerHeight && rect.bottom > 0;
    }));
    const repeat = '.beer-detail-art, .beer-detail-content';
    const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
            const element = entry.target;
            element.classList.toggle('is-visible', entry.isIntersecting);
            if (entry.isIntersecting && !element.matches(repeat)) observer.unobserve(element);
        }
    }, { threshold: 0.12 });

    elements.forEach((element, index) => {
        if (inView.has(element)) {
            if (!element.matches(repeat)) return;
            element.classList.add('is-visible');
        }
        element.classList.add('motion-reveal');

        if (element.matches('.about-image, .beer-detail-art, .plant-intro-photo, .plant-agencies-photo, .restaurant-photo')) {
            element.classList.add('motion-from-left');
        }

        if (element.matches('.about-text, .beer-detail-content, .plant-intro-copy, .plant-agencies-content, .restaurant-copy')) {
            element.classList.add('motion-from-right');
        }

        const parent = element.parentElement;
        if (parent && parent.matches('.products-list, .mv-grid, .values-grid, .process-timeline, .plant-gallery, .products-grid, .contact-quick-actions')) {
            const siblings = [...parent.children].filter((child) => child.matches(revealSelectors.join(',')));
            const position = siblings.indexOf(element);
            element.style.setProperty('--motion-delay', `${Math.max(0, position) * 85}ms`);
        } else {
            element.style.setProperty('--motion-delay', `${(index % 3) * 55}ms`);
        }
        observer.observe(element);
    });
});
