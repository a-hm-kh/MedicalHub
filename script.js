// ============================================
//   MedicalHub — Main JavaScript
//   Trilingual Medical Center Website
// ============================================

// ── Tailwind Custom Config ──
tailwind.config = {
    theme: {
        extend: {
            fontFamily: { sans: ['Cairo', 'sans-serif'] },
            colors: {
                primary:  '#0f766e',
                secondary:'#047857',
                accent:   '#f59e0b',
                lightBg:  '#f8fafc'
            },
            borderRadius: {
                '4xl': '2.5rem',
                '5xl': '4rem',
                'blob': '30% 70% 70% 30% / 30% 30% 70% 70%'
            }
        }
    }
};

// ── 1. DATA & TRANSLATIONS ──
const dictionary = {
    ar: {
        dir: 'rtl', logo: 'ميديكال هب',
        menuTitle: 'القائمة الرئيسية', menuAbout: 'عن المجمع الطبي', menuPrivacy: 'سياسة الخصوصية',
        heroBadge: '🌟 الرعاية الصحية الأفضل', heroTitle: 'نخبة الطب الحديث',
        heroSub: 'اكتشف أفضل الأطباء، اقرأ التقييمات، واحجز موعدك في ثوانٍ معدودة بتجربة رقمية فريدة.',
        sectionTitle: 'الطاقم الطبي', bookTitle: 'حجز موعد إلكتروني',
        commentTitle: 'سجل التقييمات', btnCloseDoc: 'رجوع للصفحة الرئيسية',
        phName: 'الاسم الكامل', phPhone: 'رقم الهاتف',
        btnBook: 'تأكيد الحجز فوراً', phComment: 'اكتب تجربتك مع الطبيب...',
        receiptSuccessTitle: 'تم تأكيد الحجز بنجاح!',
        receiptSub: 'يرجى الاحتفاظ بهذه البيانات لإبرازها عند الحضور.',
        lblRDoc: 'الطبيب:', lblRPat: 'المريض:', lblRPhone: 'الهاتف:', lblRDate: 'الموعد:',
        btnPrint: 'طباعة / حفظ', btnRecClose: 'إغلاق',
        aboutTitle: 'عن المجمع الطبي',
        aboutBody: 'نحن منصة طبية رائدة تجمع نخبة الأطباء من مختلف التخصصات لتسهيل عملية وصول المرضى للرعاية الصحية. نؤمن بأن الصحة هي الثروة الحقيقية، ولذلك نوفر واجهة سهلة وآمنة لحجز المواعيد وقراءة التقييمات الحقيقية.',
        privacyTitle: 'سياسة الخصوصية والضمان',
        privacyBody: 'خصوصيتك هي أولويتنا القصوى. جميع البيانات الطبية ومعلومات الحجز مشفرة بالكامل ولا يتم مشاركتها مع أي جهة خارجية باستثناء العيادة المعنية. نحن نضمن لك سرية تامة وتجربة آمنة 100%.'
    },
    en: {
        dir: 'ltr', logo: 'Medical Hub',
        menuTitle: 'Main Menu', menuAbout: 'About Hub', menuPrivacy: 'Privacy Policy',
        heroBadge: '🌟 Best Healthcare', heroTitle: 'Modern Medical Elite',
        heroSub: 'Discover top doctors, read reviews, and book your appointment in seconds with a unique digital experience.',
        sectionTitle: 'Medical Staff', bookTitle: 'Online Booking',
        commentTitle: 'Patient Reviews', btnCloseDoc: 'Back to Home',
        phName: 'Full Name', phPhone: 'Phone Number',
        btnBook: 'Confirm Booking Now', phComment: 'Write your experience...',
        receiptSuccessTitle: 'Booking Confirmed!',
        receiptSub: 'Please keep these details for your visit.',
        lblRDoc: 'Doctor:', lblRPat: 'Patient:', lblRPhone: 'Phone:', lblRDate: 'Date/Time:',
        btnPrint: 'Print / Save', btnRecClose: 'Close',
        aboutTitle: 'About Medical Hub',
        aboutBody: 'We are a leading medical platform gathering elite doctors from various specialties to facilitate healthcare access. We believe health is wealth, providing an easy, secure interface for booking.',
        privacyTitle: 'Privacy & Security',
        privacyBody: 'Your privacy is our top priority. All medical data and booking info are fully encrypted and never shared. We guarantee 100% confidentiality and a secure experience.'
    },
    de: {
        dir: 'ltr', logo: 'Medizin-Hub',
        menuTitle: 'Hauptmenü', menuAbout: 'Über uns', menuPrivacy: 'Datenschutz',
        heroBadge: '🌟 Beste Gesundheitsversorgung', heroTitle: 'Moderne Medizinische Elite',
        heroSub: 'Finden Sie Top-Ärzte, lesen Sie Bewertungen und buchen Sie Ihren Termin in Sekundenschnelle.',
        sectionTitle: 'Ärztliches Personal', bookTitle: 'Online-Buchung',
        commentTitle: 'Patientenbewertungen', btnCloseDoc: 'Zurück zur Startseite',
        phName: 'Vollständiger Name', phPhone: 'Telefonnummer',
        btnBook: 'Buchung bestätigen', phComment: 'Schreiben Sie Ihre Erfahrung...',
        receiptSuccessTitle: 'Buchung Bestätigt!',
        receiptSub: 'Bitte bewahren Sie diese Details für Ihren Besuch auf.',
        lblRDoc: 'Arzt:', lblRPat: 'Patient:', lblRPhone: 'Telefon:', lblRDate: 'Datum/Zeit:',
        btnPrint: 'Drucken/Speichern', btnRecClose: 'Schließen',
        aboutTitle: 'Über Medizin-Hub',
        aboutBody: 'Wir sind eine führende medizinische Plattform, die Elite-Ärzte versammelt. Wir glauben, dass Gesundheit Reichtum ist, und bieten eine einfache, sichere Schnittstelle für die Buchung.',
        privacyTitle: 'Datenschutz & Sicherheit',
        privacyBody: 'Ihre Privatsphäre hat oberste Priorität. Alle medizinischen Daten sind vollständig verschlüsselt und werden niemals weitergegeben. Wir garantieren 100%ige Vertraulichkeit.'
    }
};

