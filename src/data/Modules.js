export const menuItems = [
  { id: 'home', label: '00. HOME' },
  { id: 'about', label: '01. ABOUT' },
  { id: 'projects', label: '02. PROJECTS' },
  { id: 'blogs', label: '03. BLOGS' },
  { id: 'contact', label: '04. CONTACT' },
];

export const moduleData = {
  home: {
    command: 'system.status',
    title: '/ HOME_STATION',
    type: 'card',
    content: 'Sistem aktif. Pilih menu navigasi di atas atau tekan tombol angka [0-4] / Panah Keyboard untuk berpindah modul.'
  },
  about: {
    command: 'cat /sys/about.txt',
    title: '/ SYSTEM_PROFILE',
    type: 'card',
    content: 'Eksperimen elektronik, embedded systems, dan pemrosesan sinyal digital. Dibuat hanya untuk tempat menyimpan dokumentasi proyek teknis dan hal-hal kasual tanpa formalitas.'
  },
  projects: {
    command: 'ls -la /var/projects/',
    title: '/ RECENT_PROJECTS',
    type: 'window',
    windowTitle: 'projects_manager.exe',
    items: [
      { name: 'RC ROBOT CAR', tech: 'ESP32, C++, FreeRTOS', highlight: 'turquoise' },
      { name: 'KRITA SHORTCUT PAD', tech: 'Embedded C, Custom PCB', highlight: 'pink' }
    ]
  },
  blogs: {
    command: 'cat /var/log/notes.md',
    title: '/ CASUAL_DUMPS',
    type: 'window',
    content: 'Belum ada tulisan panjang. Kebanyakan hanya coretan catatan teknis singkat dan eksperimen kustomisasi sistem.'
  },
  contact: {
    command: 'ping -c 4 contact.node',
    title: '/ CONNECT',
    type: 'card',
    details: [
      { label: 'GITHUB', val: '@andintronics', color: 'text-turquoise' },
      { label: 'STATUS', val: 'ONLINE & OPEN FOR DISCUSSIONS', color: 'text-pink font-bold' }
    ]
  }
};