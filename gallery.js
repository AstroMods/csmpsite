/* Page behavior — shared config is loaded before this file. */
(() => {
  'use strict';
  const cfg = window.CLEARLY_CONFIG || {};
  const $ = (s, root=document) => root.querySelector(s);
  const menu = $('#menu-toggle');
  const nav = $('#site-nav');
  if (menu && nav) {
    menu.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      menu.textContent = open ? '×' : '☰';
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); menu.textContent='☰';
    }));
  }

  const toast = $('#toast');
  let toastTimer;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message; toast.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }
  function addressFor(kind) {
    const server = cfg.servers && cfg.servers[kind];
    if (!server) return '';
    return kind === 'bedrock' ? `${server.address}:${server.port}` : server.address;
  }
  document.querySelectorAll('[data-copy]').forEach(button => {
    button.addEventListener('click', async () => {
      const kind = button.getAttribute('data-copy');
      const text = addressFor(kind);
      if (!text) return showToast('Server address is not configured.');
      try {
        await navigator.clipboard.writeText(text);
        showToast(`${kind === 'bedrock' ? 'Bedrock' : 'Java'} address copied!`);
      } catch {
        const field = document.createElement('textarea');
        field.value = text; field.style.position = 'fixed'; field.style.opacity = '0';
        document.body.appendChild(field); field.select();
        const copied = document.execCommand('copy'); field.remove();
        showToast(copied ? 'Server address copied!' : `Address: ${text}`);
      }
    });
  });

  document.querySelectorAll('[data-address="java"]').forEach(el => el.textContent = cfg.servers?.java?.address || 'play.clearlysmp.fun');
  document.querySelectorAll('[data-address="bedrock"]').forEach(el => el.textContent = cfg.servers?.bedrock?.address || 'play.clearlysmp.fun');
  document.querySelectorAll('[data-bedrock-port]').forEach(el => el.textContent = cfg.servers?.bedrock?.port ?? 3419);
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
  document.querySelectorAll('[data-discord]').forEach(el => {
    const url = cfg.links?.discord || '';
    if (url && !url.includes('REPLACE-ME')) { el.href = url; el.target = '_blank'; el.rel = 'noopener'; }
    else { el.href = 'join.html'; el.addEventListener('click', e => { e.preventDefault(); showToast('Add your Discord invite in config.js'); }); }
  });

  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    revealEls.forEach(el => observer.observe(el));
  } else revealEls.forEach(el => el.classList.add('visible'));

  async function refreshStatus() {
    const statusText = $('#server-status');
    const dot = $('#status-dot');
    const count = $('#player-count');
    const capacity = $('#player-capacity');
    if (!statusText || !cfg.status) return;
    try {
      const url = cfg.status.javaApi;
      const response = await fetch(url, { cache: 'no-store' });
      if (!response.ok) throw new Error('Status request failed');
      const data = await response.json();
      if (data.online) {
        statusText.textContent = 'Java server online';
        if (dot) dot.className = 'dot online';
        if (count) count.textContent = data.players ? `${data.players.online} online` : 'Online';
        if (capacity) capacity.textContent = data.players ? `${data.players.max} player slots` : 'Players online';
      } else {
        statusText.textContent = 'Server currently offline';
        if (dot) dot.className = 'dot offline';
        if (count) count.textContent = 'Offline';
        if (capacity) capacity.textContent = 'Check back soon';
      }
    } catch {
      statusText.textContent = 'Status temporarily unavailable';
      if (dot) dot.className = 'dot';
      if (count) count.textContent = 'Unavailable';
      if (capacity) capacity.textContent = 'Live status could not be loaded';
    }
  }
  refreshStatus();
  if (cfg.status?.refreshMs) window.setInterval(refreshStatus, cfg.status.refreshMs);
})();
