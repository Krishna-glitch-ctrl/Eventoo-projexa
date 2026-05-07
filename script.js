/* ================================================
   EVENTOO — script.js
   All pages handled via DOMContentLoaded guard
================================================ */


// ── EVENT DATABASE ─────────────────────────────
const events = [

    // ── MARCH ─────────────────────────────────────
    {
        id: 1,
        title: "Hackathon 2026",
        description: "Hindu College's annual 24-hour coding marathon in partnership with Delhi University's Computer Science Society. Build a working product, pitch to a panel of judges from Google and Razorpay, and win prizes up to ₹50,000. Teams of 2–4. Food and energy drinks provided.",
        venue: "Hindu College Main Auditorium, North Campus",
        price: 500,
        participants: 125,
        date: 12,
        month: 2,
        year: 2026,
        dateStr: "March 12, 2026",
        genre: "tech",
        university: "Delhi University",
        icon: "💻",
        likes: 34,
        image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&q=80"
    },
    {
        id: 2,
        title: "Spring Music Fest",
        description: "Delhi University's iconic annual open-air music festival returns to the North Campus ground. Featuring live performances by indie bands from IIT Delhi, Miranda House, and St. Stephen's. DJ nights, food stalls, and glow-in-the-dark zones.",
        venue: "North Campus Ground, Delhi University",
        price: 300,
        participants: 210,
        date: 18,
        month: 2,
        year: 2026,
        dateStr: "March 18, 2026",
        genre: "cultural",
        university: "Delhi University",
        icon: "🎵",
        likes: 87,
        image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=600&q=80"
    },
    {
        id: 3,
        title: "Startup Pitch Day",
        description: "IIT Delhi's E-Cell presents its flagship pitching event. Present your startup idea to a panel of investors from Sequoia Capital and Accel India. VC mentorship, networking dinners, and a ₹5 lakh seed funding opportunity for the winning team.",
        venue: "Dogra Hall, IIT Delhi, Hauz Khas",
        price: 200,
        participants: 80,
        date: 25,
        month: 2,
        year: 2026,
        dateStr: "March 25, 2026",
        genre: "business",
        university: "IIT Delhi",
        icon: "🚀",
        likes: 52,
        image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&q=80"
    },
    {
        id: 4,
        title: "Sports Carnival",
        description: "Jamia Millia Islamia's inter-university sports meet drawing teams from JMI, AMU, and DU across 10 disciplines — cricket, football, basketball, and badminton. Hosted at the JMI Sports Complex with professional-grade facilities and live scoreboards.",
        venue: "JMI Sports Complex, Jamia Nagar",
        price: 150,
        participants: 300,
        date: 20,
        month: 2,
        year: 2026,
        dateStr: "March 20, 2026",
        genre: "sports",
        university: "Jamia Millia Islamia",
        icon: "🏆",
        likes: 61,
        image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&q=80"
    },
    {
        id: 5,
        title: "AI & ML Summit",
        description: "IIT Delhi's Department of Computer Science hosts industry leaders from NVIDIA, Microsoft Research India, and DeepMind. Sessions on LLMs, computer vision, and a live model deployment challenge. Workshop on fine-tuning open-source models — limited seats.",
        venue: "Lecture Hall Complex, IIT Delhi",
        price: 400,
        participants: 95,
        date: 15,
        month: 2,
        year: 2026,
        dateStr: "March 15, 2026",
        genre: "tech",
        university: "IIT Delhi",
        icon: "🤖",
        likes: 78,
        image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80"
    },
    {
        id: 6,
        title: "Cultural Nite",
        description: "Jamia Millia Islamia's annual cultural extravaganza at its iconic open-air theatre. Classical Kathak, Bharatanatyam, and contemporary dance performances, followed by a Sufi music night and a fashion show celebrating India's regional textiles.",
        venue: "Open-Air Amphitheatre, JMI South Campus",
        price: 100,
        participants: 450,
        date: 22,
        month: 2,
        year: 2026,
        dateStr: "March 22, 2026",
        genre: "cultural",
        university: "Jamia Millia Islamia",
        icon: "🎭",
        likes: 120,
        image: "https://images.unsplash.com/photo-1566737236500-c8ac43014a8e?w=600&q=80"
    },

    // ── APRIL ─────────────────────────────────────
    {
        id: 7,
        title: "TEDxIITBombay",
        description: "IIT Bombay's annual independently organised TED event returns to the convocation hall. This year's theme: 'Uncharted'. Speakers include a ISRO scientist, a Zomato co-founder, and a Padma Shri-winning textile artist. Strictly limited to 400 attendees.",
        venue: "Convocation Hall, IIT Bombay, Powai",
        price: 350,
        participants: 400,
        date: 5,
        month: 3,
        year: 2026,
        dateStr: "April 5, 2026",
        genre: "tech",
        university: "IIT Bombay",
        icon: "🎤",
        likes: 143,
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80"
    },
    {
        id: 8,
        title: "National Moot Court Championship",
        description: "Symbiosis Law School Pune hosts the 14th National Moot Court Championship. 60+ teams from NLSIU Bangalore, NALSAR Hyderabad, NLU Delhi, and other top law schools compete on constitutional law and IPR. Judged by sitting High Court judges.",
        venue: "Symbiosis Law School, Viman Nagar, Pune",
        price: 0,
        participants: 240,
        date: 14,
        month: 3,
        year: 2026,
        dateStr: "April 14, 2026",
        genre: "business",
        university: "Symbiosis Pune",
        icon: "⚖️",
        likes: 38,
        image: "https://images.unsplash.com/photo-1589994965851-a8f479c573a9?w=600&q=80"
    },
    {
        id: 9,
        title: "Code Storm",
        description: "BITS Pilani Goa's flagship competitive programming contest. Three rounds across two days — algorithmic speed, system design, and a real-world problem statement from Atlassian India. Open to all engineering students nationwide. ₹80,000 prize pool.",
        venue: "Academic Block, BITS Pilani Goa Campus",
        price: 250,
        participants: 160,
        date: 20,
        month: 3,
        year: 2026,
        dateStr: "April 20, 2026",
        genre: "tech",
        university: "BITS Pilani",
        icon: "⚡",
        likes: 67,
        image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&q=80"
    },

    // ── MAY ───────────────────────────────────────
    {
        id: 10,
        title: "Summer Placement Fair",
        description: "IIM Ahmedabad's annual summer internship fair connecting 300+ MBA students with 80+ recruiters from McKinsey, Bain, Goldman Sachs, and top Indian conglomerates. Open to students from IIMA, IIMB, IIMC, and partner institutions with verified ID.",
        venue: "IIMA Campus, Vastrapur, Ahmedabad",
        price: 0,
        participants: 320,
        date: 3,
        month: 4,
        year: 2026,
        dateStr: "May 3, 2026",
        genre: "business",
        university: "IIM Ahmedabad",
        icon: "💼",
        likes: 91,
        image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600&q=80"
    },
    {
        id: 11,
        title: "Kalakriti Art & Film Fest",
        description: "Jadavpur University's celebrated interdisciplinary arts festival. Short film screenings, photography exhibitions, live mural painting, and a spoken word slam. Historically Jadavpur's Kalakriti has launched careers of noted filmmakers and visual artists.",
        venue: "Aurobindo Bhavan, Jadavpur University, Kolkata",
        price: 80,
        participants: 380,
        date: 17,
        month: 4,
        year: 2026,
        dateStr: "May 17, 2026",
        genre: "cultural",
        university: "Jadavpur University",
        icon: "🎨",
        likes: 74,
        image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=600&q=80"
    },
    {
        id: 12,
        title: "Inter-Varsity Cricket Cup",
        description: "Fergusson College Pune hosts the Deccan Inter-University T20 Cricket Cup with 16 teams from Pune University, SP College, MIT Pune, and Symbiosis. Day-night matches at the Fergusson College Ground — one of the oldest university cricket venues in Maharashtra.",
        venue: "Fergusson College Ground, Deccan Gymkhana, Pune",
        price: 120,
        participants: 280,
        date: 25,
        month: 4,
        year: 2026,
        dateStr: "May 25, 2026",
        genre: "sports",
        university: "Fergusson College, Pune",
        icon: "🏏",
        likes: 55,
        image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=600&q=80"
    },

    // ── JUNE ──────────────────────────────────────
    {
        id: 13,
        title: "Monsoon Music Festival",
        description: "VIT Vellore's beloved annual outdoor music festival, held as the first monsoon hits Tamil Nadu. Indie bands from IIT Madras, Anna University, and NIT Trichy perform across two stages. Popular for its spontaneous jam sessions and the 'Rain Stage' tradition.",
        venue: "VIT University Main Ground, Vellore",
        price: 200,
        participants: 600,
        date: 8,
        month: 5,
        year: 2026,
        dateStr: "June 8, 2026",
        genre: "cultural",
        university: "VIT Vellore",
        icon: "🌧️",
        likes: 112,
        image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&q=80"
    },
    {
        id: 14,
        title: "E-Summit 2026",
        description: "IIT Kanpur's Entrepreneurship Cell hosts the largest student startup summit in North India. Panel discussions with founders of Urban Company, Lenskart, and Zepto. Live case studies, investor speed-dating rounds, and a ₹10 lakh startup grant up for grabs.",
        venue: "Southern Labs Complex, IIT Kanpur",
        price: 300,
        participants: 220,
        date: 21,
        month: 5,
        year: 2026,
        dateStr: "June 21, 2026",
        genre: "business",
        university: "IIT Kanpur",
        icon: "🌱",
        likes: 84,
        image: "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=600&q=80"
    },

    // ── JULY ──────────────────────────────────────
    {
        id: 15,
        title: "Robotics & Drone Olympiad",
        description: "NIT Trichy's Technofreak club presents a national-level robotics competition. Categories include line-following bots, autonomous drones, and humanoid arm challenges. Sponsored by Texas Instruments India and ABB Robotics. Teams of up to 4. Certificates and cash prizes.",
        venue: "Central Workshop, NIT Trichy, Tamil Nadu",
        price: 350,
        participants: 180,
        date: 10,
        month: 6,
        year: 2026,
        dateStr: "July 10, 2026",
        genre: "tech",
        university: "NIT Trichy",
        icon: "🤖",
        likes: 89,
        image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&q=80"
    },
    {
        id: 16,
        title: "Independence Cultural Parade",
        description: "Miranda House, Delhi University celebrates Independence week with its annual cultural procession and stage festival. Performances representing 20+ states of India, a heritage textile display, and a patriotic slam poetry competition. Entry free, donations welcome.",
        venue: "Miranda House Lawns, North Campus, DU",
        price: 0,
        participants: 520,
        date: 15,
        month: 6,
        year: 2026,
        dateStr: "July 15, 2026",
        genre: "cultural",
        university: "Miranda House, Delhi University",
        icon: "🇮🇳",
        likes: 97,
        image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600&q=80"
    },

    // ── AUGUST ────────────────────────────────────
    {
        id: 17,
        title: "National Science Quiz",
        description: "IISc Bangalore's Science Conclave hosts the country's most prestigious undergraduate science quiz. Covering physics, chemistry, mathematics, and frontier research. Past winners have gone on to Rhodes Scholarships and CSIR fellowships. Open to BSc and integrated MSc students.",
        venue: "J.N. Tata Auditorium, IISc, Bangalore",
        price: 100,
        participants: 140,
        date: 6,
        month: 7,
        year: 2026,
        dateStr: "August 6, 2026",
        genre: "tech",
        university: "IISc Bangalore",
        icon: "🔬",
        likes: 46,
        image: "https://images.unsplash.com/photo-1564325724739-bae0bd08762c?w=600&q=80"
    },
    {
        id: 18,
        title: "SRCC Business Conclave",
        description: "Shri Ram College of Commerce hosts its 31st annual Business Conclave — one of India's most prestigious student-run commerce events. Keynotes from CFOs of HDFC Bank and Reliance Jio, a live stock-trading simulation, and the iconic SRCC case study competition.",
        venue: "SRCC Auditorium, North Campus, Delhi University",
        price: 180,
        participants: 260,
        date: 22,
        month: 7,
        year: 2026,
        dateStr: "August 22, 2026",
        genre: "business",
        university: "SRCC, Delhi University",
        icon: "📊",
        likes: 103,
        image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&q=80"
    },

    // ── SEPTEMBER ─────────────────────────────────
    {
        id: 19,
        title: "Freshers' Fiesta",
        description: "Amity University Noida's grand welcome event for the Class of 2026. Three days of cultural performances, gaming tournaments, sports events, and a formal induction ceremony. The highlight is the inter-batch talent show that has become a viral tradition on social media.",
        venue: "Amity University Auditorium, Sector 125, Noida",
        price: 50,
        participants: 800,
        date: 6,
        month: 8,
        year: 2026,
        dateStr: "September 6, 2026",
        genre: "cultural",
        university: "Amity University, Noida",
        icon: "🎊",
        likes: 135,
        image: "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=600&q=80"
    },

    // ── OCTOBER ───────────────────────────────────
    {
        id: 21,
        title: "Kshitij Techfest",
        description: "IIT Kharagpur's Kshitij is Asia's largest techno-management fest. This edition features autonomous vehicle racing, hackathons, and talks by ex-NASA engineers and DRDO scientists. Attracts 70,000+ participants from 1,800+ colleges across 40 countries annually.",
        venue: "Technology Students' Gymkhana, IIT Kharagpur",
        price: 450,
        participants: 500,
        date: 5,
        month: 9,
        year: 2026,
        dateStr: "October 5, 2026",
        genre: "tech",
        university: "IIT Kharagpur",
        icon: "⚙️",
        likes: 176,
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80"
    },
    {
        id: 22,
        title: "Durga Puja Cultural Mela",
        description: "Presidency University Kolkata's annual Durga Puja celebration — a UNESCO-recognised tradition in the city. Student-built pandals, live dhak performances, classical Odissi and Rabindra Nritya, and a food festival showcasing authentic Bengali cuisine. Open to all.",
        venue: "Presidency University Quadrangle, College Street, Kolkata",
        price: 0,
        participants: 650,
        date: 12,
        month: 9,
        year: 2026,
        dateStr: "October 12, 2026",
        genre: "cultural",
        university: "Presidency University, Kolkata",
        icon: "🪔",
        likes: 158,
        image: "https://images.unsplash.com/photo-1617875216004-78f15839c578?w=1600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZHVyZ2ElMjBwb29qYSUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D"
    },
    {
        id: 23,
        title: "Autumn Half Marathon",
        description: "BHU Varanasi's annual campus half marathon winding through the historic Banaras Hindu University grounds — one of Asia's largest university campuses. 5K, 10K, and 21K categories. Registered runners receive a custom BHU finisher medal and access to the post-run yoga and wellness camp.",
        venue: "BHU Main Gate, Lanka, Varanasi",
        price: 200,
        participants: 420,
        date: 25,
        month: 9,
        year: 2026,
        dateStr: "October 25, 2026",
        genre: "sports",
        university: "BHU Varanasi",
        icon: "🏃",
        likes: 72,
        image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&q=80"
    },

    // ── NOVEMBER ──────────────────────────────────
    {
        id: 24,
        title: "TechTatva",
        description: "Manipal Institute of Technology's flagship annual tech fest, one of the biggest in Karnataka. Includes competitive robotics, IoT workshops, a national-level coding Olympiad, and a startup demo day with Manipal alumni investors. Pre-registrations close 48 hours before event.",
        venue: "MIT Manipal, Udupi District, Karnataka",
        price: 300,
        participants: 340,
        date: 8,
        month: 10,
        year: 2026,
        dateStr: "November 8, 2026",
        genre: "tech",
        university: "Manipal University",
        icon: "🔧",
        likes: 95,
        image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&q=80"
    },
    {
        id: 25,
        title: "Model United Nations",
        description: "Ashoka University Sonipat hosts AshokaMUN — the premier liberal-arts MUN in India. Six committees including UNSC, WHO, and a special African Union committee. Delegates from St. Stephen's, LSR, Hindu College, and international schools. Best Delegate wins a fully-funded NMUN trip to New York.",
        venue: "Academic Block, Ashoka University, Rai, Sonipat",
        price: 250,
        participants: 300,
        date: 19,
        month: 10,
        year: 2026,
        dateStr: "November 19, 2026",
        genre: "business",
        university: "Ashoka University",
        icon: "🌐",
        likes: 118,
        image: "https://images.unsplash.com/photo-1543269664-56d93c0c99db?w=600&q=80"
    },

    // ── DECEMBER ──────────────────────────────────
    {
        id: 27,
        title: "Winter Hackathon",
        description: "IIT Madras' Centre for Innovation presents HackCFI — a 36-hour product hackathon with problem statements from BHEL, Freshworks, and Indian Railways. Past editions have resulted in two successful startups. Top teams get direct interview calls from Freshworks and Zoho.",
        venue: "IC&SR Building, IIT Madras, Adyar, Chennai",
        price: 400,
        participants: 200,
        date: 7,
        month: 11,
        year: 2026,
        dateStr: "December 7, 2026",
        genre: "tech",
        university: "IIT Madras",
        icon: "❄️",
        likes: 88,
        image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&q=80"
    },
    {
        id: 28,
        title: "Farewell Cultural Night",
        description: "Christ University Bangalore's grand annual farewell event for final-year students — 'Chrysalis'. A magical evening of alumni performances, faculty tributes, and a gala dinner. Known for its emotional skit tradition where juniors roast seniors. Black-tie dress code. Final-year students and faculty only.",
        venue: "Christ University Main Auditorium, Hosur Road, Bangalore",
        price: 150,
        participants: 370,
        date: 20,
        month: 11,
        year: 2026,
        dateStr: "December 20, 2026",
        genre: "cultural",
        university: "Christ University, Bangalore",
        icon: "🎓",
        likes: 141,
        image: "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?w=600&q=80"
    },
];

