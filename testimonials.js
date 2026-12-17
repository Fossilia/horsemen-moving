// ============================================================
// TESTIMONIALS
// To add a testimonial, copy one block below (from { to },)
// and paste it at the end of the list. Remove a block to remove it.
// ============================================================
const TESTIMONIALS = [
  {
    text: [
      "From our home on the other side of the country, we were faced with a complex, multi-city move starting in Windsor. Thankfully the team at Horsemen made it easy. They prepared a comprehensive, detailed estimate. They showed up promptly to load with care and consideration for multiple stops along the way. They worked with us on some challenging unloading requirements, and delivered treasured family items with great care, on time.",
      "All the while the team was a pleasure to work with. Courteous, cheerful, and very hard-working.",
      "We highly HIGHLY recommend Horsemen for your next move!"
    ],
    author: "K&G, in Western Canada"
  },
];

(function () {
  var list = document.getElementById('testimonials-list');
  if (!list) return;
  var avatarSvg = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="8" r="4.5"/><path d="M3.5 21c0-4.700 3.800-7.500 8.500-7.500s8.500 2.800 8.500 7.500z"/></svg>';
  TESTIMONIALS.forEach(function (t) {
    var card = document.createElement('blockquote');
    card.className = 'testimonial';

    var avatar = document.createElement('div');
    avatar.className = 'testimonial__avatar';
    avatar.innerHTML = avatarSvg;
    card.appendChild(avatar);

    var body = document.createElement('div');
    body.className = 'testimonial__body';
    (Array.isArray(t.text) ? t.text : [t.text]).forEach(function (para) {
      var p = document.createElement('p');
      p.textContent = para;
      body.appendChild(p);
    });
    var cite = document.createElement('cite');
    cite.textContent = t.author;
    body.appendChild(cite);
    card.appendChild(body);

    list.appendChild(card);
  });
})();