// ── Doctor Base Profiles ──
const baseProfiles = [
    {
        id: 1, imgId: 32, gender: 'men',
        ar: { n: 'د. أحمد خليل',   s: 'جراحة قلب',    l: 'المبنى الرئيسي',  b: 'خبير في جراحات القلب المعقدة.' },
        en: { n: 'Dr. Ahmed Khalil',  s: 'Cardiac Surgery', l: 'Main Bldg',        b: 'Expert in complex cardiac surgeries.' },
        de: { n: 'Dr. Ahmed Khalil',  s: 'Herzchirurgie',   l: 'Hauptgebäude',     b: 'Experte für komplexe Herzchirurgie.' }
    },
    {
        id: 2, imgId: 44, gender: 'women',
        ar: { n: 'د. سارة ياسين',   s: 'طب الأسنان',    l: 'عيادات الابتسامة', b: 'مختصة في تجميل الأسنان.' },
        en: { n: 'Dr. Sarah Yassin',  s: 'Dentistry',        l: 'Smile Clinic',     b: 'Specialist in cosmetic dentistry.' },
        de: { n: 'Dr. Sarah Yassin',  s: 'Zahnmedizin',      l: 'Lächeln-Klinik',  b: 'Spezialistin für kosmetische Zahnmedizin.' }
    },
    {
        id: 3, imgId: 55, gender: 'men',
        ar: { n: 'د. عمر الفاروق',  s: 'طب العيون',     l: 'مركز البصر',      b: 'جراح ليزك وتصحيح نظر.' },
        en: { n: 'Dr. Omar Farooq',   s: 'Ophthalmology',    l: 'Vision Center',    b: 'LASIK and vision correction surgeon.' },
        de: { n: 'Dr. Omar Farooq',   s: 'Augenheilkunde',   l: 'Vision Zentrum',   b: 'LASIK- und Sehkorrektur-Chirurg.' }
    },
    {
        id: 4, imgId: 65, gender: 'women',
        ar: { n: 'د. ليلى محمود',   s: 'طب الأطفال',    l: 'رعاية الطفولة',   b: 'استشارية أطفال وحديثي ولادة.' },
        en: { n: 'Dr. Laila Mahmoud', s: 'Pediatrics',        l: 'Child Care',       b: 'Consultant for children and newborns.' },
        de: { n: 'Dr. Laila Mahmoud', s: 'Kinderheilkunde',   l: 'Kinderbetreuung',  b: 'Beraterin für Kinder und Neugeborene.' }
    },
    {
        id: 5, imgId: 22, gender: 'men',
        ar: { n: 'د. خالد عبدلله',  s: 'جراحة العظام',  l: 'مركز المفاصل',    b: 'خبير إصابات الملاعب.' },
        en: { n: 'Dr. Khalid Abdulla',s: 'Orthopedics',       l: 'Joints Center',    b: 'Sports injuries expert.' },
        de: { n: 'Dr. Khalid Abdulla',s: 'Orthopädie',        l: 'Gelenkzentrum',    b: 'Experte für Sportverletzungen.' }
    }
];