let uploadedImageBase64 = "";
let likedEvents      = JSON.parse(localStorage.getItem("likedEvents") || "[]");
let currentFilter         = "";
let currentSearch         = "";
let currentDateFilter     = "";
let currentPriceFilter    = "";
let currentSort           = "";
let currentUniversityFilter = "";
let currentTickets = 1;

// ── IMAGE UPLOAD HELPERS ────────────────────────
function handleImageUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
        showToast("Image too large (max 2MB) ❌");
        return;
    }
    const reader = new FileReader();
    reader.onload = e => {
        uploadedImageBase64 = e.target.result;
        document.getElementById("imagePreview").src = e.target.result;
        document.getElementById("imagePreviewWrapper").style.display = "block";
        document.querySelector(".image-upload-btn").style.display = "none";
    };
    reader.readAsDataURL(file);
}

function removeImage() {
    uploadedImageBase64 = "";
    document.getElementById("f-image-file").value = "";
    document.getElementById("imagePreviewWrapper").style.display = "none";
    document.querySelector(".image-upload-btn").style.display = "inline-flex";
}

// ── MERGE HARDCODED + ORGANIZER EVENTS ─────────
function getAllEvents() {
    const organizerEvents = JSON.parse(localStorage.getItem("organizerEvents") || "[]");
    return [...events, ...organizerEvents];
}

