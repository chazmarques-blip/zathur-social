import localFont from 'next/font/local';

// Host Grotesk — fonte oficial da identidade Zathur (mesma do site zathur.com).
// Fonte variável (pesos 300–700), licenciada sob SIL OFL 1.1 (ver OFL.txt).
export const hostGrotesk = localFont({
  src: [
    { path: './HostGrotesk.ttf', weight: '300 700', style: 'normal' },
    { path: './HostGrotesk-Italic.ttf', weight: '300 700', style: 'italic' },
  ],
});
