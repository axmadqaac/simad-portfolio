import React from 'react';

const PHONE = '+252619618662'; // replace with your number
const TEXT = encodeURIComponent('Salaam Ahmed! I saw your portfolio and would like to get in touch.');
const LINK = `https://wa.me/${PHONE.replace(/[^\d]/g, '')}?text=${TEXT}`;

export default function WhatsAppFab() {
  return (
    <div className="whatsapp-fab">
      <a href={LINK} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