// ── TOAST ──────────────────────────────────────
function showToast(msg) {
    const toast = document.getElementById("toast") || createToastEl();
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove("show"), 2800);
}

function createToastEl() {
    const t = document.createElement("div");
    t.className = "toast";
    t.id = "toast";
    document.body.appendChild(t);
    return t;
}

// ================================================
// LOGIN PAGE
// ================================================
function login() {
    const name  = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    if (!name || !email) return;
    localStorage.setItem("userName", name);
    localStorage.setItem("userEmail", email);
    window.location.href = "dashboard.html";
}

// ================================================
// DASHBOARD — load & render events
// ================================================
function loadEvents() {
    const feed = document.getElementById("event-feed");
    if (!feed) return;

    // Greeting
    const greetingEl = document.getElementById("heroGreeting");
    if (greetingEl) {
        const name = localStorage.getItem("userName") || "there";
        const h    = new Date().getHours();
        const greet = h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
        greetingEl.textContent = `${greet}, ${name}! 👋`;
    }

    // Avatar initial
    const avatar = document.getElementById("userAvatar");
    if (avatar) {
        const name = localStorage.getItem("userName") || "U";
        avatar.textContent = name.charAt(0).toUpperCase();
    }

    renderEvents();

    // Genre chip filter
    document.querySelectorAll(".chip").forEach(chip => {
        chip.addEventListener("click", () => {
            document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
            chip.classList.add("active");
            currentFilter = chip.dataset.genre;
            updateActiveFiltersBadge();
            renderEvents();
        });
    });

    // Populate university dropdown dynamically
    const uniSelectEl = document.getElementById("universityFilter");
    if (uniSelectEl) {
        const unis = [...new Set(getAllEvents().map(ev => ev.university))].sort();
        unis.forEach(u => {
            const opt = document.createElement("option");
            opt.value = u;
            opt.textContent = u;
            uniSelectEl.appendChild(opt);
        });
        uniSelectEl.addEventListener("change", e => {
            currentUniversityFilter = e.target.value;
            updateActiveFiltersBadge();
            renderEvents();
        });
    }

    // Search
    const searchInput = document.getElementById("universitySearch");
    if (searchInput) {
        searchInput.addEventListener("input", e => {
            currentSearch = e.target.value.toLowerCase().trim();
            updateActiveFiltersBadge();
            renderEvents();
        });
    }

    // Date filter
    const dateFilterEl = document.getElementById("dateFilter");
    if (dateFilterEl) {
        dateFilterEl.addEventListener("change", e => {
            currentDateFilter = e.target.value;
            updateActiveFiltersBadge();
            renderEvents();
        });
    }

    // Price filter
    const priceFilterEl = document.getElementById("priceFilter");
    if (priceFilterEl) {
        priceFilterEl.addEventListener("change", e => {
            currentPriceFilter = e.target.value;
            updateActiveFiltersBadge();
            renderEvents();
        });
    }

    // Sort
    const sortSelectEl = document.getElementById("sortSelect");
    if (sortSelectEl) {
        sortSelectEl.addEventListener("change", e => {
            currentSort = e.target.value;
            updateActiveFiltersBadge();
            renderEvents();
        });
    }
}

function updateActiveFiltersBadge() {
    const badge    = document.getElementById("activeFiltersBadge");
    const clearBtn = document.getElementById("clearFiltersBtn");
    if (!badge) return;

    let count = 0;
    if (currentFilter)           count++;
    if (currentSearch)           count++;
    if (currentDateFilter)       count++;
    if (currentPriceFilter)      count++;
    if (currentSort)             count++;
    if (currentUniversityFilter) count++;

    if (count > 0) {
        badge.textContent = `${count} active filter${count > 1 ? "s" : ""}`;
        badge.style.display = "inline-flex";
        if (clearBtn) clearBtn.style.display = "inline-flex";
    } else {
        badge.style.display = "none";
        if (clearBtn) clearBtn.style.display = "none";
    }
}

