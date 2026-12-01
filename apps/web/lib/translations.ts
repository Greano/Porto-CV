export type Language = "en" | "id"

export const translations = {
  en: {
    // Navigation
    work: "Work",
    research: "Research",
    publications: "Publications",
    talks: "Talks",
    about: "About & CV",
    contact: "Contact",
    exploreWork: "Explore work",
    aboutCV: "About & CV",

    // Hero
    role: "Gameplay Programmer & Audio Designer",
    exploreWorkBtn: "View work",
    aboutBtn: "About & CV",

    // Filters
    allWork: "All work",
    gameplay: "Gameplay",
    gameplayProgramming: "Gameplay programming",
    soundDesign: "Sound design",
    audio: "Audio",

    // Projects
    viewDetails: "View details",
    showLess: "Hide details",
    myRole: "My role",
    exampleRole: "Example role",
    context: "Context",
    viewProject: "View project",
    projectDetails: "Project details",
    workTitle: "Selected work",

    // Audio
    bgm: "BGM",
    sfx: "SFX",
    gateLatch: "Gate latch",
    floodedHallAmbience: "Flooded hall ambience",
    playAudio: "Play audio",
    pauseAudio: "Pause audio",
    audioPosition: "Audio position",
    muteAudio: "Mute audio",
    unmuteAudio: "Unmute audio",
    audioError: "This audio could not be loaded.",
    backToTop: "Back to top",

    // CV
    aboutMe: "About me",
    skillsAndTools: "Skills & tools",
    educationCV: "Education & CV",
    education: "Education",
    certifications: "Certifications",
    viewCv: "View online CV",
    downloadCv: "Download PDF",
    backToPortfolio: "Back to portfolio",
    viewCertificate: "View certificate",
    issuedOn: "Issued",
    validThrough: "Valid through",
    oddSemester: "Odd semester",
    evenSemester: "Even semester",
    profile: "Profile",
    skills: "Skills",
    awardsCompetitions: "Awards & competitions",
    experienceActivities: "Experience & activities",
    getInTouch: "Get in touch",
    gameProgrammingAudio: "For game programming, audio collaborations, and research.",
    sendEmail: "Send email",

    // Labels
    demo: "Demo",
    speaker: "Speaker",
    cto: "CTO",
  },
  id: {
    // Navigation
    work: "Kerja",
    research: "Penelitian",
    publications: "Publikasi",
    talks: "Talk",
    about: "Tentang & CV",
    contact: "Kontak",
    exploreWork: "Jelajahi kerja",
    aboutCV: "Tentang & CV",

    // Hero
    role: "Programmer Gameplay & Desainer Audio",
    exploreWorkBtn: "Lihat karya",
    aboutBtn: "Tentang & CV",

    // Filters
    allWork: "Semua kerja",
    gameplay: "Gameplay",
    gameplayProgramming: "Pemrograman gameplay",
    soundDesign: "Desain suara",
    audio: "Audio",

    // Projects
    viewDetails: "Lihat detail",
    showLess: "Tutup detail",
    myRole: "Peran saya",
    exampleRole: "Peran contoh",
    context: "Konteks",
    viewProject: "Lihat proyek",
    projectDetails: "Detail proyek",
    workTitle: "Kerja terpilih",

    // Audio
    bgm: "BGM",
    sfx: "SFX",
    gateLatch: "Kunci gerbang",
    floodedHallAmbience: "Ambien koridor genangan",
    playAudio: "Putar audio",
    pauseAudio: "Jeda audio",
    audioPosition: "Posisi audio",
    muteAudio: "Bisukan audio",
    unmuteAudio: "Aktifkan suara",
    audioError: "Audio ini gagal dimuat.",
    backToTop: "Kembali ke atas",

    // CV
    aboutMe: "Tentang saya",
    skillsAndTools: "Keterampilan & alat",
    educationCV: "Pendidikan & CV",
    education: "Pendidikan",
    certifications: "Sertifikasi",
    viewCv: "Lihat CV online",
    downloadCv: "Unduh PDF",
    backToPortfolio: "Kembali ke portofolio",
    viewCertificate: "Lihat sertifikat",
    issuedOn: "Diterbitkan",
    validThrough: "Berlaku hingga",
    oddSemester: "Semester Ganjil",
    evenSemester: "Semester Genap",
    profile: "Profil",
    skills: "Keterampilan",
    awardsCompetitions: "Penghargaan & kompetisi",
    experienceActivities: "Pengalaman & kegiatan",
    getInTouch: "Hubungi saya",
    gameProgrammingAudio: "Untuk pemrograman game, kolaborasi audio, dan penelitian.",
    sendEmail: "Kirim email",

    // Labels
    demo: "Demo",
    speaker: "Pembicara",
    cto: "CTO",
  }
}

export type Translations = typeof translations.en
