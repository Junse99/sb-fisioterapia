const siteData = {
    config: {
        bookingUrl: "https://agenda-tu-cita-sr.setmore.com/",
        whatsappUrl: "https://api.whatsapp.com/send/?phone=573158057712&text=Hola,%20quiero%20agendar%20una%20cita&type=phone_number&app_absent=0"
    },
    brand: {
        name: "Fisioterapia Especializada • Sebastián Ramón",
        // AQUI ESTA EL CAMBIO: Apuntando a la carpeta assets
        logo: "assets/logo-horizontal.png", 
        bannerImage: "assets/banner.webp" 
    },
    contact: {
        phone: "315 8057712",
        email: "sebastianramonfisioterapia@gmail.com",
        address: "Transversal 6a #18-20 (Antes de la Funeraria Jardines de Paz, enfrente de la Fiscalía sobre la Avenida Circunvalar) Florencia, Caquetá 🇨🇴",
        mapQuery: "Transversal 6a %2318-20, Florencia, Caquetá, Colombia"
    },
    socials: {
        instagram: "https://www.instagram.com/sebastian_ramon_fisioterapia/",
        tiktok: "https://www.tiktok.com/@sebastianramonfisio?_r=1&_t=ZS-95TqhcJxkfM"
    },
    schedule: [
        { day: "Lunes - Viernes", hours: "8:00 AM - 6:00 PM" },
        { day: "Sábado", hours: "9:00 AM - 5:00 PM" },
        { day: "Domingo", hours: "Cerrado" }
    ],
    about: {
        title: "Acerca de Nosotros",
        description: "Centro Especializado en Fisioterapia Deportiva y Alto rendimiento. Atención profesional con tecnología y técnicas avanzadas.",
        highlights: ["Rehabilitación Funcional", "Recuperación Deportiva", "Optimización del Rendimiento", "Prevención de Lesiones"]
    },
    services: [
        // Cuando tengas imagenes locales puedes cambiarlas así: bgImg: "assets/tu-imagen-servicio.jpg"
        { title: "Valoración Fisioterapéutica", bgImg: "assets/estiramiento2.jpg" },
        { title: "Rehabilitación Física Integral", bgImg: "assets/masaje2.jpg" },
        { title: "Recuperación Deportiva", bgImg: "assets/chupos fisio.jpg" },
        { title: "Acondicionamiento Físico", bgImg: "assets/estiramiento.jpg" }
    ],
    techniques: [
        // Cuando tengas imagenes locales puedes cambiarlas así: img: "assets/tu-imagen-tecnica.jpg"
        { name: "Punción seca y Electropunción", img: "assets/6.jpg" },
        { name: "Cupping o ventosas", img: "assets/chupos.jpg" },
        { name: "Terapia Instrumental", img: "assets/masaje5.jpg" },
        { name: "Kinesiotaping", img: "assets/9.jpg" },
        { name: "Masaje Deportivo", img: "assets/masaje3.jpg" }
    ],
    appointments: [
        { title: "CITA DE CONSULTA", icon: "fa-solid fa-stethoscope", duration: "50 min", price: "$80.000", desc: "Análisis del estado actual patológico para determinar tratamiento." },
        { title: "ASESORÍA DEPORTIVA", icon: "fa-solid fa-person-running", duration: "1 h", price: "Personalizado", desc: "Asesoría Profesional a necesidades personales para competencias." },
        { title: "CITA DE TRATAMIENTO", icon: "fa-solid fa-hand-holding-medical", duration: "1 h", price: "Personalizado", desc: "Tratamiento de Lesión con Técnicas avanzadas de Fisioterapia." },
        { title: "RECUPERACIÓN MUSCULAR", icon: "fa-solid fa-dumbbell", duration: "1 h", price: "Personalizado", desc: "Liberación de Tensión muscular y modulación de la fatiga." }
    ]
};