function clearAllFilters() {
    currentFilter           = "";
    currentSearch           = "";
    currentDateFilter       = "";
    currentPriceFilter      = "";
    currentSort             = "";
    currentUniversityFilter = "";

    document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
    const allChip = document.querySelector(".chip[data-genre='']");
    if (allChip) allChip.classList.add("active");

    const searchInput   = document.getElementById("universitySearch");
    const dateFilterEl  = document.getElementById("dateFilter");
    const priceFilterEl = document.getElementById("priceFilter");
    const sortSelectEl  = document.getElementById("sortSelect");
    const uniFilterEl   = document.getElementById("universityFilter");
    if (searchInput)   searchInput.value   = "";
    if (dateFilterEl)  dateFilterEl.value  = "";
    if (priceFilterEl) priceFilterEl.value = "";
    if (sortSelectEl)  sortSelectEl.value  = "";
    if (uniFilterEl)   uniFilterEl.value   = "";

    updateActiveFiltersBadge();
    renderEvents();
}

function renderEvents() {
    const feed = document.getElementById("event-feed");
    if (!feed) return;

    const todayDate = new Date().getDate();

    const allEvents = getAllEvents();
    let filtered = allEvents.filter(ev => {
        const matchGenre      = !currentFilter || ev.genre === currentFilter;
        const matchUniversity = !currentUniversityFilter || ev.university === currentUniversityFilter;
        const matchSearch     = !currentSearch ||
            ev.university.toLowerCase().includes(currentSearch) ||
            ev.title.toLowerCase().includes(currentSearch);

        let matchDate = true;
        if (currentDateFilter === "week") {
            matchDate = ev.date >= 1 && ev.date <= 7;
        } else if (currentDateFilter === "upcoming") {
            matchDate = ev.date >= todayDate;
        }
        // "month" and "" → no extra constraint

        let matchPrice = true;
        if (currentPriceFilter === "free") {
            matchPrice = ev.price === 0;
        } else if (currentPriceFilter === "under200") {
            matchPrice = ev.price < 200;
        } else if (currentPriceFilter === "under500") {
            matchPrice = ev.price < 500;
        } else if (currentPriceFilter === "premium") {
            matchPrice = ev.price > 500;
        }

        return matchGenre && matchUniversity && matchSearch && matchDate && matchPrice;
    });

    if (currentSort === "popular") {
        filtered = [...filtered].sort((a, b) => (b.likes || 0) - (a.likes || 0));
    } else if (currentSort === "priceLow") {
        filtered = [...filtered].sort((a, b) => a.price - b.price);
    } else if (currentSort === "priceHigh") {
        filtered = [...filtered].sort((a, b) => b.price - a.price);
    } else if (currentSort === "dateSoon") {
        filtered = [...filtered].sort((a, b) => a.date - b.date);
    }

    if (!filtered.length) {
        feed.innerHTML = `
            <div class="empty-state">
                <span class="empty-icon">🔍</span>
                <h3>No events found</h3>
                <p>Try a different filter or search term</p>
            </div>`;
        return;
    }

    const genreLabel = { tech: "Tech", cultural: "Cultural", sports: "Sports", business: "Business" };

    feed.innerHTML = filtered.map(ev => {
        const liked  = likedEvents.includes(ev.id);
        const imgSrc = ev.image || `https://picsum.photos/seed/${ev.id}/600/300`;
        return `
        <div class="event-card" data-genre="${ev.genre}" data-event-id="${ev.id}">
            <div class="event-card-image">
                <img src="${imgSrc}" alt="${ev.title}" loading="lazy"
                    onerror="this.src='https://picsum.photos/seed/${ev.id}/600/300'">
            </div>
            <div class="event-card-header">
                <div class="event-icon">${ev.icon}</div>
                <span class="event-badge badge-${ev.genre}">${genreLabel[ev.genre] || ev.genre}</span>
                <h3>${ev.title}</h3>
                <div class="event-meta">${ev.university}</div>
            </div>
            <div class="event-card-body">
                <p>${ev.description}</p>
                <div class="event-info-row">
                    <div class="info-chip">${ev.dateStr || ("March " + ev.date)}</div>
                    <div class="info-chip">₹${ev.price}</div>
                    <div class="info-chip">${ev.participants} going</div>
                </div>
            </div>
            <div class="event-card-footer">
                <div class="card-actions">
                    <button
                        class="action-btn like-btn ${liked ? "liked" : ""}"
                        onclick="event.stopPropagation(); toggleLike(${ev.id}, this)"
                    >${liked ? "❤️" : "🤍"} <span>${ev.likes + (liked ? 1 : 0)}</span></button>
                    <button
                        class="action-btn share-btn"
                        onclick="event.stopPropagation(); shareEvent('${ev.title}')"
                    >Share</button>
                </div>
                <button class="view-btn" onclick="selectEvent(${ev.id})">View Details</button>
            </div>
        </div>`;
    }).join("");

}

function toggleLike(eventId, btn) {
    const ev = getAllEvents().find(e => e.id == eventId);
    if (!ev) return;
    const idx = likedEvents.indexOf(eventId);
    if (idx === -1) {
        likedEvents.push(eventId);
        btn.classList.add("liked");
        btn.innerHTML = `❤️ <span>${ev.likes + 1}</span>`;
    } else {
        likedEvents.splice(idx, 1);
        btn.classList.remove("liked");
        btn.innerHTML = `🤍 <span>${ev.likes}</span>`;
    }
    localStorage.setItem("likedEvents", JSON.stringify(likedEvents));
}

function shareEvent(title) {
    if (navigator.share) {
        navigator.share({ title: "Eventoo — " + title, text: "Check out " + title + " on Eventoo!" });
    } else {
        navigator.clipboard.writeText(window.location.href)
            .then(() => showToast("Link copied to clipboard! 🔗"))
            .catch(() => showToast("Copy the URL from your browser 🔗"));
    }
}

// ── SELECT EVENT ───────────────────────────────
function selectEvent(eventId) {
    const ev = getAllEvents().find(e => e.id == eventId);
    if (!ev) return;
    localStorage.setItem("selectedEvent", JSON.stringify(ev));
    window.location.href = "event-details.html";
}

// ================================================
// EVENT DETAILS PAGE
// ================================================
function loadEventDetails() {
    if (!document.getElementById("event-title")) return;
    const ev = JSON.parse(localStorage.getItem("selectedEvent"));
    if (!ev) { window.location.href = "dashboard.html"; return; }

    document.getElementById("event-title").textContent       = ev.title;
    document.getElementById("event-description").textContent = ev.description;
    document.getElementById("event-venue").textContent       = ev.venue;
    document.getElementById("event-date").textContent        = ev.dateStr || `March ${ev.date}, 2026`;
    document.getElementById("event-price").textContent       = `₹${ev.price} per ticket`;
    document.getElementById("event-participants").textContent = `${ev.participants} registered`;

    const iconEl = document.getElementById("event-icon");
    if (iconEl) iconEl.textContent = ev.icon || "🎉";

    document.title = `${ev.title} — Eventoo`;
}

// ── NAVIGATION ─────────────────────────────────
function goToPayment() {
    window.location.href = "payment.html";
}

function joinChat() {
    window.location.href = "chat.html";
}

function openCalendar() {
    window.location.href = "calendar.html";
}

function goBack() {
    window.location.href = "dashboard.html";
}