// Generate 20 doctors from 5 base profiles
let doctors = [];
let idCounter = 1;
for (let i = 0; i < 4; i++) {
    baseProfiles.forEach(p => {
        let doc = JSON.parse(JSON.stringify(p));
        doc.id = idCounter++;
        doc.image = `https://randomuser.me/api/portraits/${doc.gender}/${doc.imgId + i}.jpg`;
        doctors.push(doc);
    });
}

// ── 2. GLOBAL STATE ──
let currentLang     = 'ar';
let currentDoctorId = null;
let commentsDB      = {};       // { docId: [ "comment text", ... ] }

// ── 3. RENDER LOGIC ──
function renderDoctors() {
    const grid = document.getElementById('doctorsGrid');
    grid.innerHTML = '';
    doctors.forEach((doc, index) => {
        let data  = doc[currentLang];
        let delay = (index % 4) * 0.1;
        grid.innerHTML += `
            <div onclick="openDoctorModal(${doc.id})" class="doc-card bg-white p-6 border border-gray-100 cursor-pointer zoom-in-up flex flex-col items-center text-center relative" style="animation-delay: ${delay}s">
                <div class="absolute top-0 w-full h-24 bg-gradient-to-b from-primary/10 to-transparent left-0 z-0"></div>
                <img src="${doc.image}" class="doc-img w-32 h-32 rounded-full object-cover shadow-lg border-4 border-white relative z-10 mb-4">
                <h3 class="text-xl font-black text-gray-800 mb-2 relative z-10">${data.n}</h3>
                <span class="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-bold mb-3 relative z-10">${data.s}</span>
                <div class="flex items-center gap-2 text-gray-500 text-sm mt-auto relative z-10">
                    <i class="fas fa-hospital text-accent"></i> ${data.l}
                </div>
            </div>
        `;
    });
}

