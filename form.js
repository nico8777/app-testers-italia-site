    document.getElementById('y').textContent = new Date().getFullYear();

    // === Formspree (endpoint tuo) ===
    const FORMSPREE_ENDPOINT = "https://formspree.io/f/xrbaaree";
    const form = document.getElementById('applyForm');
    const ok = document.getElementById('status-ok');
    const ko = document.getElementById('status-ko');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      ok.style.display = 'none'; ko.style.display = 'none';
      if (!form.reportValidity()) return;

      const data = new FormData(form);
      const focus = Array.from(form.elements.namedItem('focus').selectedOptions).map(o => o.value);
      data.set('focus', focus.join(', '));
      data.set('submitted_at', new Date().toISOString());
      data.set('referrer', location.href);
      data.set('user_agent', navigator.userAgent);

      try {
        const res = await fetch(FORMSPREE_ENDPOINT, { method:'POST', body:data, headers:{ 'Accept':'application/json' } });
        if (res.ok) {
          ok.style.display = 'block';
          form.reset();
          setTimeout(() => { window.location.href = document.documentElement.lang === 'en' ? 'thanks-en.html' : 'thanks.html'; }, 600);
        } else {
          ko.style.display = 'block';
        }
      } catch {
        ko.style.display = 'block';
      }
    });