// ================================================
// PAYMENT PAGE
// ================================================
function loadPaymentPage() {
    if (!document.getElementById("eventName")) return;

    const ev = JSON.parse(localStorage.getItem("selectedEvent"));
    if (!ev) { window.location.href = "dashboard.html"; return; }

    currentTickets = 1;
    document.getElementById("eventName").textContent       = ev.title;
    document.getElementById("ticketCountDisplay").textContent = currentTickets;
    updateTotal(ev.price);

    // Payment method toggle
    document.querySelectorAll(".method-card").forEach(card => {
        card.addEventListener("click", () => {
            document.querySelectorAll(".method-card").forEach(c => c.classList.remove("selected"));
            card.classList.add("selected");
            const val = card.querySelector("input").value;
            document.getElementById("cardDetails").style.display = val === "card" ? "block" : "none";
            document.getElementById("upiDetails").style.display  = val === "upi"  ? "block" : "none";
        });
    });

    // Card number auto-format with spaces
    const cardInput = document.getElementById("cardNumber");
    if (cardInput) {
        cardInput.addEventListener("input", function () {
            const digits = this.value.replace(/\D/g, "").substring(0, 16);
            this.value = digits.replace(/(.{4})/g, "$1 ").trim();
        });
    }
}

function changeTickets(delta) {
    const ev = JSON.parse(localStorage.getItem("selectedEvent"));
    if (!ev) return;
    currentTickets = Math.max(1, Math.min(10, currentTickets + delta));
    document.getElementById("ticketCountDisplay").textContent = currentTickets;
    updateTotal(ev.price);
}

function updateTotal(pricePerTicket) {
    const total = pricePerTicket * currentTickets;
    const el = document.getElementById("totalPrice");
    if (el) el.textContent = `₹${total}`;
    localStorage.setItem("ticketCount", currentTickets);
    localStorage.setItem("totalPrice", total);
}

function completePayment() {
    const btn = document.getElementById("payNowBtn");
    if (btn) {
        btn.textContent = "Processing…";
        btn.disabled = true;
    }

    const ev    = JSON.parse(localStorage.getItem("selectedEvent") || "null");
    const count = parseInt(localStorage.getItem("ticketCount") || "1");
    if (ev) {
        const history = JSON.parse(localStorage.getItem("ticketHistory") || "[]");
        history.push({
            id:          Date.now(),
            eventId:     ev.id,
            eventTitle:  ev.title,
            eventIcon:   ev.icon || "🎉",
            venue:       ev.venue,
            date:        ev.dateStr || `March ${ev.date}, 2026`,
            price:       ev.price * count,
            ticketCount: count,
            purchasedAt: new Date().toISOString()
        });
        localStorage.setItem("ticketHistory", JSON.stringify(history));
    }

    setTimeout(() => {
        window.location.href = "qr.html";
    }, 1600);
}

// ================================================
// QR PAGE
// ================================================
function loadQRPage() {
    const qrImg = document.getElementById("qr-image");
    if (!qrImg) return;

    const ev = JSON.parse(localStorage.getItem("selectedEvent"));
    if (!ev) return;

    const nameEl = document.getElementById("qrEventName");
    if (nameEl) nameEl.textContent = `${ev.title} · ${localStorage.getItem("ticketCount") || 1} ticket(s)`;

    const userName = localStorage.getItem("userName") || "Guest";
    const qrText   = encodeURIComponent(`${ev.title} | ${userName} | EntryPass`);
    qrImg.src = `https://quickchart.io/qr?size=200&text=${qrText}`;
}

// ================================================
// TICKET HISTORY PAGE
// ================================================
function loadTicketHistory() {
    const grid = document.getElementById("ticketHistoryGrid");
    if (!grid) return;

    const history = JSON.parse(localStorage.getItem("ticketHistory") || "[]");

    if (!history.length) {
        grid.innerHTML = `
            <div class="ticket-history-empty">
                <div class="th-empty-icon">🎟️</div>
                <h3>No tickets yet</h3>
                <p>Events you register for will appear here</p>
                <a href="dashboard.html" class="th-browse-btn"><i class='bx bx-compass'></i> Browse Events</a>
            </div>`;
        return;
    }

    const today = new Date();
    grid.innerHTML = history.slice().reverse().map(t => {
        const purchaseDate = new Date(t.purchasedAt);
        const eventDateNum = parseInt(t.date);
        // Treat events with a date string in the past as Past, otherwise Upcoming
        const isPast = purchaseDate < today && !isNaN(eventDateNum)
            ? today.getDate() > eventDateNum && today.getMonth() >= 2 /* March */
            : false;
        const statusClass = isPast ? "th-status-past" : "th-status-upcoming";
        const statusText  = isPast ? "Past" : "Upcoming";
        const qrText      = encodeURIComponent(t.eventTitle + " | EntryPass | " + t.id);

        return `
        <div class="th-card">
            <div class="th-card-body">
                <div class="th-card-top">
                    <span class="th-event-icon">${t.eventIcon}</span>
                    <div class="th-event-info">
                        <h3 class="th-event-title">${t.eventTitle}</h3>
                        <span class="th-status ${statusClass}">${statusText}</span>
                    </div>
                </div>
                <div class="th-meta">
                    <div class="th-meta-row"><i class='bx bx-calendar'></i> ${t.date}</div>
                    <div class="th-meta-row"><i class='bx bx-map-pin'></i> ${t.venue}</div>
                    <div class="th-meta-row"><i class='bx bx-money'></i> ₹${t.price} paid</div>
                    <div class="th-meta-row"><i class='bx bx-ticket'></i> ${t.ticketCount} ticket${t.ticketCount !== 1 ? "s" : ""}</div>
                </div>
            </div>
            <div class="th-card-qr">
                <img src="https://quickchart.io/qr?size=120&text=${qrText}" alt="QR" width="90" height="90">
                <p class="th-purchased-at">Purchased ${purchaseDate.toLocaleDateString("en-IN", { day:"numeric", month:"short" })}</p>
            </div>
        </div>`;
    }).join("");
}

// ================================================
// CHAT PAGE
// ================================================
const seedMessages = [
    { sender: "Priya S.",  text: "So excited for this event! 🎉",         time: "10:02 AM" },
    { sender: "Arjun K.",  text: "Same here! Anyone else from SRCC?",      time: "10:05 AM" },
    { sender: "Neha M.",   text: "Me! Already got 2 tickets 🙋",           time: "10:07 AM" },
    { sender: "Rohit D.",  text: "What's the entry requirement?",           time: "10:10 AM" },
    { sender: "Priya S.",  text: "Just show the QR at the gate 👍",        time: "10:11 AM" },
];

function loadChat() {
    const container = document.getElementById("chatMessages");
    if (!container) return;

    const ev = JSON.parse(localStorage.getItem("selectedEvent"));
    const nameEl = document.getElementById("chatEventName");
    if (ev && nameEl) nameEl.textContent = `${ev.title} — Chat`;

    seedMessages.forEach(m => appendMessage(m.sender, m.text, m.time, false));
    scrollChat();
}

function sendMessage() {
    const input = document.getElementById("chatInput");
    if (!input) return;
    const text = input.value.trim();
    if (!text) return;

    const userName = localStorage.getItem("userName") || "You";
    const now  = new Date();
    const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    appendMessage(userName, text, time, true);
    input.value = "";
    scrollChat();
}

function appendMessage(sender, text, time, isSent) {
    const container = document.getElementById("chatMessages");
    if (!container) return;

    const div = document.createElement("div");
    div.className = `chat-message ${isSent ? "sent" : "received"}`;
    div.innerHTML = `
        ${!isSent ? `<div class="message-sender">${sender}</div>` : ""}
        <div class="message-bubble">${escapeHtml(text)}</div>
        <div class="message-time">${time}</div>
    `;
    container.appendChild(div);
}

function scrollChat() {
    const c = document.getElementById("chatMessages");
    if (c) c.scrollTop = c.scrollHeight;
}

