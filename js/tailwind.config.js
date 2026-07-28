// Konfigurasi Tema Tailwind CSS - Twoseasons Apparel Bandung
tailwind.config = {
    darkMode: 'class',
    theme: {
        extend: {
            fontFamily: {
                sans: ['Plus Jakarta Sans', 'sans-serif']
            },
            colors: {
                brand: {
                    DEFAULT: '#047857', // Emerald Green 700 - Tinggi kontras pada Light Mode
                    hover: '#065f46',
                    accent: '#a3ff12'  // Lime Accent
                }
            }
        }
    }
}
