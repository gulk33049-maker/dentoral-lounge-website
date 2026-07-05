/* ==========================================================================
   Dent'oral Lounge — Content Data
   Populates services, gallery, testimonials & FAQ sections dynamically.
   ========================================================================== */

const SERVICES = [
  { icon:'fa-tooth', img:'0FA3B1/FFFFFF?text=General+Dentistry', title:'General Dentistry', desc:'Comprehensive checkups and preventive care for lifelong oral health.' },
  { icon:'fa-tooth', img:'0D2B45/F5C16C?text=Teeth+Cleaning', title:'Teeth Cleaning', desc:'Professional cleaning to remove plaque and keep your smile fresh.' },
  { icon:'fa-tooth', img:'F5C16C/0D2B45?text=Dental+Fillings', title:'Dental Fillings', desc:'Tooth-colored fillings that restore strength and natural appearance.' },
  { icon:'fa-syringe', img:'0FA3B1/FFFFFF?text=Root+Canal', title:'Root Canal Treatment', desc:'Pain-free root canal therapy to save and restore damaged teeth.' },
  { icon:'fa-tooth', img:'0D2B45/F5C16C?text=Tooth+Extraction', title:'Tooth Extraction', desc:'Safe, gentle extractions performed with utmost patient comfort.' },
  { icon:'fa-screwdriver-wrench', img:'F5C16C/0D2B45?text=Dental+Implants', title:'Dental Implants', desc:'Permanent, natural-looking replacements for missing teeth.' },
  { icon:'fa-tooth', img:'0FA3B1/FFFFFF?text=Crowns+%26+Bridges', title:'Crowns & Bridges', desc:'Durable restorations that renew function and appearance.' },
  { icon:'fa-sparkles', img:'0D2B45/F5C16C?text=Teeth+Whitening', title:'Teeth Whitening', desc:'Brighten your smile several shades in a single visit.' },
  { icon:'fa-grip-lines', img:'F5C16C/0D2B45?text=Braces', title:'Braces', desc:'Traditional braces for precise, lasting teeth alignment.' },
  { icon:'fa-circle-half-stroke', img:'0FA3B1/FFFFFF?text=Invisible+Aligners', title:'Invisible Aligners', desc:'Clear, comfortable aligners that straighten discreetly.' },
  { icon:'fa-face-smile', img:'0D2B45/F5C16C?text=Smile+Makeover', title:'Smile Makeover', desc:'A complete, custom transformation for your dream smile.' },
  { icon:'fa-wand-magic-sparkles', img:'F5C16C/0D2B45?text=Cosmetic+Dentistry', title:'Cosmetic Dentistry', desc:'Veneers, bonding and contouring for a flawless finish.' },
  { icon:'fa-child', img:'0FA3B1/FFFFFF?text=Children+Dentistry', title:'Children Dentistry', desc:'Gentle, friendly dental care designed especially for kids.' },
  { icon:'fa-kit-medical', img:'0D2B45/F5C16C?text=Emergency+Care', title:'Emergency Dental Care', desc:'Prompt, compassionate care when you need it most.' },
];

const GALLERY = [
  { cat:'makeover', label:'Smile Makeover', img:'0FA3B1/FFFFFF?text=Smile+Makeover+1' },
  { cat:'whitening', label:'Whitening', img:'0D2B45/F5C16C?text=Whitening+1' },
  { cat:'braces', label:'Braces', img:'F5C16C/0D2B45?text=Braces+1' },
  { cat:'implants', label:'Implants', img:'0FA3B1/FFFFFF?text=Implants+1' },
  { cat:'crowns', label:'Crowns', img:'0D2B45/F5C16C?text=Crowns+1' },
  { cat:'makeover', label:'Smile Makeover', img:'F5C16C/0D2B45?text=Smile+Makeover+2' },
  { cat:'whitening', label:'Whitening', img:'0FA3B1/FFFFFF?text=Whitening+2' },
  { cat:'braces', label:'Braces', img:'0D2B45/F5C16C?text=Braces+2' },
  { cat:'implants', label:'Implants', img:'F5C16C/0D2B45?text=Implants+2' },
];

const TESTIMONIALS = [
  { name:'Ayesha Khan', treatment:'Smile Makeover', review:'Dr. Sara transformed my smile completely. The clinic feels more like a spa than a dental office!' },
  { name:'Bilal Ahmed', treatment:'Dental Implants', review:'Painless implant procedure and incredible results. Highly recommend Dent\'oral Lounge to everyone.' },
  { name:'Fatima Raza', treatment:'Teeth Whitening', review:'My teeth are so much brighter after just one session. The staff made me feel so comfortable.' },
  { name:'Usman Tariq', treatment:'Invisible Aligners', review:'Straightened my teeth without anyone noticing I was wearing aligners. Fantastic experience overall.' },
  { name:'Hina Malik', treatment:'Root Canal', review:'I was terrified of root canals, but Dr. Sara made it completely painless. Truly grateful.' },
  { name:'Ahmed Raza', treatment:'Children Dentistry', review:'My son actually enjoys visiting the dentist now. The team is wonderful with kids.' },
  { name:'Sana Iqbal', treatment:'Crowns & Bridges', review:'Excellent craftsmanship on my crown — it looks and feels completely natural.' },
  { name:'Zainab Yousaf', treatment:'Braces', review:'Two years of braces and the results are stunning. Worth every visit to this amazing clinic.' },
];

