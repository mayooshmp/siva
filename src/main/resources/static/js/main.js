document.addEventListener('DOMContentLoaded', () => {
    initMobileNav();
    updateNadaStatus();
    initPoojaFilters();
    initVazhipaduFilters();
    initVazhipaduSelection();
    initAjaxBooking();
    initGalleryLightbox();
});

function initMobileNav() {
    const toggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    if (!toggle || !navLinks) return;

    toggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            toggle.setAttribute('aria-expanded', 'false');
        });
    });
}

function updateNadaStatus() {
    const pill = document.getElementById('nadaStatusPill');
    const text = document.getElementById('nadaStatusText');
    if (!pill || !text) return;

    // Evaluate current time in IST (UTC+5:30)
    const now = new Date();
    const utcMinutes = now.getUTCHours() * 60 + now.getUTCMinutes();
    const istMinutes = (utcMinutes + 330) % 1440;

    const morningOpen = 5 * 60;
    const morningClose = 11 * 60;
    const eveningOpen = 17 * 60;
    const eveningClose = 20 * 60;

    if (istMinutes >= morningOpen && istMinutes < morningClose) {
        pill.classList.remove('closed');
        text.textContent = 'Nada Open Now · Morning Darshan (until 11:00 AM IST)';
    } else if (istMinutes >= eveningOpen && istMinutes < eveningClose) {
        pill.classList.remove('closed');
        text.textContent = 'Nada Open Now · Evening Darshan (until 8:00 PM IST)';
    } else if (istMinutes >= morningClose && istMinutes < eveningOpen) {
        pill.classList.add('closed');
        text.textContent = 'Midday Break · Reopens at 5:00 PM IST';
    } else {
        pill.classList.add('closed');
        text.textContent = 'Sanctum Resting · Opens at 5:00 AM IST';
    }
}

function initPoojaFilters() {
    const buttons = document.querySelectorAll('[data-pooja-filter]');
    const cards = document.querySelectorAll('#poojaList .pooja-card');
    if (!buttons.length || !cards.length) return;

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.poojaFilter;
            cards.forEach(card => {
                const match = filter === 'all' || card.dataset.session === filter;
                card.classList.toggle('hidden', !match);
            });
        });
    });
}

function initVazhipaduFilters() {
    const buttons = document.querySelectorAll('[data-vazhipadu-filter]');
    const cards = document.querySelectorAll('#vazhipaduGrid .vazhipadu-card');
    if (!buttons.length || !cards.length) return;

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.vazhipaduFilter;
            cards.forEach(card => {
                const match = filter === 'all' || card.dataset.category === filter;
                card.classList.toggle('hidden', !match);
            });
        });
    });
}

function initVazhipaduSelection() {
    const select = document.getElementById('vazhipaduId');
    const bookingSection = document.getElementById('vazhipadu-booking');
    const nameInput = document.getElementById('devoteeName');

    document.querySelectorAll('.btn-select-seva').forEach(btn => {
        btn.addEventListener('click', () => {
            const sevaId = btn.dataset.sevaId;
            if (select && sevaId) {
                select.value = sevaId;
            }
            if (bookingSection) {
                bookingSection.scrollIntoView({ behavior: 'smooth' });
            }
            if (nameInput) {
                setTimeout(() => nameInput.focus(), 450);
            }
        });
    });
}

function initAjaxBooking() {
    const form = document.getElementById('vazhipaduForm');
    if (!form) return;

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        const submitBtn = document.getElementById('bookingSubmitBtn');
        const receiptBox = document.getElementById('bookingReceiptBox');
        const errorBox = document.getElementById('bookingErrorBox');

        const payload = {
            devoteeName: document.getElementById('devoteeName')?.value || '',
            nakshatra: document.getElementById('nakshatra')?.value || '',
            preferredDate: document.getElementById('preferredDate')?.value || '',
            vazhipaduId: document.getElementById('vazhipaduId')?.value || '',
            contactInfo: document.getElementById('contactInfo')?.value || '',
            sankalpamNote: document.getElementById('sankalpamNote')?.value || ''
        };

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Registering Sankalpam...';
        }

        try {
            const response = await fetch('/api/vazhipadu', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.error || 'Could not register Sankalpam. Please verify the details.');
            }

            if (errorBox) errorBox.classList.add('hidden');
            if (receiptBox) {
                document.getElementById('receiptRef').textContent = data.referenceId;
                document.getElementById('receiptName').textContent = data.devoteeName;
                document.getElementById('receiptStar').textContent = data.nakshatra;
                document.getElementById('receiptSeva').textContent = data.vazhipaduName;
                document.getElementById('receiptAmount').textContent = '₹' + data.amountInr;
                document.getElementById('receiptDate').textContent = data.preferredDate;
                document.getElementById('receiptTime').textContent = data.submittedAt;
                receiptBox.classList.remove('hidden');
                receiptBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
            form.reset();
        } catch (err) {
            if (receiptBox) receiptBox.classList.add('hidden');
            if (errorBox) {
                errorBox.textContent = err.message;
                errorBox.classList.remove('hidden');
            }
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = 'Confirm Sankalpam Slip';
            }
        }
    });
}

function initGalleryLightbox() {
    const cards = Array.from(document.querySelectorAll('.gallery-card'));
    const lightbox = document.getElementById('galleryLightbox');
    const img = document.getElementById('lightboxImg');
    const title = document.getElementById('lightboxTitle');
    const subtitle = document.getElementById('lightboxSubtitle');
    const closeBtn = document.getElementById('lightboxClose');
    const prevBtn = document.getElementById('lightboxPrev');
    const nextBtn = document.getElementById('lightboxNext');

    if (!cards.length || !lightbox || !img) return;

    let currentIndex = 0;

    function openAt(index) {
        currentIndex = (index + cards.length) % cards.length;
        const card = cards[currentIndex];
        img.src = card.dataset.img || '';
        img.alt = card.dataset.title || 'Temple image';
        title.textContent = card.dataset.title || '';
        subtitle.textContent = card.dataset.subtitle || '';
        lightbox.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.add('hidden');
        document.body.style.overflow = '';
    }

    cards.forEach((card, idx) => {
        card.addEventListener('click', () => openAt(idx));
    });

    closeBtn?.addEventListener('click', closeLightbox);
    prevBtn?.addEventListener('click', () => openAt(currentIndex - 1));
    nextBtn?.addEventListener('click', () => openAt(currentIndex + 1));

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
        if (lightbox.classList.contains('hidden')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') openAt(currentIndex - 1);
        if (e.key === 'ArrowRight') openAt(currentIndex + 1);
    });
}