function escapeHtml(str) {
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

// ================================================
// CALENDAR PAGE
// ================================================
function generateCalendar() {
    const grid = document.getElementById("calendarGrid");
    if (!grid) return;

    grid.innerHTML = "";

    const monthSelect = document.getElementById("monthSelect");
    const monthVal    = parseInt(monthSelect ? monthSelect.value : new Date().getMonth());
    const year        = 2026;
    const today       = new Date();
    const daysInMonth = new Date(year, monthVal + 1, 0).getDate();
    const firstDayOfWeek = new Date(year, monthVal, 1).getDay(); // 0=Sun
    const allCalEvents = getAllEvents();

    // Empty filler cells for offset
    for (let i = 0; i < firstDayOfWeek; i++) {
        const empty = document.createElement("div");
        empty.className = "calendar-day empty-day";
        grid.appendChild(empty);
    }

    for (let d = 1; d <= daysInMonth; d++) {
        const cell = document.createElement("div");
        cell.className = "calendar-day";
        cell.innerHTML = `<span>${d}</span>`;

        // Highlight today
        const isToday = today.getFullYear() === year &&
                        today.getMonth()    === monthVal &&
                        today.getDate()     === d;
        if (isToday) cell.classList.add("today");

        // Check events
        const matchedEvent = allCalEvents.find(ev => {
            const evMonth = ev.month !== undefined ? ev.month : 2;
            return ev.date === d && evMonth === monthVal;
        });
        if (matchedEvent) {
            cell.classList.add("has-event");
            cell.title = matchedEvent.title;

            const dot = document.createElement("div");
            dot.className = "event-dot";
            cell.appendChild(dot);

            const label = document.createElement("div");
            label.className = "event-cell-label";
            label.textContent = matchedEvent.title;
            cell.appendChild(label);

            cell.addEventListener("click", e => {
                e.stopPropagation();
                openCalendarPopup(matchedEvent, cell);
            });
        }

        grid.appendChild(cell);
    }
}

function openCalendarPopup(ev, cell) {
    closeCalendarPopup();

    const genreLabel = { tech: "Tech", cultural: "Cultural", sports: "Sports", business: "Business" };
    const popup = document.createElement("div");
    popup.id = "calPopup";
    popup.className = "cal-popup";
    popup.innerHTML = `
        <div class="cal-popup-header">
            <span class="cal-popup-icon">${ev.icon || "🎉"}</span>
            <div>
                <h3 class="cal-popup-title">${ev.title}</h3>
                <span class="event-badge badge-${ev.genre}">${genreLabel[ev.genre] || ev.genre}</span>
            </div>
        </div>
        <div class="cal-popup-details">
            <div class="cal-popup-row"><i class='bx bx-map-pin'></i> ${ev.venue}</div>
            <div class="cal-popup-row"><i class='bx bx-calendar'></i> ${ev.dateStr || `March ${ev.date}, 2026`}</div>
            <div class="cal-popup-row"><i class='bx bx-money'></i> ₹${ev.price}</div>
        </div>
        <button class="cal-popup-btn" onclick="selectEvent(${ev.id})">View Details →</button>
    `;
    document.body.appendChild(popup);

    // Smart positioning using fixed coords
    const rect = cell.getBoundingClientRect();
    const popupW = 264;
    const popupH = 220;
    let top = rect.top;
    if (top + popupH > window.innerHeight - 16) top = window.innerHeight - popupH - 16;
    top = Math.max(8, top);

    if (rect.left + rect.width / 2 > window.innerWidth / 2) {
        popup.style.left = `${Math.max(8, rect.left - popupW - 8)}px`;
    } else {
        popup.style.left = `${Math.min(rect.right + 8, window.innerWidth - popupW - 8)}px`;
    }
    popup.style.top = `${top}px`;

    setTimeout(() => document.addEventListener("click", closeCalendarPopup, { once: true }), 0);
}

function closeCalendarPopup() {
    const existing = document.getElementById("calPopup");
    if (existing) existing.remove();
}

// ================================================
// PROFILE PANEL
// ================================================

function openProfilePanel() {
    const panel   = document.getElementById("profilePanel");
    const overlay = document.getElementById("profileOverlay");
    if (!panel) return;

    const name  = localStorage.getItem("userName")  || "Guest";
    const email = localStorage.getItem("userEmail") || "";

    document.getElementById("profileAvatarLg").textContent = name.charAt(0).toUpperCase();
    document.getElementById("profileName").textContent     = name;
    document.getElementById("profileEmail").textContent    = email || "No email set";

    // Always open in view mode
    document.getElementById("profileViewMode").style.display  = "block";
    document.getElementById("profileEditMode").style.display  = "none";

    populateLikedEvents();
    populateTickets();

    panel.classList.add("open");
    overlay.classList.add("show");
    document.body.style.overflow = "hidden";
}

function closeProfilePanel() {
    const panel   = document.getElementById("profilePanel");
    const overlay = document.getElementById("profileOverlay");
    if (!panel) return;
    panel.classList.remove("open");
    overlay.classList.remove("show");
    document.body.style.overflow = "";
}

function enableProfileEdit() {
    document.getElementById("profileNameInput").value  = localStorage.getItem("userName")  || "";
    document.getElementById("profileEmailInput").value = localStorage.getItem("userEmail") || "";
    document.getElementById("profileViewMode").style.display = "none";
    document.getElementById("profileEditMode").style.display = "block";
}

function saveProfileEdit() {
    const name  = document.getElementById("profileNameInput").value.trim();
    const email = document.getElementById("profileEmailInput").value.trim();
    if (!name) { showToast("Name cannot be empty ❌"); return; }

    localStorage.setItem("userName", name);
    if (email) localStorage.setItem("userEmail", email);

    document.getElementById("profileName").textContent    = name;
    document.getElementById("profileEmail").textContent   = email || "No email set";
    document.getElementById("profileAvatarLg").textContent = name.charAt(0).toUpperCase();

    // Sync nav avatar + greeting live
    const navAvatar = document.getElementById("userAvatar");
    if (navAvatar) navAvatar.textContent = name.charAt(0).toUpperCase();
    const greetingEl = document.getElementById("heroGreeting");
    if (greetingEl) {
        const h = new Date().getHours();
        const greet = h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
        greetingEl.textContent = `${greet}, ${name}! 👋`;
    }

    document.getElementById("profileViewMode").style.display = "block";
    document.getElementById("profileEditMode").style.display = "none";
    showToast("Profile updated! ✅");
}

function populateLikedEvents() {
    const container = document.getElementById("profileLikedEvents");
    if (!container) return;

    const allEvs = getAllEvents();
    const liked  = likedEvents.map(id => allEvs.find(ev => ev.id == id)).filter(Boolean);

    if (!liked.length) {
        container.innerHTML = `<p class="profile-empty">No liked events yet</p>`;
        return;
    }

    const genreLabel = { tech: "Tech", cultural: "Cultural", sports: "Sports", business: "Business" };
    container.innerHTML = liked.map(ev => `
        <div class="liked-card" onclick="closeProfilePanel(); selectEvent(${ev.id})">
            <span class="liked-card-icon">${ev.icon}</span>
            <div class="liked-card-info">
                <p class="liked-card-title">${ev.title}</p>
                <span class="event-badge badge-${ev.genre}">${genreLabel[ev.genre] || ev.genre}</span>
            </div>
        </div>`).join("");
}

function populateTickets() {
    const container = document.getElementById("profileTickets");
    if (!container) return;

    const ev    = JSON.parse(localStorage.getItem("selectedEvent") || "null");
    const count = parseInt(localStorage.getItem("ticketCount") || "0");

    if (!ev || !count) {
        container.innerHTML = `<p class="profile-empty">No tickets purchased yet</p>`;
        return;
    }

    container.innerHTML = `
        <div class="ticket-card">
            <span class="ticket-icon">🎟️</span>
            <div>
                <p class="ticket-title">${ev.title}</p>
                <p class="ticket-count">${count} ticket${count !== 1 ? "s" : ""}</p>
            </div>
        </div>`;
}

function logoutUser() {
    localStorage.removeItem("userName");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("likedEvents");
    window.location.href = "index.html";
}

// ================================================
// ORGANIZER PORTAL — Auth & CRUD
// ================================================

function switchTab(tab) {
    document.getElementById("loginForm").style.display    = tab === "login"    ? "block" : "none";
    document.getElementById("registerForm").style.display = tab === "register" ? "block" : "none";
    document.getElementById("tabLogin").classList.toggle("active",    tab === "login");
    document.getElementById("tabRegister").classList.toggle("active", tab === "register");
}

function organizerLogin() {
    const email    = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;
    if (!email || !password) { showToast("Please fill in all fields ❌"); return; }

    const organizers = JSON.parse(localStorage.getItem("organizers") || "[]");
    const org = organizers.find(o => o.email === email && o.password === password);
    if (!org) { showToast("Invalid email or password ❌"); return; }

    localStorage.setItem("organizerSession", JSON.stringify({ email: org.email, name: org.name }));
    showToast("Welcome back, " + org.name + "! 🎉");
    setTimeout(() => { window.location.href = "organizer-dashboard.html"; }, 800);
}

function organizerRegister() {
    const name     = document.getElementById("regName").value.trim();
    const email    = document.getElementById("regEmail").value.trim();
    const password = document.getElementById("regPassword").value;
    if (!name || !email || !password) { showToast("Please fill in all fields ❌"); return; }
    if (password.length < 6) { showToast("Password must be at least 6 characters ❌"); return; }

    const organizers = JSON.parse(localStorage.getItem("organizers") || "[]");
    if (organizers.find(o => o.email === email)) { showToast("Email already registered ❌"); return; }

    organizers.push({ name, email, password });
    localStorage.setItem("organizers", JSON.stringify(organizers));
    localStorage.setItem("organizerSession", JSON.stringify({ email, name }));
    showToast("Account created! Welcome, " + name + " 🎉");
    setTimeout(() => { window.location.href = "organizer-dashboard.html"; }, 800);
}

function organizerLogout() {
    localStorage.removeItem("organizerSession");
    window.location.href = "organizer-login.html";
}

function requireOrganizerAuth() {
    const session = JSON.parse(localStorage.getItem("organizerSession") || "null");
    if (!session) { window.location.href = "organizer-login.html"; return null; }
    return session;
}

// ── ORGANIZER DASHBOARD ─────────────────────────
function loadOrganizerLoginPage() {
    if (!document.getElementById("loginForm")) return;
    const session = JSON.parse(localStorage.getItem("organizerSession") || "null");
    if (session) window.location.href = "organizer-dashboard.html";
}

function loadOrganizerDashboard() {
    const feed = document.getElementById("org-event-feed");
    if (!feed) return;

    const session = requireOrganizerAuth();
    if (!session) return;

    const greetingEl = document.getElementById("orgGreeting");
    if (greetingEl) {
        const h = new Date().getHours();
        const greet = h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
        greetingEl.textContent = `${greet}, ${session.name}! 👋`;
    }

    renderOrganizerEvents(session.email);
}

function renderOrganizerEvents(email) {
    const feed = document.getElementById("org-event-feed");
    if (!feed) return;

    const allOrgEvents = JSON.parse(localStorage.getItem("organizerEvents") || "[]");
    const myEvents = allOrgEvents.filter(ev => ev.organizerEmail === email);
    const genreLabel = { tech: "Tech", cultural: "Cultural", sports: "Sports", business: "Business" };

    if (!myEvents.length) {
        feed.innerHTML = `
            <div class="empty-state" style="grid-column:1/-1">
                <span class="empty-icon">🎟️</span>
                <h3>No events yet</h3>
                <p>Create your first event and it will appear on the public feed</p>
                <button class="btn-save" style="margin-top:16px" onclick="window.location.href='organizer-add-event.html'">+ Add Event</button>
            </div>`;
        return;
    }

    feed.innerHTML = myEvents.map(ev => {
        const imgSrc = ev.image || `https://picsum.photos/seed/${ev.id}/600/300`;
        return `
        <div class="event-card" data-genre="${ev.genre}" data-event-id="${ev.id}">
            <div class="event-card-image">
                <img src="${imgSrc}" alt="${ev.title}" loading="lazy"
                    onerror="this.src='https://picsum.photos/seed/${ev.id}/600/300'">
            </div>
            <div class="event-card-header">
                <div class="event-icon">${ev.icon}</div>
                <span class="event-badge badge-${ev.genre}">${genreLabel[ev.genre] || ev.genre}</span>
                <h3>${ev.title}</h3>
                <div class="event-meta">${ev.university}</div>
            </div>
            <div class="event-card-body">
                <p>${ev.description}</p>
                <div class="event-info-row">
                    <div class="info-chip">📅 ${ev.dateStr}</div>
                    <div class="info-chip">💰 ₹${ev.price}</div>
                    <div class="info-chip">👥 ${ev.participants}</div>
                </div>
            </div>
            <div class="event-card-footer">
                <div class="card-actions">
                    <button class="action-btn org-edit-btn" onclick="editOrganizerEvent(${ev.id})">✏️ Edit</button>
                    <button class="action-btn org-delete-btn" onclick="deleteOrganizerEvent(${ev.id})">🗑️ Delete</button>
                </div>
            </div>
        </div>`;
    }).join("");
}

function deleteOrganizerEvent(eventId) {
    if (!confirm("Delete this event? This cannot be undone.")) return;

    const allOrgEvents = JSON.parse(localStorage.getItem("organizerEvents") || "[]");
    localStorage.setItem("organizerEvents", JSON.stringify(allOrgEvents.filter(ev => ev.id !== eventId)));

    const session = JSON.parse(localStorage.getItem("organizerSession") || "null");
    if (session) renderOrganizerEvents(session.email);
    showToast("Event deleted 🗑️");
}

function editOrganizerEvent(eventId) {
    localStorage.setItem("editEventId", eventId);
    window.location.href = "organizer-add-event.html";
}

// ── ADD / EDIT EVENT FORM ───────────────────────
function loadAddEventForm() {
    if (!document.getElementById("f-title")) return;

    const session = requireOrganizerAuth();
    if (!session) return;

    const editId = localStorage.getItem("editEventId");
    if (!editId) return;

    const ev = JSON.parse(localStorage.getItem("organizerEvents") || "[]").find(e => e.id == editId);
    if (!ev) return;

    document.getElementById("formTitle").textContent      = "Edit Event";
    document.getElementById("f-title").value              = ev.title;
    document.getElementById("f-genre").value              = ev.genre;
    document.getElementById("f-description").value        = ev.description;
    document.getElementById("f-venue").value              = ev.venue;
    document.getElementById("f-university").value         = ev.university;
    document.getElementById("f-price").value              = ev.price;
    document.getElementById("f-participants").value       = ev.participants;
    document.getElementById("f-icon").value               = ev.icon;

    if (ev.year && ev.month !== undefined && ev.date) {
        const mm = String(ev.month + 1).padStart(2, "0");
        const dd = String(ev.date).padStart(2, "0");
        document.getElementById("f-date").value = `${ev.year}-${mm}-${dd}`;
    }

    if (ev.image) {
        uploadedImageBase64 = ev.image;
        document.getElementById("imagePreview").src = ev.image;
        document.getElementById("imagePreviewWrapper").style.display = "block";
        document.querySelector(".image-upload-btn").style.display = "none";
    }
}

function saveOrganizerEvent() {
    const session = requireOrganizerAuth();
    if (!session) return;

    const title        = document.getElementById("f-title").value.trim();
    const genre        = document.getElementById("f-genre").value;
    const description  = document.getElementById("f-description").value.trim();
    const venue        = document.getElementById("f-venue").value.trim();
    const university   = document.getElementById("f-university").value.trim();
    const dateVal      = document.getElementById("f-date").value;
    const price        = parseInt(document.getElementById("f-price").value) || 0;
    const participants = parseInt(document.getElementById("f-participants").value) || 1;
    const icon         = document.getElementById("f-icon").value;

    if (!title || !genre || !description || !venue || !university || !dateVal) {
        showToast("Please fill in all required fields ❌");
        return;
    }

    const dateObj = new Date(dateVal + "T00:00:00");
    const months  = ["January","February","March","April","May","June",
                     "July","August","September","October","November","December"];
    const dateStr = `${months[dateObj.getMonth()]} ${dateObj.getDate()}, ${dateObj.getFullYear()}`;

    const allOrgEvents = JSON.parse(localStorage.getItem("organizerEvents") || "[]");
    const editId = localStorage.getItem("editEventId");

    if (editId) {
        const idx = allOrgEvents.findIndex(ev => ev.id == editId);
        if (idx !== -1) {
            allOrgEvents[idx] = {
                ...allOrgEvents[idx],
                title, genre, description, venue, university, icon,
                price, participants,
                date: dateObj.getDate(), month: dateObj.getMonth(), year: dateObj.getFullYear(),
                dateStr,
                ...(uploadedImageBase64 ? { image: uploadedImageBase64 } : {})
            };
        }
        localStorage.removeItem("editEventId");
        showToast("Event updated! ✅");
    } else {
        const newEvent = {
            id: Date.now(),
            title, genre, description, venue, university, icon,
            price, participants,
            date: dateObj.getDate(), month: dateObj.getMonth(), year: dateObj.getFullYear(),
            dateStr, likes: 0, organizerEmail: session.email
        };
        if (uploadedImageBase64) newEvent.image = uploadedImageBase64;
        allOrgEvents.push(newEvent);
        showToast("Event added! 🎉");
    }

    localStorage.setItem("organizerEvents", JSON.stringify(allOrgEvents));
    setTimeout(() => { window.location.href = "organizer-dashboard.html"; }, 800);
}

// ================================================
// AUTO-INIT on every page
// ================================================
document.addEventListener("DOMContentLoaded", () => {
    // Set current month in calendar dropdown
    const monthSelect = document.getElementById("monthSelect");
    if (monthSelect) monthSelect.value = new Date().getMonth();

    loadEvents();
    loadEventDetails();
    loadPaymentPage();
    loadQRPage();
    loadChat();
    generateCalendar();
    loadOrganizerLoginPage();
    loadOrganizerDashboard();
    loadAddEventForm();
    loadTicketHistory();
});

// ================================================
// 3D DEPTH & ANIMATION SYSTEM
// ================================================

function init3DCards() {
    const applyTilt = card => {
        if (card._tilt3d) return;
        card._tilt3d = true;

        card.addEventListener("animationend", () => {
            card.style.animation = "none";
            card.style.opacity   = "1";
        }, { once: true });

        card.addEventListener("mousemove", e => {
            const r  = card.getBoundingClientRect();
            const dx = (e.clientX - r.left - r.width  / 2) / (r.width  / 2);
            const dy = (e.clientY - r.top  - r.height / 2) / (r.height / 2);
            const mx = ((e.clientX - r.left) / r.width  * 100).toFixed(1);
            const my = ((e.clientY - r.top)  / r.height * 100).toFixed(1);
            card.style.setProperty("--rx", `${(-dy * 10).toFixed(2)}deg`);
            card.style.setProperty("--ry", `${ (dx * 10).toFixed(2)}deg`);
            card.style.setProperty("--tz", "16px");
            card.style.setProperty("--mx", `${mx}%`);
            card.style.setProperty("--my", `${my}%`);
        });

        card.addEventListener("mouseleave", () => {
            card.style.setProperty("--rx", "0deg");
            card.style.setProperty("--ry", "0deg");
            card.style.setProperty("--tz", "0px");
        });
    };

    new MutationObserver(mutations => {
        mutations.forEach(m => {
            m.addedNodes.forEach(node => {
                if (node.nodeType !== 1) return;
                if (node.matches && node.matches(".event-card, .th-card")) applyTilt(node);
                if (node.querySelectorAll) node.querySelectorAll(".event-card, .th-card").forEach(applyTilt);
            });
        });
    }).observe(document.body, { childList: true, subtree: true });

    document.querySelectorAll(".event-card, .th-card").forEach(applyTilt);
}

function initGeometricShapes() {
    const ambient = document.querySelector(".ambient");
    if (!ambient) return;

    [
        { cls: "geo-square",  w: 130, h: 130, top:  "7%",    left:  "4%",   dur: "19s", delay: "0s"   },
        { cls: "geo-ring",    w: 200, h: 200, top:  "10%",   right: "6%",   dur: "28s", delay: "-5s"  },
        { cls: "geo-square",  w:  55, h:  55, top:  "58%",   left:  "12%",  dur: "15s", delay: "-9s"  },
        { cls: "geo-diamond", w:  80, h:  80, bottom:"22%",  right: "10%",  dur: "21s", delay: "-3s"  },
        { cls: "geo-ring",    w: 260, h: 260, bottom: "8%",  left:  "28%",  dur: "34s", delay: "-13s" },
        { cls: "geo-square",  w:  42, h:  42, top:  "38%",   right: "22%",  dur: "13s", delay: "-6s"  },
        { cls: "geo-diamond", w: 100, h: 100, top:  "74%",   left:  "54%",  dur: "24s", delay: "-18s" },
    ].forEach(s => {
        const el = document.createElement("div");
        el.className = `geo-shape ${s.cls}`;
        el.style.width  = s.w + "px";
        el.style.height = s.h + "px";
        if (s.top)    el.style.top    = s.top;
        if (s.bottom) el.style.bottom = s.bottom;
        if (s.left)   el.style.left   = s.left;
        if (s.right)  el.style.right  = s.right;
        el.style.setProperty("--dur",   s.dur);
        el.style.setProperty("--delay", s.delay);
        ambient.appendChild(el);
    });
}

function initCursorGlow() {
    const glow = document.createElement("div");
    glow.className = "cursor-glow";
    document.body.appendChild(glow);

    let ax = window.innerWidth / 2, ay = window.innerHeight / 2;
    let cx = ax, cy = ay;

    document.addEventListener("mousemove", e => { ax = e.clientX; ay = e.clientY; });

    const tick = () => {
        cx += (ax - cx) * 0.1;
        cy += (ay - cy) * 0.1;
        glow.style.left = cx + "px";
        glow.style.top  = cy + "px";
        requestAnimationFrame(tick);
    };
    tick();
}

function initScrollReveal() {
    const sel = ".stat-chip, .filter-select, .details-card, .payment-summary, .method-card, .form-card, .qr-container, .calendar-content";
    const io = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add("visible");
                io.unobserve(e.target);
            }
        });
    }, { threshold: 0.06 });

    document.querySelectorAll(sel).forEach(el => {
        el.classList.add("reveal");
        io.observe(el);
    });
}

function initLoginFloat() {
    const card = document.querySelector(".login-card");
    if (!card) return;
    let t = 0;
    const run = () => {
        t += 0.007;
        const rx = (Math.sin(t)       * 3.5).toFixed(3);
        const ry = (Math.cos(t * 0.8) * 4.5).toFixed(3);
        card.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg)`;
        requestAnimationFrame(run);
    };
    setTimeout(run, 660);
}

function initQRFloat() {
    const qr = document.querySelector(".qr-container");
    if (!qr) return;
    let t = 0;
    const run = () => {
        t += 0.008;
        const y = (Math.sin(t)       * 7.0).toFixed(2);
        const r = (Math.cos(t * 0.6) * 1.2).toFixed(3);
        qr.style.transform = `translateY(${y}px) rotate(${r}deg)`;
        requestAnimationFrame(run);
    };
    setTimeout(run, 560);
}

document.addEventListener("DOMContentLoaded", () => {
    init3DCards();
    initGeometricShapes();
    initCursorGlow();
    initScrollReveal();
    initLoginFloat();
    initQRFloat();
});