// ── 4. LANGUAGE SWITCHER ──
function changeLang(lang) {
    currentLang = lang;
    const t = dictionary[lang];

    document.documentElement.dir = t.dir;

    document.getElementById('logoText').innerText      = t.logo;
    document.getElementById('menuTitle').innerText     = t.menuTitle;
    document.getElementById('menuAbout').innerText     = t.menuAbout;
    document.getElementById('menuPrivacy').innerText   = t.menuPrivacy;
    document.getElementById('heroBadge').innerText     = t.heroBadge;
    document.getElementById('heroTitle').innerText     = t.heroTitle;
    document.getElementById('heroSub').innerText       = t.heroSub;
    document.getElementById('sectionTitle').innerHTML  = `<i class="fas fa-user-md text-accent mr-2 ml-2"></i> ${t.sectionTitle}`;
    document.getElementById('bookTitle').innerHTML     = `<i class="far fa-calendar-check text-accent"></i> ${t.bookTitle}`;
    document.getElementById('commentTitle').innerHTML  = `<i class="far fa-comments text-accent"></i> ${t.commentTitle}`;
    document.getElementById('btnCloseDoc').innerText   = t.btnCloseDoc;
    document.getElementById('patientName').placeholder = t.phName;
    document.getElementById('patientPhone').placeholder= t.phPhone;
    document.getElementById('btnBook').innerText       = t.btnBook;
    document.getElementById('newCommentInput').placeholder = t.phComment;

    // Receipt labels
    document.getElementById('receiptSuccessTitle').innerText = t.receiptSuccessTitle;
    document.getElementById('receiptSub').innerText          = t.receiptSub;
    document.getElementById('lblRDoc').innerText             = t.lblRDoc;
    document.getElementById('lblRPat').innerText             = t.lblRPat;
    document.getElementById('lblRPhone').innerText           = t.lblRPhone;
    document.getElementById('lblRDate').innerText            = t.lblRDate;
    document.getElementById('btnPrint').innerHTML            = `<i class="fas fa-print"></i> ${t.btnPrint}`;
    document.getElementById('btnRecClose').innerText         = t.btnRecClose;

    // Active language button highlight
    ['ar', 'en', 'de'].forEach(l => {
        const btn = document.getElementById(`btn-${l}`);
        btn.className = l === lang
            ? 'px-4 py-1.5 rounded-full bg-primary text-white text-sm font-bold shadow-md transition-all'
            : 'px-4 py-1.5 rounded-full text-gray-500 hover:text-primary text-sm font-bold transition-all bg-transparent shadow-none';
    });

    // Fix sidebar position based on RTL / LTR
    const sidebar = document.getElementById('sidebar');
    if (t.dir === 'rtl') {
        sidebar.className = "fixed top-0 right-0 h-full w-80 bg-white/95 backdrop-blur-xl shadow-2xl z-50 transform translate-x-full rounded-l-5xl p-8 flex flex-col transition-transform duration-500 border-l border-white/50";
    } else {
        sidebar.className = "fixed top-0 left-0 h-full w-80 bg-white/95 backdrop-blur-xl shadow-2xl z-50 transform -translate-x-full rounded-r-5xl p-8 flex flex-col transition-transform duration-500 border-r border-white/50";
    }

    renderDoctors();
    if (currentDoctorId) openDoctorModal(currentDoctorId, true);
}

// ── 5. SIDEBAR ──
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    const isRtl   = document.documentElement.dir === 'rtl';

    if (overlay.classList.contains('hidden')) {
        overlay.classList.remove('hidden');
        setTimeout(() => { overlay.classList.remove('opacity-0'); }, 10);
        if (isRtl) sidebar.classList.remove('translate-x-full');
        else       sidebar.classList.remove('-translate-x-full');
    } else {
        overlay.classList.add('opacity-0');
        if (isRtl) sidebar.classList.add('translate-x-full');
        else       sidebar.classList.add('-translate-x-full');
        setTimeout(() => { overlay.classList.add('hidden'); }, 300);
    }
}

// ── 6. DOCTOR MODAL ──
function openDoctorModal(id, keepOpen = false) {
    currentDoctorId = id;
    const doc  = doctors.find(d => d.id === id);
    const data = doc[currentLang];

    document.getElementById('modalImg').src  = doc.image;
    document.getElementById('modalName').innerText = data.n;
    document.getElementById('modalSpec').innerText = data.s;
    document.getElementById('modalLoc').querySelector('span').innerText = data.l;
    document.getElementById('modalBio').innerText  = data.b;

    renderComments();

    if (!keepOpen) {
        const modal   = document.getElementById('doctorModal');
        const content = document.getElementById('modalContent');
        modal.classList.remove('hidden');
        document.getElementById('bookingForm').reset();
        setTimeout(() => {
            modal.classList.remove('opacity-0');
            content.classList.remove('scale-95');
        }, 10);
    }
}

function closeDoctorModal() {
    const modal   = document.getElementById('doctorModal');
    const content = document.getElementById('modalContent');
    modal.classList.add('opacity-0');
    content.classList.add('scale-95');
    setTimeout(() => { modal.classList.add('hidden'); currentDoctorId = null; }, 300);
}