document.addEventListener('DOMContentLoaded', () => {
    // Menu hamburguesa
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('open');
        });
    });

    document.getElementById('nav-cta').href = siteData.config.bookingUrl;
    document.getElementById('hero-cta').href = siteData.config.bookingUrl;
    document.getElementById('fab-booking').href = siteData.config.bookingUrl;
    document.getElementById('fab-wa').href = siteData.config.whatsappUrl;

    document.getElementById('header-logo').innerHTML = `<img class="logo-header" src="${siteData.brand.logo}" alt="Logo">`;
    document.getElementById('hero').style.backgroundImage = `url('${siteData.brand.bannerImage}')`;

    document.getElementById('about-title').textContent = siteData.about.title;
    document.getElementById('about-desc').textContent = siteData.about.description;
    
    siteData.about.highlights.forEach(item => {
        document.getElementById('about-highlights').innerHTML += `
            <div class="card"><i class="fa-solid fa-check-circle card-icon" style="color: var(--primary-color);"></i><h4>${item}</h4></div>`;
    });

    siteData.services.forEach(srv => {
        document.getElementById('services-grid').innerHTML += `
            <div class="service-card" style="background-image: url('${srv.bgImg}');">
                <div class="service-card-content">
                    <h3>${srv.title}</h3>
                </div>
            </div>`;
    });

    siteData.techniques.forEach(tech => {
        document.getElementById('techniques-grid').innerHTML += `
            <div class="technique-card">
                <img src="${tech.img}" alt="${tech.name}" class="technique-img">
                <h4>${tech.name}</h4>
            </div>`;
    });

    siteData.appointments.forEach(app => {
        document.getElementById('appointments-grid').innerHTML += `
            <div class="card appointment-card">
                <i class="${app.icon} card-icon" style="color: var(--primary-color);"></i>
                <h3>${app.title}</h3>
                <div class="appointment-meta"><i class="fa-regular fa-clock"></i> ${app.duration}</div>
                <div class="appointment-price">${app.price}</div>
                <p>${app.desc}</p>
                <a href="${siteData.config.bookingUrl}" target="_blank" class="btn btn-primary" style="margin-top: 15px;">Reservar</a>
            </div>`;
    });

    siteData.schedule.forEach(day => {
        document.getElementById('schedule-list').innerHTML += `<li><strong>${day.day}</strong><span>${day.hours}</span></li>`;
    });

    document.getElementById('address-text').innerHTML = `<i class="fa-solid fa-location-dot" style="color: var(--primary-color);"></i> ${siteData.contact.address}`;
    const mapUrl = `https://maps.google.com/maps?q=${siteData.contact.mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
    document.getElementById('map-container').innerHTML = `<iframe src="${mapUrl}" allowfullscreen="" loading="lazy"></iframe>`;

    document.getElementById('contact-info-row').innerHTML = `
        <a href="tel:+57${siteData.contact.phone.replace(/\s/g, '')}" class="contact-link">
            <i class="fa-solid fa-phone"></i>
            <span>${siteData.contact.phone}</span>
        </a>
        <a href="mailto:${siteData.contact.email}" class="contact-link">
            <i class="fa-solid fa-envelope"></i>
            <span>${siteData.contact.email}</span>
        </a>
    `;

    document.getElementById('social-cards-grid').innerHTML = `
        <a href="${siteData.socials.instagram}" target="_blank" class="social-minimal instagram">
            <i class="fa-brands fa-instagram"></i>
            <span>Instagram</span>
        </a>
        <a href="${siteData.socials.tiktok}" target="_blank" class="social-minimal tiktok">
            <i class="fa-brands fa-tiktok"></i>
            <span>TikTok</span>
        </a>
        <a href="${siteData.config.whatsappUrl}" target="_blank" class="social-minimal whatsapp">
            <i class="fa-brands fa-whatsapp"></i>
            <span>WhatsApp</span>
        </a>
    `;

    document.getElementById('footer-logo').src = siteData.brand.logo;
    document.getElementById('footer-phone').innerHTML = `<i class="fa-solid fa-phone"></i> <a href="tel:+57${siteData.contact.phone.replace(/\s/g, '')}">${siteData.contact.phone}</a>`;
    document.getElementById('footer-email').innerHTML = `<i class="fa-solid fa-envelope"></i> <a href="mailto:${siteData.contact.email}">${siteData.contact.email}</a>`;

    document.getElementById('footer-social-links').innerHTML = `
        <a href="${siteData.socials.instagram}" target="_blank"><i class="fa-brands fa-instagram"></i></a>
        <a href="${siteData.socials.tiktok}" target="_blank"><i class="fa-brands fa-tiktok"></i></a>
        <a href="${siteData.config.whatsappUrl}" target="_blank"><i class="fa-brands fa-whatsapp"></i></a>`;
});