const FAQS = [
  { q:'Do you accept walk-ins?', a:'Yes, we welcome walk-in patients, though booking an appointment in advance helps us minimize your wait time.' },
  { q:'How much is teeth whitening?', a:'Pricing varies by treatment plan. Contact us via phone or WhatsApp for a personalized quote after a quick consultation.' },
  { q:'Are implants painful?', a:'Implants are placed under local anesthesia, so the procedure itself is virtually painless. Mild discomfort afterward is managed with medication.' },
  { q:'How long does a root canal take?', a:'Most root canal treatments are completed in one to two visits, each lasting roughly 45–60 minutes.' },
  { q:'Do you treat children?', a:'Yes, we offer gentle, child-friendly dentistry designed to make young patients feel safe and comfortable.' },
  { q:'What payment methods do you accept?', a:'We accept cash, major debit/credit cards, and offer flexible installment plans for larger treatments.' },
  { q:'How often should I visit the dentist?', a:'We recommend a checkup and cleaning every six months to maintain optimal oral health.' },
  { q:'Do you offer emergency appointments?', a:'Yes, we prioritize dental emergencies and do our best to see urgent cases the same day.' },
  { q:'How long do invisible aligners take to work?', a:'Treatment duration varies, but most patients see full results within 6–18 months depending on case complexity.' },
  { q:'Is teeth whitening safe?', a:'Yes, professional whitening performed under our supervision is safe and far more effective than over-the-counter kits.' },
  { q:'What is a smile makeover?', a:'A smile makeover combines multiple cosmetic treatments — like veneers, whitening, and contouring — into one custom plan.' },
  { q:'Do dental implants require surgery?', a:'Yes, implant placement is a minor surgical procedure performed under local anesthesia in-clinic.' },
  { q:'How do I book an appointment?', a:'You can book directly through our online form, call us, or message us on WhatsApp for instant confirmation.' },
  { q:'Do you provide sedation for anxious patients?', a:'We offer comfort options for anxious patients — speak with our team to find the right approach for you.' },
  { q:'What should I bring to my first visit?', a:'Please bring any previous dental records or X-rays, along with a valid ID for registration.' },
];

document.addEventListener('DOMContentLoaded', () => {
  /* Services */
  const servicesGrid = document.getElementById('servicesGrid');
  servicesGrid.innerHTML = SERVICES.map((s, i) => `
    <div class="service-card card-surface overflow-hidden group" data-aos="fade-up" data-aos-delay="${(i % 3) * 100}">
      <div class="overflow-hidden">
        <img src="https://placehold.co/500x320/${s.img}" alt="${s.title}" class="w-full h-40 object-cover" loading="lazy">
      </div>
      <div class="p-6">
        <div class="service-icon w-11 h-11 rounded-full bg-teal/10 text-teal flex items-center justify-center mb-3">
          <i class="fa-solid ${s.icon}"></i>
        </div>
        <h3 class="font-semibold mb-2">${s.title}</h3>
        <p class="text-navy/60 text-sm mb-4">${s.desc}</p>
        <a href="#booking" class="text-teal text-sm font-semibold">Learn More →</a>
      </div>
    </div>
  `).join('');

  /* Gallery */
  const galleryGrid = document.getElementById('galleryGrid');
  galleryGrid.innerHTML = GALLERY.map((g, i) => `
    <div class="gallery-item card-surface" data-category="${g.cat}" data-aos="fade-up" data-aos-delay="${(i % 3) * 100}">
      <img src="https://placehold.co/500x400/${g.img}" alt="${g.label} result" class="w-full h-56 object-cover" loading="lazy">
      <div class="gallery-overlay">
        <p class="text-white font-semibold text-sm">${g.label}</p>
      </div>
    </div>
  `).join('');

  /* Testimonials */
  const wrapper = document.getElementById('testimonialWrapper');
  wrapper.innerHTML = TESTIMONIALS.map(t => `
    <div class="swiper-slide h-auto">
      <div class="card-surface p-7 h-full flex flex-col">
        <div class="text-gold mb-3">★★★★★</div>
        <p class="text-navy/70 text-sm mb-6 flex-1">"${t.review}"</p>
        <div class="flex items-center gap-3">
          <img src="https://placehold.co/80x80/0D2B45/F5C16C?text=${encodeURIComponent(t.name.charAt(0))}" alt="${t.name}" class="w-11 h-11 rounded-full object-cover">
          <div>
            <p class="font-semibold text-sm">${t.name}</p>
            <p class="text-navy/50 text-xs">${t.treatment}</p>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  /* FAQ */
  const faqList = document.getElementById('faqList');
  faqList.innerHTML = FAQS.map((f, i) => `
    <div class="faq-item card-surface overflow-hidden" data-aos="fade-up" data-aos-delay="${(i % 5) * 60}">
      <button class="faq-question w-full flex items-center justify-between gap-4 p-5 text-left">
        <span class="font-medium text-sm sm:text-base">${f.q}</span>
        <span class="faq-icon w-8 h-8 rounded-full bg-teal/10 text-teal flex items-center justify-center shrink-0"><i class="fa-solid fa-plus"></i></span>
      </button>
      <div class="faq-answer px-5">
        <p class="text-navy/60 text-sm pb-5">${f.a}</p>
      </div>
    </div>
  `).join('');

  /* Re-run AOS after dynamic content injection & re-init once elements exist */
  if (window.AOS) AOS.refreshHard();
});
