document.addEventListener('DOMContentLoaded', () => {

    const isSubPage = window.location.pathname.includes('/service/');
    const prefix = isSubPage ? '../' : '';

    /* ================================================================
     * Shared UI components (header / footer)
     * ================================================================ */

    function adjustComponentHtml(html) {
        if (!isSubPage) return html;
        // Fix asset paths for pages inside /service/ (links are already root-absolute)
        return html.replace(/src="(?!https?:|\/|\.\.\/|#)([^"]+)"/g, 'src="../$1"');
    }

    async function loadComponent(elementId, componentPath) {
        const element = document.getElementById(elementId);
        if (!element) return;

        try {
            const response = await fetch(componentPath);
            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
            element.innerHTML = adjustComponentHtml(await response.text());

            if (elementId === 'main-header') {
                initMenuToggle();
                markActiveNav();
                initHeaderShadow();
            }

            if (elementId === 'main-footer') {
                setFooterYear();
            }
        } catch (error) {
            console.error(`Error loading component from ${componentPath}:`, error);
        }
    }

    function initMenuToggle() {
        const menuToggle = document.getElementById('menu-toggle');
        const mobileMenu = document.getElementById('mobile-menu');

        if (menuToggle && mobileMenu) {
            menuToggle.addEventListener('click', () => {
                const isOpen = !mobileMenu.classList.toggle('hidden');
                menuToggle.setAttribute('aria-expanded', String(isOpen));
            });
        }
    }

    function markActiveNav() {
        let path = window.location.pathname.replace(/\.html$/, '');
        if (path.endsWith('/')) path += 'index';

        document.querySelectorAll('#main-header nav a[href^="/"]').forEach(link => {
            const target = (link.getAttribute('href') || '').replace(/\.html$/, '');
            if (target && target !== '/' && path.startsWith(target)) {
                link.classList.add('text-brand');
                link.setAttribute('aria-current', 'page');
            }
        });
    }

    function initHeaderShadow() {
        const header = document.getElementById('main-header');
        if (!header) return;

        const onScroll = () => {
            header.classList.toggle('shadow-md', window.scrollY > 8);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    function setFooterYear() {
        const yearEl = document.getElementById('footer-year');
        if (yearEl) yearEl.textContent = String(new Date().getFullYear());
    }

    // If footer/header are inlined (no-JS fallback), still apply dynamic bits
    setFooterYear();

    loadComponent('main-header', `${prefix}assets/components/header.html`);
    loadComponent('main-footer', `${prefix}assets/components/footer.html`);

    /* ================================================================
     * Accessible toast notifications
     * ================================================================ */

    let toastRegion = null;

    function getToastRegion() {
        if (!toastRegion) {
            toastRegion = document.createElement('div');
            toastRegion.className = 'toast-region';
            toastRegion.setAttribute('role', 'status');
            toastRegion.setAttribute('aria-live', 'polite');
            document.body.appendChild(toastRegion);
        }
        return toastRegion;
    }

    function showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast toast--${type === 'success' ? 'success' : 'error'}`;
        toast.textContent = message;
        getToastRegion().appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transition = 'opacity .3s';
            setTimeout(() => toast.remove(), 320);
        }, 5000);
    }

    /* ================================================================
     * Form handling (quote + contact)
     * ================================================================ */

    const ENDPOINT = '/api/send-email';

    function injectAntiBotFields(form) {
        if (form.querySelector('input[name="website"]')) return;

        const honeypot = document.createElement('div');
        honeypot.setAttribute('aria-hidden', 'true');
        honeypot.style.cssText = 'position:absolute;left:-9999px;top:-9999px;';
        honeypot.innerHTML =
            '<label for="' + form.id + '-website">Website</label>' +
            '<input id="' + form.id + '-website" name="website" type="text" tabindex="-1" autocomplete="off">';
        form.appendChild(honeypot);

        const startedAt = Date.now() - 500; // small grace offset
        const timeField = document.createElement('input');
        timeField.type = 'hidden';
        timeField.name = 'form_time';
        form.appendChild(timeField);

        form.addEventListener('submit', () => {
            timeField.value = String(Date.now() - startedAt);
        });
    }

    function clearFieldErrors(form) {
        form.querySelectorAll('.field-error').forEach(el => el.classList.remove('field-error'));
        form.querySelectorAll('.field-error-message').forEach(el => el.remove());
    }

    function showFieldErrors(form, errors) {
        Object.entries(errors).forEach(([field, msg]) => {
            const input = form.querySelector(`[name="${field}"]`);
            if (!input) return;

            input.classList.add('field-error');
            const note = document.createElement('span');
            note.className = 'field-error-message';
            note.textContent = msg;
            input.insertAdjacentElement('afterend', note);
        });
    }

    async function handleSubmit(form, type) {
        clearFieldErrors(form);

        const button = form.querySelector('[type="submit"]');
        const originalLabel = button ? button.textContent : '';
        if (button) {
            button.disabled = true;
            button.textContent = 'Sending…';
            button.classList.add('btn-loading');
        }

        const formData = new FormData(form);
        formData.set('type', type);

        try {
            const response = await fetch(ENDPOINT, { method: 'POST', body: formData });
            const result = await response.json().catch(() => null);

            if (result && result.success) {
                showToast(result.message || 'Message sent successfully!', 'success');
                form.reset();
            } else if (result && result.errors) {
                showFieldErrors(form, result.errors);
                showToast(result.message || 'Please review the highlighted fields.', 'error');
            } else {
                showToast((result && result.message) || 'Failed to send message. Please try again.', 'error');
            }
        } catch (error) {
            console.error(error);
            showToast('Network error. Please check your connection and try again.', 'error');
        } finally {
            if (button) {
                button.disabled = false;
                button.textContent = originalLabel;
                button.classList.remove('btn-loading');
            }
        }
    }

    [['quote', 'quote'], ['contact-form', 'contact']].forEach(([formId, type]) => {
        const form = document.getElementById(formId);
        if (!form) return;

        injectAntiBotFields(form);
        form.addEventListener('submit', e => {
            e.preventDefault();
            handleSubmit(form, type);
        });
    });
});