// ── 7. BOOKING LOGIC ──
function handleBooking(e) {
    e.preventDefault();

    const patName  = document.getElementById('patientName').value;
    const patPhone = document.getElementById('patientPhone').value;
    const bDate    = document.getElementById('bookDate').value;
    const bTime    = document.getElementById('bookTime').value;
    const docData  = doctors.find(d => d.id === currentDoctorId)[currentLang];

    document.getElementById('recDocName').innerText  = docData.n;
    document.getElementById('recPatName').innerText  = patName;
    document.getElementById('recPatPhone').innerText = patPhone;
    document.getElementById('recDateTime').innerText = `${bDate} | ${bTime}`;

    const recModal   = document.getElementById('receiptModal');
    const recContent = document.getElementById('receiptContent');
    recModal.classList.remove('hidden');
    setTimeout(() => {
        recModal.classList.remove('opacity-0');
        recContent.classList.remove('scale-90');
    }, 10);
}

function closeReceipt() {
    const recModal   = document.getElementById('receiptModal');
    const recContent = document.getElementById('receiptContent');
    recModal.classList.add('opacity-0');
    recContent.classList.add('scale-90');
    setTimeout(() => {
        recModal.classList.add('hidden');
        closeDoctorModal();
    }, 300);
}

// ── 8. COMMENTS LOGIC ──
function renderComments() {
    const list     = document.getElementById('commentsList');
    list.innerHTML = '';
    const comments = commentsDB[currentDoctorId] || [];

    if (comments.length === 0) {
        const msg = currentLang === 'ar' ? 'لا توجد تعليقات بعد. كن أول من يقيّم!'
                  : currentLang === 'en' ? 'No reviews yet. Be the first!'
                  : 'Noch keine Bewertungen.';
        list.innerHTML = `<p class="text-gray-400 text-sm text-center py-4">${msg}</p>`;
        return;
    }

    [...comments].reverse().forEach(c => {
        list.innerHTML += `
            <div class="bg-slate-100 p-4 rounded-2xl flex gap-4 items-start animate-[zoomInUp_0.3s_ease-out_forwards]">
                <div class="w-10 h-10 bg-gradient-to-tr from-accent to-orange-300 rounded-full flex items-center justify-center text-white font-black shadow-sm shrink-0">
                    <i class="fas fa-user"></i>
                </div>
                <div>
                    <h5 class="font-black text-gray-800 text-sm">مستخدم مجهول</h5>
                    <p class="text-gray-600 text-sm mt-1 leading-relaxed">${c}</p>
                </div>
            </div>
        `;
    });
}

function addComment() {
    const input = document.getElementById('newCommentInput');
    const text  = input.value.trim();
    if (!text) return;

    if (!commentsDB[currentDoctorId]) commentsDB[currentDoctorId] = [];
    commentsDB[currentDoctorId].push(text);
    input.value = '';
    renderComments();
}

// ── 9. INFO MODALS (About / Privacy) ──
function openInfoModal(type) {
    toggleSidebar();

    const titleEl = document.getElementById('infoModalTitle');
    const bodyEl  = document.getElementById('infoModalBody');
    const iconEl  = document.getElementById('infoIcon');
    const t       = dictionary[currentLang];

    if (type === 'about') {
        titleEl.innerText   = t.aboutTitle;
        bodyEl.innerText    = t.aboutBody;
        iconEl.innerHTML    = '<i class="fas fa-hospital"></i>';
    } else {
        titleEl.innerText   = t.privacyTitle;
        bodyEl.innerText    = t.privacyBody;
        iconEl.innerHTML    = '<i class="fas fa-user-shield"></i>';
    }

    const modal   = document.getElementById('infoModal');
    const content = document.getElementById('infoContent');
    modal.classList.remove('hidden');
    setTimeout(() => {
        modal.classList.remove('opacity-0');
        content.classList.remove('scale-90');
    }, 10);
}

function closeInfoModal() {
    const modal   = document.getElementById('infoModal');
    const content = document.getElementById('infoContent');
    modal.classList.add('opacity-0');
    content.classList.add('scale-90');
    setTimeout(() => { modal.classList.add('hidden'); }, 300);
}

// ── INIT ──
window.onload = () => {
    renderDoctors();
};
