import { FORM_ENDPOINT, SITE } from './config';

export async function submitEnquiry(formEl, setStatus) {
  const data = Object.fromEntries(new FormData(formEl).entries());

  if (FORM_ENDPOINT) {
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data)
      });
      if (res.ok) { formEl.reset(); window.location.href = '/thank-you.html'; return; }
    } catch (e) { console.error(e); }
  }

  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (res.ok) { formEl.reset(); window.location.href = '/thank-you.html'; return; }
  } catch (e) { console.error(e); }

  // Fallback: open mail client then show thank you page
  const subject = encodeURIComponent('New enquiry from website');
  const body = encodeURIComponent(`Name: ${data.name||''}\nEmail: ${data.email||''}\nProperty: ${data.property||''}\nMessage: ${data.message||''}`);
  window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
  setTimeout(()=>{ window.location.href = '/thank-you.html'; }, 500);
}
