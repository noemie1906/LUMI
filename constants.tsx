import React from 'react';

export const COLORS = {
  primary: '#55B0A5',
  logo: '#45857E', 
  dark: '#3A7F78',
  success: '#7ED957',
  emotions: {
    calme: '#7ED957',
    concentration: '#55A0D9',
    stress: '#F39C12',
    surcharge: '#E74C3C'
  },
  bg: '#F8FAFA'
};

/**
 * Composant Logo restauré en version SVG.
 * Fidèle à l'image fournie : typographie "block" massive et le 'U' stylisé en bracelet intelligent.
 * Avantage : affichage instantané sans dépendance à un fichier local.
 */
export const Logo = ({ className = "h-8" }: { className?: string }) => (
  <svg 
    className={className} 
    viewBox="0 0 320 100" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg" 
    role="img" 
    aria-label="Logo LUMI"
  >
    {/* L - Bloc massif */}
    <path d="M10 10H38V72H68V90H10V10Z" fill={COLORS.logo} />
    
    {/* U - Bracelet intelligent stylisé */}
    <g transform="translate(82, 10)">
      {/* Forme principale du bracelet (U) */}
      <path 
        fillRule="evenodd" 
        clipRule="evenodd" 
        d="M32 0C14.3269 0 0 14.3269 0 32V58C0 75.6731 14.3269 90 32 90C49.6731 90 64 75.6731 64 58V32C64 14.3269 49.6731 0 32 0ZM32 20C25.3726 20 20 25.3726 20 32V58C20 64.6274 25.3726 70 32 70C38.6274 70 44 64.6274 44 58V32C44 25.3726 38.6274 20 32 20Z" 
        fill={COLORS.logo} 
      />
      {/* Perforations du bracelet sur le côté gauche */}
      <circle cx="10" cy="35" r="3" fill="white" />
      <circle cx="10" cy="46" r="3" fill="white" />
      <circle cx="10" cy="57" r="3" fill="white" />
      {/* Écran du bracelet sur le côté droit */}
      <rect x="53" y="24" width="14" height="42" rx="5" fill="white" />
      <rect x="55" y="26" width="10" height="38" rx="3" fill={COLORS.logo} fillOpacity="0.05" />
    </g>
    
    {/* M - Double pic massif */}
    <path d="M165 10H192L208 45L224 10H251V90H228V35L212 70H204L188 35V90H165V10Z" fill={COLORS.logo} />
    
    {/* I - Barre verticale massive */}
    <path d="M268 10H296V90H268V10Z" fill={COLORS.logo} />
  </svg>
);

export const ICONS = {
  Home: (props: any) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  History: (props: any) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  Brain: (props: any) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-2.54Z"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-2.54Z"/></svg>,
  Wind: (props: any) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4a2 2 0 1 0-1.4-3.4H2"/></svg>,
  Settings: (props: any) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.72V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.17a2 2 0 0 1 1-1.74l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>,
  Alert: (props: any) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
};