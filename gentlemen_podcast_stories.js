/**
 * Respawn Radio · To Stories Studio (1080x1920 Podcast Story Clips)
 * Apple Podcasts + Anchor RSS Live Feed -> 15s / Next-15 Moment Picker -> MP4 Export
 */
(() => {
  'use strict';

  const STORY_W = 1080;
  const STORY_H = 1920;
  const APPLE_SHOW_ID = '1851436522';
  const ANCHOR_RSS_URL = 'https://anchor.fm/s/ffc0bf0c/podcast/rss';
  const SPOTIFY_SHOW_URL = 'https://open.spotify.com/show/4HeBHtKdjlWtfh7a76U110?si=d74e0d2abed9450b';
  const APPLE_SHOW_URL = 'https://podcasts.apple.com/de/podcast/respawn-radio/id1851436522';
  const CLOUD_CFG_URL = 'https://doppelxp-stream-default-rtdb.europe-west1.firebasedatabase.app/dxp_shared/podcast_stories_v1.json';
  const DEFAULT_WORKER_URL = 'https://respawn-podcast-proxy.d0ppelxp.workers.dev';
  const STORAGE_KEY = 'dxp_podcast_to_stories_v1';

  const WORKER_SNIPPET = `const ALLOWED_HOSTS = new Set([
  'anchor.fm',
  'd3ctxlq1ktw2nl.cloudfront.net',
  'd3t3ozftmdmh3i.cloudfront.net',
  'itunes.apple.com',
  'is1-ssl.mzstatic.com',
]);

function corsHeaders() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
    'Access-Control-Allow-Headers': 'Range, If-Range, Content-Type',
    'Access-Control-Expose-Headers': 'Content-Length, Content-Range, Accept-Ranges, Content-Type',
    'Access-Control-Max-Age': '86400',
  };
}

export default {
  async fetch(request) {
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: corsHeaders() });
    const reqUrl = new URL(request.url);
    if (reqUrl.pathname === '/health') return new Response('{"ok":true}', { headers: { 'Content-Type': 'application/json', ...corsHeaders() } });
    const target = reqUrl.searchParams.get('url');
    if (!target) return new Response('Missing url', { status: 400, headers: corsHeaders() });
    const u = new URL(target);
    const h = u.hostname.toLowerCase();
    if (!ALLOWED_HOSTS.has(h) && !h.endsWith('.cloudfront.net') && !h.endsWith('.mzstatic.com') && !h.endsWith('.spotifycdn.com')) {
      return new Response('Forbidden host', { status: 403, headers: corsHeaders() });
    }
    const hdr = new Headers();
    const range = request.headers.get('Range');
    if (range) hdr.set('Range', range);
    const up = await fetch(u.toString(), { method: request.method, headers: hdr, redirect: 'follow' });
    const out = new Headers(up.headers);
    Object.entries(corsHeaders()).forEach(([k, v]) => out.set(k, v));
    return new Response(up.body, { status: up.status, statusText: up.statusText, headers: out });
  },
};`;

  const FALLBACK_EPISODES = [
    {
      title: '049 - Fifty Shades of Twilight',
      pubDateRaw: '2026-10-13',
      pubDateLabel: '13. Okt. 2026',
      durationSec: 4080,
      audioUrl: 'https://anchor.fm/s/ffc0bf0c/podcast/play/129366250/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2026-10-13%2F436633652-44100-2-0ab4137fc0ee1.m4a',
      artUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/96/15/01/9615018c-8f04-3238-84fa-414e23d32f3e/mza_11686605251946505002.jpg/600x600bb.jpg',
      linkUrl: APPLE_SHOW_URL,
    },
    {
      title: '048 - Zwei Klempner und Ich!',
      pubDateRaw: '2026-10-07',
      pubDateLabel: '07. Okt. 2026',
      durationSec: 4020,
      audioUrl: 'https://anchor.fm/s/ffc0bf0c/podcast/play/129019574/https%3A%2F%2Fd3ctxlq1ktw2nl.cloudfront.net%2Fstaging%2F2026-10-7%2F436179636-44100-2-283d0791744d7.m4a',
      artUrl: 'https://is1-ssl.mzstatic.com/image/thumb/Podcasts211/v4/96/15/01/9615018c-8f04-3238-84fa-414e23d32f3e/mza_11686605251946505002.jpg/600x600bb.jpg',
      linkUrl: APPLE_SHOW_URL,
    },
  ];

  const state = {
    episodes: [...FALLBACK_EPISODES],
    selectedIdx: 0,
    showArtUrl: FALLBACK_EPISODES[0].artUrl,
    clipStart: 0,
    clipDur: 15,
    partNumber: 1,
    playRelSec: 0,
    isPlaying: false,
    isRecording: false,
    cancelRecordingRequested: false,
    layout: 'classic', // classic | glass | compact | paper
    showPartBadge: false,
    showLinkHint: true,
    quoteText: '',
    cardOffsetY: 0,
    bgZoom: 100,
    bgDim: 58,
    bgBlur: 22,
    bgOffX: 0,
    bgOffY: 0,
    workerUrl: DEFAULT_WORKER_URL,
    localAudioUrl: '',
    localAudioName: '',
    audioCorsReady: false,
    lastExportBlob: null,
    lastExportName: '',
  };

  const canvas = document.getElementById('storyCanvas');
  const ctx = canvas.getContext('2d');
  const elAudioPrev = document.getElementById('podAudioPreview');
  const elAudioCors = document.getElementById('podAudioCors');

  let coverImgObj = null;
  let customBgImg = null;
  let audioCtx = null;
  let mediaSourceNode = null;
  let analyserNode = null;
  let destStreamNode = null;
  let monitorGainNode = null;
  const freqData = new Uint8Array(128);
  const barLevels = new Float32Array(42);
  const timelineSeedHeights = Array.from({ length: 140 }, (_, i) =>
    0.22 + 0.58 * Math.abs(Math.sin(i * 0.37) * Math.cos(i * 0.13) + Math.sin(i * 0.79) * 0.35)
  );

  let lastFrameMs = performance.now();
  let isDraggingBg = false;
  let bgDragStart = { x: 0, y: 0, ox: 0, oy: 0 };

  function el(id) {
    return document.getElementById(id);
  }

  function triggerHaptic(ms = 8) {
    try {
      if (navigator.vibrate) navigator.vibrate(ms);
    } catch (e) {}
  }

  function syncHigModalOpenState() {
    const anyOpen = Boolean(document.querySelector('.modal-backdrop.open'));
    document.body.classList.toggle('hig-modal-open', anyOpen);
  }

  function syncPodSegThumb() {
    const nav = el('mobileTabs');
    const thumb = el('podSegThumb');
    if (!nav || !thumb) return;
    const active = nav.querySelector('button.active');
    if (!active) return;
    const nRect = nav.getBoundingClientRect();
    const bRect = active.getBoundingClientRect();
    if (bRect.width <= 0) return;
    thumb.style.width = `${bRect.width}px`;
    thumb.style.transform = `translateX(${bRect.left - nRect.left}px)`;
  }

  function showToast(msg) {
    const t = el('toastMsg');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => t.classList.remove('show'), 3100);
  }

  function fmtSec(totalSec) {
    const s = Math.max(0, Math.floor(Number(totalSec) || 0));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const rem = s % 60;
    if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
    return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  }

  function parseRssDuration(raw) {
    if (!raw) return 0;
    const s = String(raw).trim();
    if (/^\d+$/.test(s)) return parseInt(s, 10);
    const parts = s.split(':').map(n => parseInt(n, 10));
    if (parts.some(n => !Number.isFinite(n))) return 0;
    if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
    if (parts.length === 2) return parts[0] * 60 + parts[1];
    return 0;
  }

  function currentEp() {
    return state.episodes[state.selectedIdx] || state.episodes[0] || FALLBACK_EPISODES[0];
  }

  function cleanWorkerBase(raw) {
    return String(raw || '').trim().replace(/\/+$/, '');
  }

  function buildProxiedUrl(rawUrl) {
    const base = cleanWorkerBase(state.workerUrl);
    if (!base || !rawUrl) return rawUrl;
    return `${base}/?url=${encodeURIComponent(rawUrl)}`;
  }

  function activeAudioElement() {
    return state.audioCorsReady ? elAudioCors : elAudioPrev;
  }

  // --- PERSISTENCE & CLOUD WORKER SYNC ---
  function saveLocalConfig() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        workerUrl: state.workerUrl,
        layout: state.layout,
        clipDur: state.clipDur,
        showPartBadge: state.showPartBadge,
        showLinkHint: state.showLinkHint,
        quoteText: state.quoteText,
        bgBlur: state.bgBlur,
        bgDim: state.bgDim,
      }));
    } catch (_) {}
  }

  function loadLocalConfig() {
    try {
      const qs = new URLSearchParams(window.location.search);
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        if (p && typeof p === 'object') {
          if (typeof p.workerUrl === 'string' && cleanWorkerBase(p.workerUrl)) state.workerUrl = cleanWorkerBase(p.workerUrl);
          if (['classic', 'glass', 'compact', 'paper'].includes(p.layout)) state.layout = p.layout;
          if ([15, 30, 45, 60].includes(Number(p.clipDur))) state.clipDur = Number(p.clipDur);
          if (typeof p.showPartBadge === 'boolean') state.showPartBadge = p.showPartBadge;
          if (typeof p.showLinkHint === 'boolean') state.showLinkHint = p.showLinkHint;
          if (typeof p.quoteText === 'string') state.quoteText = p.quoteText;
          if (Number.isFinite(Number(p.bgBlur))) state.bgBlur = Number(p.bgBlur);
          if (Number.isFinite(Number(p.bgDim))) state.bgDim = Number(p.bgDim);
        }
      }
      if (qs.get('proxy')) state.workerUrl = cleanWorkerBase(qs.get('proxy'));
    } catch (_) {}
  }

  async function pullCloudWorkerUrl() {
    try {
      const resp = await fetch(CLOUD_CFG_URL, { cache: 'no-store' });
      if (!resp.ok) return;
      const d = await resp.json();
      if (d && d.workerUrl && !state.workerUrl) {
        state.workerUrl = cleanWorkerBase(d.workerUrl);
        if (el('inpWorkerUrl')) el('inpWorkerUrl').value = state.workerUrl;
        if (el('lblCloudSyncState')) el('lblCloudSyncState').textContent = 'Synced';
        saveLocalConfig();
        bindAudioForCurrentEpisode();
      } else if (d && d.workerUrl && el('lblCloudSyncState')) {
        el('lblCloudSyncState').textContent = 'Synced';
      }
    } catch (_) {}
  }

  async function pushCloudWorkerUrl() {
    try {
      if (el('lblCloudSyncState')) el('lblCloudSyncState').textContent = 'Speichere…';
      const resp = await fetch(CLOUD_CFG_URL, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ workerUrl: cleanWorkerBase(state.workerUrl), updatedAt: new Date().toISOString() }),
      });
      if (!resp.ok) throw new Error('HTTP ' + resp.status);
      if (el('lblCloudSyncState')) el('lblCloudSyncState').textContent = 'Cloud OK';
      showToast('Worker-URL gespeichert & zwischen PC & Handy synchronisiert.');
    } catch (err) {
      if (el('lblCloudSyncState')) el('lblCloudSyncState').textContent = 'Lokal';
      showToast('Lokal gespeichert (Cloud-Sync fehlgeschlagen).');
    }
  }

  // --- WEBAUDIO GRAPH ---
  function ensureAudioContext() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AC();
      analyserNode = audioCtx.createAnalyser();
      analyserNode.fftSize = 256;
      analyserNode.smoothingTimeConstant = 0.72;
      destStreamNode = audioCtx.createMediaStreamDestination();
      monitorGainNode = audioCtx.createGain();
      monitorGainNode.gain.value = 1;

      mediaSourceNode = audioCtx.createMediaElementSource(elAudioCors);
      mediaSourceNode.connect(analyserNode);
      analyserNode.connect(destStreamNode);
      analyserNode.connect(monitorGainNode);
      monitorGainNode.connect(audioCtx.destination);
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
  }

  function pauseBothAudio() {
    try { elAudioPrev.pause(); } catch (_) {}
    try { elAudioCors.pause(); } catch (_) {}
    state.isPlaying = false;
    updatePlayButtonUi();
  }

  function updateAudioStatusUi(mode, detailText = '') {
    const pill = el('btnAudioStatus');
    const lbl = el('audioCorsLabel');
    if (!pill || !lbl) return;
    if (mode === 'cors_ok') {
      pill.className = 'status-badge ready';
      lbl.textContent = state.localAudioUrl ? 'Datei bereit' : 'Audio bereit';
    } else if (mode === 'testing') {
      pill.className = 'status-badge warn';
      lbl.textContent = 'Verbinde…';
    } else {
      pill.className = 'status-badge warn';
      lbl.textContent = detailText || 'Vorschau-Ton';
    }
  }

  function bindAudioForCurrentEpisode() {
    pauseBothAudio();
    const ep = currentEp();
    state.clipStart = 0;
    state.playRelSec = 0;
    state.partNumber = 1;

    if (state.localAudioUrl) {
      state.audioCorsReady = true;
      elAudioCors.src = state.localAudioUrl;
      elAudioCors.load();
      updateAudioStatusUi('cors_ok');
      syncTimeUi();
      return;
    }

    const wBase = cleanWorkerBase(state.workerUrl);
    if (wBase && ep.audioUrl) {
      state.audioCorsReady = true;
      elAudioCors.src = buildProxiedUrl(ep.audioUrl);
      elAudioCors.load();
      updateAudioStatusUi('testing');
    } else if (ep.audioUrl) {
      state.audioCorsReady = false;
      elAudioPrev.src = ep.audioUrl;
      elAudioPrev.load();
      updateAudioStatusUi('preview');
    }
    syncTimeUi();
  }

  // --- LIVE APPLE + ANCHOR RSS LOADER ---
  async function loadEpisodesFeed() {
    if (el('topFeedStatus')) el('topFeedStatus').textContent = 'Lade Apple Podcasts & Anchor RSS…';

    let appleEpisodes = [];
    let appleShowArt = FALLBACK_EPISODES[0].artUrl;

    const [rssRes, appleRes] = await Promise.allSettled([
      fetch(ANCHOR_RSS_URL, { cache: 'no-store' }),
      fetch(`https://itunes.apple.com/lookup?id=${APPLE_SHOW_ID}&country=DE&media=podcast&entity=podcastEpisode&limit=70`, { cache: 'no-store' }),
    ]);

    if (appleRes.status === 'fulfilled' && appleRes.value.ok) {
      try {
        const aj = await appleRes.value.json();
        const rows = aj.results || [];
        if (rows[0]?.artworkUrl600) appleShowArt = rows[0].artworkUrl600;
        appleEpisodes = rows.slice(1);
      } catch (_) {}
    }
    state.showArtUrl = appleShowArt;

    const appleByTitle = new Map();
    appleEpisodes.forEach(a => {
      const k = String(a.trackName || '').trim().toLowerCase();
      if (k) appleByTitle.set(k, a);
    });

    const merged = [];
    if (rssRes.status === 'fulfilled' && rssRes.value.ok) {
      try {
        const xml = await rssRes.value.text();
        const doc = new DOMParser().parseFromString(xml, 'text/xml');
        const items = Array.from(doc.querySelectorAll('channel > item'));
        items.forEach(item => {
          const title = item.querySelector('title')?.textContent?.trim() || 'Ohne Titel';
          const encUrl = item.querySelector('enclosure')?.getAttribute('url') || '';
          const rawDate = item.querySelector('pubDate')?.textContent?.trim() || '';
          const durNode = item.getElementsByTagName('itunes:duration')[0];
          const durSec = parseRssDuration(durNode ? durNode.textContent : '') || 3600;
          const appleMatch = appleByTitle.get(title.toLowerCase());

          let dateLabel = '';
          if (rawDate) {
            const d = new Date(rawDate);
            if (!isNaN(d.getTime())) {
              dateLabel = d.toLocaleDateString('de-DE', { day: '2-digit', month: 'short', year: 'numeric' });
            }
          }

          merged.push({
            title,
            pubDateRaw: rawDate,
            pubDateLabel: dateLabel || 'Respawn Radio',
            durationSec: appleMatch?.trackTimeMillis ? Math.round(appleMatch.trackTimeMillis / 1000) : durSec,
            audioUrl: encUrl || appleMatch?.episodeUrl || '',
            artUrl: appleMatch?.artworkUrl600 || appleShowArt,
            linkUrl: appleMatch?.trackViewUrl || APPLE_SHOW_URL,
          });
        });
      } catch (_) {}
    }

    if (merged.length === 0 && appleEpisodes.length > 0) {
      appleEpisodes.forEach(ep => {
        const d = ep.releaseDate ? new Date(ep.releaseDate) : null;
        merged.push({
          title: ep.trackName || 'Respawn Radio',
          pubDateRaw: ep.releaseDate || '',
          pubDateLabel: d && !isNaN(d.getTime()) ? d.toLocaleDateString('de-DE', { day: '2-digit', month: 'short', year: 'numeric' }) : 'Respawn Radio',
          durationSec: ep.trackTimeMillis ? Math.round(ep.trackTimeMillis / 1000) : 3600,
          audioUrl: ep.episodeUrl || ep.previewUrl || '',
          artUrl: ep.artworkUrl600 || appleShowArt,
          linkUrl: ep.trackViewUrl || APPLE_SHOW_URL,
        });
      });
    }

    if (merged.length > 0) {
      state.episodes = merged;
      state.selectedIdx = 0;
      if (el('topFeedStatus')) {
        el('topFeedStatus').textContent = `${merged.length} Episoden live geladen`;
      }
    } else if (el('topFeedStatus')) {
      el('topFeedStatus').textContent = 'Offline-Snapshot aktiv (RSS nicht erreichbar)';
    }

    populateEpisodeSelect();
    applySelectedEpisode();
  }

  function populateEpisodeSelect() {
    const sel = el('selEpisode');
    if (!sel) return;
    sel.innerHTML = '';
    state.episodes.forEach((ep, idx) => {
      const opt = document.createElement('option');
      opt.value = String(idx);
      opt.textContent = `${ep.title} (${fmtSec(ep.durationSec)})`;
      sel.appendChild(opt);
    });
    sel.value = String(state.selectedIdx);
  }

  function loadCoverImage(url) {
    const candidates = [];
    if (url) candidates.push(url);
    if (state.showArtUrl && state.showArtUrl !== url) candidates.push(state.showArtUrl);
    if (cleanWorkerBase(state.workerUrl) && url) candidates.unshift(buildProxiedUrl(url));
    candidates.push('favicon.png');

    let i = 0;
    function tryNext() {
      if (i >= candidates.length) {
        coverImgObj = null;
        renderStoryCanvas();
        return;
      }
      const u = candidates[i++];
      const im = new Image();
      if (!u.startsWith('data:') && !u.startsWith('blob:') && u !== 'favicon.png') {
        im.crossOrigin = 'anonymous';
      }
      im.onload = () => {
        coverImgObj = im;
        if (el('epArtThumb')) el('epArtThumb').src = im.src;
        renderStoryCanvas();
      };
      im.onerror = tryNext;
      im.src = u;
    }
    tryNext();
  }

  function applySelectedEpisode() {
    const ep = currentEp();
    if (el('epTitlePreview')) el('epTitlePreview').textContent = ep.title;
    if (el('epDatePreview')) el('epDatePreview').textContent = `${ep.pubDateLabel} · ${fmtSec(ep.durationSec)}`;
    if (el('epArtThumb')) el('epArtThumb').src = ep.artUrl || state.showArtUrl;
    if (el('rngClipStart')) el('rngClipStart').max = String(Math.max(15, ep.durationSec - state.clipDur));

    loadCoverImage(ep.artUrl);
    bindAudioForCurrentEpisode();
    renderTimelineScrubber();
    renderStoryCanvas();
  }

  // --- CLIP TIMING & NEXT 15 ---
  function clampClipStart(sec) {
    const ep = currentEp();
    const maxStart = Math.max(0, (ep.durationSec || 3600) - state.clipDur);
    return Math.max(0, Math.min(maxStart, Math.floor(sec)));
  }

  function setClipStart(sec, resetPlay = true) {
    state.clipStart = clampClipStart(sec);
    if (resetPlay) state.playRelSec = 0;
    if (state.isPlaying) {
      const aud = activeAudioElement();
      try { aud.currentTime = state.clipStart + state.playRelSec; } catch (_) {}
    }
    syncTimeUi();
    renderTimelineScrubber();
    renderStoryCanvas();
  }

  function syncTimeUi() {
    const ep = currentEp();
    const endSec = state.clipStart + state.clipDur;
    if (el('lblClipStart')) el('lblClipStart').textContent = fmtSec(state.clipStart);
    if (el('lblClipEnd')) el('lblClipEnd').textContent = fmtSec(endSec);
    if (el('lblLivePos')) el('lblLivePos').textContent = `${fmtSec(state.clipStart + state.playRelSec)} / ${fmtSec(ep.durationSec)}`;
    if (el('lblPartBadge')) el('lblPartBadge').textContent = `TEIL ${state.partNumber} · ${state.clipDur}S`;
    if (el('lblNextStepSec')) el('lblNextStepSec').textContent = String(state.clipDur);
    if (el('lblPrevStepSec')) el('lblPrevStepSec').textContent = String(state.clipDur);
    if (el('rngClipStart')) {
      el('rngClipStart').max = String(Math.max(state.clipDur, (ep.durationSec || 3600) - state.clipDur));
      el('rngClipStart').value = String(state.clipStart);
    }
    renderTimelineWindowIndicator();
  }

  function renderTimelineWindowIndicator() {
    const ep = currentEp();
    const tot = Math.max(1, ep.durationSec || 3600);
    const leftPct = (state.clipStart / tot) * 100;
    const widthPct = Math.max(1.2, (state.clipDur / tot) * 100);
    const playPct = ((state.clipStart + state.playRelSec) / tot) * 100;
    const win = el('timelineWindow');
    const ph = el('timelinePlayhead');
    if (win) {
      win.style.left = `${Math.min(99, leftPct)}%`;
      win.style.width = `${Math.min(100 - leftPct, widthPct)}%`;
    }
    if (ph) ph.style.left = `${Math.min(99.5, playPct)}%`;
  }

  function renderTimelineScrubber() {
    const tc = el('timelineWaveCanvas');
    if (!tc) return;
    const tctx = tc.getContext('2d');
    const w = tc.width;
    const h = tc.height;
    tctx.clearRect(0, 0, w, h);

    const ep = currentEp();
    const tot = Math.max(1, ep.durationSec || 3600);
    const startRatio = state.clipStart / tot;
    const endRatio = (state.clipStart + state.clipDur) / tot;

    const count = timelineSeedHeights.length;
    const step = w / count;
    for (let i = 0; i < count; i++) {
      const r = i / count;
      const inside = r >= startRatio && r <= endRatio;
      const bh = timelineSeedHeights[i] * (h * 0.72);
      tctx.fillStyle = inside ? '#e5c96a' : 'rgba(147, 161, 145, 0.34)';
      tctx.fillRect(i * step + 1, (h - bh) / 2, Math.max(2, step - 2), bh);
    }
    renderTimelineWindowIndicator();
  }

  function updatePlayButtonUi() {
    const btn = el('btnPlayToggle');
    if (btn) {
      btn.innerHTML = state.isPlaying
        ? '<i class="fa-solid fa-pause"></i> Pause'
        : '<i class="fa-solid fa-play"></i> Clip anhören';
    }
    const qBtn = el('btnStageQuickPlay');
    if (qBtn) {
      qBtn.innerHTML = state.isPlaying
        ? '<i class="fa-solid fa-pause"></i> Pause'
        : '<i class="fa-solid fa-play"></i> Anhören';
    }
  }

  async function togglePreviewPlayback() {
    const aud = activeAudioElement();
    if (state.isPlaying) {
      pauseBothAudio();
      return;
    }
    if (!aud.src) {
      showToast('Keine Audio-Quelle für diese Episode geladen.');
      return;
    }
    if (state.audioCorsReady) ensureAudioContext();
    try {
      aud.currentTime = state.clipStart + (state.playRelSec >= state.clipDur ? 0 : state.playRelSec);
      await aud.play();
      state.isPlaying = true;
      updatePlayButtonUi();
    } catch (err) {
      showToast('Audio-Vorschau konnte nicht gestartet werden (ggf. zuerst Audio-Datei wählen).');
    }
  }

  // --- CANVAS DRAWING PRIMITIVES ---
  function setTrack(px) {
    if ('letterSpacing' in ctx) ctx.letterSpacing = px || '0px';
  }

  function roundRectPath(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawHairline(x1, y1, x2, y2, color, lw = 1) {
    ctx.beginPath();
    ctx.moveTo(x1, Math.round(y1) + 0.5);
    ctx.lineTo(x2, Math.round(y2) + 0.5);
    ctx.lineWidth = lw;
    ctx.strokeStyle = color;
    ctx.stroke();
  }

  function wrapLines(text, maxWidth) {
    setTrack('0px');
    const words = String(text || '').trim().split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    const lines = [];
    let line = words[0];
    for (let i = 1; i < words.length; i++) {
      const test = line + ' ' + words[i];
      if (ctx.measureText(test).width <= maxWidth) {
        line = test;
      } else {
        lines.push(line);
        line = words[i];
      }
    }
    lines.push(line);
    return lines;
  }

  const blurBufferCache = new Map();

  function boxBlurPass(src, dst, w, h, radius, horizontal) {
    const r = Math.max(1, radius);
    const inv = 1 / (r * 2 + 1);
    if (horizontal) {
      for (let y = 0; y < h; y++) {
        const row = y * w;
        let rs = 0, gs = 0, bs = 0;
        for (let k = -r; k <= r; k++) {
          const sx = Math.max(0, Math.min(w - 1, k));
          const p = (row + sx) * 4;
          rs += src[p]; gs += src[p + 1]; bs += src[p + 2];
        }
        for (let x = 0; x < w; x++) {
          const pOut = (row + x) * 4;
          dst[pOut] = (rs * inv) | 0;
          dst[pOut + 1] = (gs * inv) | 0;
          dst[pOut + 2] = (bs * inv) | 0;
          dst[pOut + 3] = 255;
          const xAdd = Math.min(w - 1, x + r + 1);
          const xRem = Math.max(0, x - r);
          const pAdd = (row + xAdd) * 4;
          const pRem = (row + xRem) * 4;
          rs += src[pAdd] - src[pRem];
          gs += src[pAdd + 1] - src[pRem + 1];
          bs += src[pAdd + 2] - src[pRem + 2];
        }
      }
    } else {
      for (let x = 0; x < w; x++) {
        let rs = 0, gs = 0, bs = 0;
        for (let k = -r; k <= r; k++) {
          const sy = Math.max(0, Math.min(h - 1, k));
          const p = (sy * w + x) * 4;
          rs += src[p]; gs += src[p + 1]; bs += src[p + 2];
        }
        for (let y = 0; y < h; y++) {
          const pOut = (y * w + x) * 4;
          dst[pOut] = (rs * inv) | 0;
          dst[pOut + 1] = (gs * inv) | 0;
          dst[pOut + 2] = (bs * inv) | 0;
          dst[pOut + 3] = 255;
          const yAdd = Math.min(h - 1, y + r + 1);
          const yRem = Math.max(0, y - r);
          const pAdd = (yAdd * w + x) * 4;
          const pRem = (yRem * w + x) * 4;
          rs += src[pAdd] - src[pRem];
          gs += src[pAdd + 1] - src[pRem + 1];
          bs += src[pAdd + 2] - src[pRem + 2];
        }
      }
    }
  }

  function getBlurredSource(img, radiusPx) {
    if (!img) return null;
    const rPx = Math.max(0, Math.round(radiusPx));
    if (rPx <= 0) return img;

    const iw = img.naturalWidth || img.width || 600;
    const ih = img.naturalHeight || img.height || 600;
    const srcTag = (img.currentSrc || img.src || 'custom').slice(0, 140);
    const key = `${srcTag}_${iw}x${ih}_${rPx}`;
    if (blurBufferCache.has(key)) return blurBufferCache.get(key);

    const workMax = rPx >= 24 ? 150 : rPx >= 10 ? 220 : 320;
    const scale = Math.min(1, workMax / Math.max(iw, ih));
    const bw = Math.max(40, Math.round(iw * scale));
    const bh = Math.max(40, Math.round(ih * scale));

    const oc = document.createElement('canvas');
    oc.width = bw;
    oc.height = bh;
    const octx = oc.getContext('2d');
    octx.imageSmoothingEnabled = true;
    octx.imageSmoothingQuality = 'high';
    octx.drawImage(img, 0, 0, bw, bh);

    try {
      const imgData = octx.getImageData(0, 0, bw, bh);
      const a = imgData.data;
      const b = new Uint8ClampedArray(a.length);
      const passR = Math.max(1, Math.min(28, Math.round((rPx * Math.max(bw, bh)) / 520)));
      for (let p = 0; p < 3; p++) {
        boxBlurPass(a, b, bw, bh, passR, true);
        boxBlurPass(b, a, bw, bh, passR, false);
      }
      octx.putImageData(imgData, 0, 0);
    } catch (_) {
      // Fallback bilinear downsample/upsample works even if pixel read is unavailable
      const tinyW = Math.max(16, Math.round(bw / Math.max(2, rPx * 0.25)));
      const tinyH = Math.max(16, Math.round(bh / Math.max(2, rPx * 0.25)));
      const tc = document.createElement('canvas');
      tc.width = tinyW;
      tc.height = tinyH;
      const tctx = tc.getContext('2d');
      tctx.drawImage(oc, 0, 0, tinyW, tinyH);
      octx.clearRect(0, 0, bw, bh);
      octx.drawImage(tc, 0, 0, bw, bh);
    }

    if (blurBufferCache.size >= 8) {
      const firstKey = blurBufferCache.keys().next().value;
      blurBufferCache.delete(firstKey);
    }
    blurBufferCache.set(key, oc);
    return oc;
  }

  function drawCoverFit(img, tx, ty, tw, th, zoomPct = 100, ox = 0, oy = 0) {
    const iw = img.naturalWidth || img.width || 1080;
    const ih = img.naturalHeight || img.height || 1080;
    const scale = Math.max(tw / iw, th / ih) * (zoomPct / 100);
    const dw = iw * scale;
    const dh = ih * scale;
    const dx = tx + (tw - dw) / 2 + ox;
    const dy = ty + (th - dh) / 2 + oy;
    ctx.drawImage(img, dx, dy, dw, dh);
  }

  function drawWaveformBars(cx, y, w, h, colorBar, colorMuted, progressRatio) {
    const bars = 42;
    const gap = 8;
    const bw = (w - gap * (bars - 1)) / bars;
    const startX = cx - w / 2;

    // Average overall voice energy across speech bins 1..20 so quiet bins never collapse outer bars
    let voiceAvg = 0;
    if (state.audioCorsReady && analyserNode && (state.isPlaying || state.isRecording)) {
      for (let b = 1; b <= 18; b++) voiceAvg += freqData[b] || 0;
      voiceAvg = (voiceAvg / 18) / 255;
    }

    for (let i = 0; i < bars; i++) {
      const norm = i / (bars - 1);
      const harmonicShape = Math.abs(Math.sin(i * 0.52 + state.playRelSec * 5.2) * Math.cos(i * 0.23 - state.playRelSec * 2.1));
      let target = 0.20 + 0.58 * Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.24));

      if (state.audioCorsReady && analyserNode && (state.isPlaying || state.isRecording)) {
        const bin = 1 + ((i * 5) % 18);
        const rawBin = (freqData[bin] || 0) / 255;
        const centerTaper = 1 - Math.abs(norm - 0.5) * 0.35;
        const combined = Math.max(rawBin * 0.55 + voiceAvg * 0.75, 0.16);
        target = Math.max(0.15, Math.min(1, combined * (0.45 + 0.75 * harmonicShape) * centerTaper));
      } else if (state.isPlaying || state.isRecording) {
        target = Math.max(0.16, 0.22 + 0.72 * harmonicShape);
      }

      barLevels[i] = barLevels[i] > 0 ? barLevels[i] * 0.55 + target * 0.45 : target;
      const bh = Math.max(8, Math.round(barLevels[i] * h));
      const bx = startX + i * (bw + gap);
      const by = y + (h - bh) / 2;
      ctx.fillStyle = norm <= progressRatio ? colorBar : colorMuted;
      ctx.fillRect(bx, by, bw, bh);
    }
  }

  function renderStoryCanvas(now = performance.now()) {
    const ep = currentEp();
    const isPaper = state.layout === 'paper';
    const isGlass = state.layout === 'glass';
    const isCompact = state.layout === 'compact';

    ctx.clearRect(0, 0, STORY_W, STORY_H);

    // 1. BACKGROUND LAYER
    const bgSrc = customBgImg || coverImgObj;
    const bgZoomVal = customBgImg ? state.bgZoom : Math.max(108, state.bgZoom);
    const bgOffXVal = customBgImg ? state.bgOffX : 0;
    const bgOffYVal = customBgImg ? state.bgOffY : 0;
    const outerBlurPx = isGlass ? Math.round(state.bgBlur * 0.35) : state.bgBlur;

    if (isPaper) {
      const pGrad = ctx.createLinearGradient(0, 0, 0, STORY_H);
      pGrad.addColorStop(0, '#f7f2e5');
      pGrad.addColorStop(1, '#ebe2ce');
      ctx.fillStyle = pGrad;
      ctx.fillRect(0, 0, STORY_W, STORY_H);

      // Editorial inner double hairline frame
      ctx.strokeStyle = 'rgba(143, 107, 34, 0.36)';
      ctx.lineWidth = 2;
      ctx.strokeRect(44, 44, STORY_W - 88, STORY_H - 88);
      ctx.strokeStyle = 'rgba(143, 107, 34, 0.16)';
      ctx.lineWidth = 1;
      ctx.strokeRect(56, 56, STORY_W - 112, STORY_H - 112);
    } else {
      if (bgSrc) {
        const blurredBg = getBlurredSource(bgSrc, outerBlurPx) || bgSrc;
        drawCoverFit(blurredBg, 0, 0, STORY_W, STORY_H, bgZoomVal, bgOffXVal, bgOffYVal);
      } else {
        const g = ctx.createRadialGradient(STORY_W * 0.5, STORY_H * 0.3, 40, STORY_W * 0.5, STORY_H * 0.5, STORY_H * 0.75);
        g.addColorStop(0, '#18291b');
        g.addColorStop(1, '#090e0a');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, STORY_W, STORY_H);
      }

      // Scrim
      const dimAlpha = isGlass
        ? Math.min(0.46, state.bgDim / 138)
        : isCompact
          ? Math.min(0.68, state.bgDim / 115)
          : (state.bgDim / 100);
      ctx.fillStyle = `rgba(8, 13, 9, ${dimAlpha.toFixed(2)})`;
      ctx.fillRect(0, 0, STORY_W, STORY_H);

      if (isCompact) {
        const botScrim = ctx.createLinearGradient(0, STORY_H * 0.52, 0, STORY_H);
        botScrim.addColorStop(0, 'rgba(8, 13, 9, 0)');
        botScrim.addColorStop(1, 'rgba(8, 13, 9, 0.88)');
        ctx.fillStyle = botScrim;
        ctx.fillRect(0, STORY_H * 0.52, STORY_W, STORY_H * 0.48);
      }
    }

    // Colors by theme
    const inkPrimary = isPaper ? '#142016' : '#f5efe0';
    const inkMuted = isPaper ? '#5c695d' : (isGlass ? '#cad6c8' : '#9aa898');
    const brass = isPaper ? '#8f6b24' : '#e5c96a';
    const ruleColor = isPaper ? 'rgba(143, 107, 34, 0.24)' : (isGlass ? 'rgba(255, 255, 255, 0.22)' : 'rgba(200, 168, 75, 0.22)');
    const cardBg = isPaper
      ? '#fcf9f1'
      : isCompact ? 'rgba(13, 21, 14, 0.84)' : 'rgba(15, 24, 16, 0.94)';
    const cardStroke = isPaper ? 'rgba(143, 107, 34, 0.35)' : (isGlass ? 'rgba(255, 255, 255, 0.36)' : 'rgba(200, 168, 75, 0.36)');

    const progressRatio = Math.max(0, Math.min(1, state.playRelSec / Math.max(1, state.clipDur)));
    const curAbsSec = state.clipStart + Math.min(state.clipDur, state.playRelSec);
    const totalEpSec = Math.max(state.clipDur, ep.durationSec || 3600);
    const quoteClean = String(state.quoteText || '').trim();

    if (isCompact) {
      // --- LAYOUT 03: LOWER THIRD OVER FULL PHOTO ---
      const cx = 74;
      const cw = STORY_W - 148;
      const ch = 286;
      const cy = Math.max(260, Math.min(1320, 1250 + state.cardOffsetY));

      if (quoteClean) {
        ctx.save();
        ctx.textAlign = 'left';
        ctx.textBaseline = 'bottom';
        ctx.shadowColor = 'rgba(0,0,0,0.75)';
        ctx.shadowBlur = 16;
        ctx.fillStyle = '#f5efe0';
        ctx.font = 'italic 700 40px "Playfair Display"';
        const qLines = wrapLines(quoteClean, cw).slice(0, 2);
        qLines.forEach((ln, idx) => {
          ctx.fillText(ln, cx, cy - 34 - (qLines.length - 1 - idx) * 48);
        });
        ctx.restore();
      }

      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,0.55)';
      ctx.shadowBlur = 32;
      ctx.shadowOffsetY = 12;
      roundRectPath(cx, cy, cw, ch, 10);
      ctx.fillStyle = cardBg;
      ctx.fill();
      ctx.restore();

      ctx.save();
      roundRectPath(cx, cy, cw, ch, 10);
      ctx.clip();
      ctx.fillStyle = brass;
      ctx.fillRect(cx, cy, 5, ch);
      ctx.restore();

      roundRectPath(cx + 0.5, cy + 0.5, cw - 1, ch - 1, 10);
      ctx.strokeStyle = cardStroke;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      const artSize = 148;
      const artX = cx + 28;
      const artY = cy + 28;
      if (coverImgObj) {
        ctx.save();
        roundRectPath(artX, artY, artSize, artSize, 6);
        ctx.clip();
        drawCoverFit(coverImgObj, artX, artY, artSize, artSize, 100, 0, 0);
        ctx.restore();
      }
      roundRectPath(artX, artY, artSize, artSize, 6);
      ctx.strokeStyle = cardStroke;
      ctx.stroke();

      const tx = artX + artSize + 26;
      const tw = cw - artSize - 76;

      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = brass;
      ctx.font = '700 18px Montserrat';
      setTrack('2.8px');
      ctx.fillText('RESPAWN RADIO · DOPPEL XP', tx, artY + 24);
      setTrack('0px');

      ctx.fillStyle = inkPrimary;
      ctx.font = '700 32px "Playfair Display"';
      const titleLines = wrapLines(ep.title, tw).slice(0, 2);
      titleLines.forEach((ln, idx) => {
        ctx.fillText(ln, tx, artY + 72 + idx * 40);
      });

      ctx.fillStyle = inkMuted;
      ctx.font = 'italic 22px "IM Fell English"';
      ctx.fillText(ep.pubDateLabel, tx, artY + artSize - 4);

      // Progress & timer bar inside compact dock (clean episode positions)
      const barY = cy + ch - 52;
      const barX = cx + 116;
      const barW = cw - 232;
      ctx.fillStyle = 'rgba(243, 235, 214, 0.14)';
      ctx.fillRect(barX, barY, barW, 4);
      ctx.fillStyle = brass;
      ctx.fillRect(barX, barY, barW * progressRatio, 4);

      ctx.fillStyle = inkMuted;
      ctx.font = '700 19px Montserrat';
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';
      ctx.fillText(fmtSec(curAbsSec), cx + 28, barY + 2);
      ctx.textAlign = 'right';
      ctx.fillText(fmtSec(totalEpSec), cx + cw - 28, barY + 2);

    } else {
      // --- LAYOUTS 01 (CLASSIC), 02 (FROSTED GLASS), 04 (IVORY PAPER) ---
      const cw = 876;
      const cx = (STORY_W - cw) / 2;
      const hasQuote = Boolean(quoteClean);
      const ch = hasQuote ? 900 : 790;
      const baseCenterY = isGlass ? 1040 : 940;
      const cy = Math.max(250, Math.min(STORY_H - ch - 300, Math.round(baseCenterY - ch / 2 + state.cardOffsetY)));
      const cardRadius = isGlass ? 26 : 10;

      // Drop Shadow
      ctx.save();
      if (!isPaper) {
        ctx.shadowColor = isGlass ? 'rgba(0,0,0,0.48)' : 'rgba(0,0,0,0.62)';
        ctx.shadowBlur = isGlass ? 54 : 44;
        ctx.shadowOffsetY = 18;
      }
      roundRectPath(cx, cy, cw, ch, cardRadius);
      ctx.fillStyle = isGlass ? 'rgba(18, 28, 21, 0.25)' : cardBg;
      ctx.fill();
      ctx.restore();

      if (isGlass) {
        // Real clipped Frosted Backdrop Blur + Translucent Glass Sheen
        ctx.save();
        roundRectPath(cx, cy, cw, ch, cardRadius);
        ctx.clip();
        if (bgSrc) {
          const glassBlurPx = Math.max(32, Math.round(state.bgBlur + 22));
          const glassSrc = getBlurredSource(bgSrc, glassBlurPx) || bgSrc;
          drawCoverFit(glassSrc, 0, 0, STORY_W, STORY_H, bgZoomVal, bgOffXVal, bgOffYVal);
        }
        const glassTint = ctx.createLinearGradient(cx, cy, cx + cw, cy + ch);
        glassTint.addColorStop(0, 'rgba(255, 255, 255, 0.22)');
        glassTint.addColorStop(0.5, 'rgba(232, 244, 234, 0.11)');
        glassTint.addColorStop(1, 'rgba(12, 22, 15, 0.36)');
        ctx.fillStyle = glassTint;
        ctx.fillRect(cx, cy, cw, ch);

        ctx.fillStyle = 'rgba(10, 17, 12, 0.26)';
        ctx.fillRect(cx, cy, cw, ch);
        ctx.restore();

        // Specular glass edge highlight
        const rimGrad = ctx.createLinearGradient(cx, cy, cx + cw, cy + ch);
        rimGrad.addColorStop(0, 'rgba(255, 255, 255, 0.56)');
        rimGrad.addColorStop(0.45, 'rgba(229, 201, 106, 0.26)');
        rimGrad.addColorStop(1, 'rgba(255, 255, 255, 0.16)');
        roundRectPath(cx + 1, cy + 1, cw - 2, ch - 2, cardRadius);
        ctx.strokeStyle = rimGrad;
        ctx.lineWidth = 2;
        ctx.stroke();

        roundRectPath(cx + 3, cy + 3, cw - 6, ch - 6, Math.max(4, cardRadius - 2));
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
        ctx.lineWidth = 1;
        ctx.stroke();
      } else {
        ctx.save();
        roundRectPath(cx, cy, cw, ch, cardRadius);
        ctx.clip();
        ctx.fillStyle = brass;
        ctx.fillRect(cx, cy, 5, ch);
        ctx.restore();

        roundRectPath(cx + 0.5, cy + 0.5, cw - 1, ch - 1, cardRadius);
        ctx.strokeStyle = cardStroke;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      // Top bar inside card (clean, zero clip/part clutter)
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = brass;
      ctx.font = '700 19px Montserrat';
      setTrack('3.2px');
      ctx.fillText('RESPAWN RADIO · DOPPEL XP', cx + 48, cy + 56);
      setTrack('0px');

      drawHairline(cx + 48, cy + 78, cx + cw - 44, cy + 78, ruleColor, 1.5);

      // Cover Artwork + Episode Title Block
      const artSize = isGlass ? 196 : 216;
      const artX = cx + 48;
      const artY = cy + 108;
      if (coverImgObj) {
        ctx.save();
        roundRectPath(artX, artY, artSize, artSize, isGlass ? 14 : 6);
        ctx.clip();
        drawCoverFit(coverImgObj, artX, artY, artSize, artSize, 100, 0, 0);
        ctx.restore();
      }
      roundRectPath(artX, artY, artSize, artSize, isGlass ? 14 : 6);
      ctx.strokeStyle = cardStroke;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      const tx = artX + artSize + 34;
      const tw = cw - 48 - artSize - 34 - 44;
      ctx.textAlign = 'left';
      ctx.fillStyle = inkPrimary;
      ctx.font = `900 ${isGlass ? 40 : 44}px "Playfair Display"`;
      const epLines = wrapLines(ep.title, tw).slice(0, 3);
      const lh = isGlass ? 50 : 54;
      const titleBlockTop = artY + Math.round((artSize - epLines.length * lh - 34) / 2) + 28;
      epLines.forEach((ln, i) => {
        ctx.fillText(ln, tx, titleBlockTop + i * lh);
      });

      ctx.fillStyle = inkMuted;
      ctx.font = 'italic 24px "IM Fell English"';
      ctx.fillText(ep.pubDateLabel, tx, titleBlockTop + epLines.length * lh + 10);

      // Optional Quote Strip
      let waveTopY = artY + artSize + 54;
      if (hasQuote) {
        const qRuleY = artY + artSize + 30;
        drawHairline(cx + 48, qRuleY, cx + cw - 44, qRuleY, ruleColor, 1);
        ctx.textAlign = 'center';
        ctx.fillStyle = inkPrimary;
        ctx.font = 'italic 600 32px "Playfair Display"';
        const qLines = wrapLines(`„${quoteClean.replace(/^[„"]|[“"]$/g, '')}“`, cw - 96).slice(0, 2);
        qLines.forEach((ln, i) => {
          ctx.fillText(ln, STORY_W / 2, qRuleY + 48 + i * 42);
        });
        waveTopY = qRuleY + 40 + qLines.length * 42 + 22;
      }

      // Live Reactive Waveform
      const waveH = isGlass ? 138 : 154;
      drawWaveformBars(
        STORY_W / 2,
        waveTopY,
        cw - 96,
        waveH,
        brass,
        isPaper ? 'rgba(20, 32, 22, 0.18)' : (isGlass ? 'rgba(255, 255, 255, 0.28)' : 'rgba(243, 235, 214, 0.22)'),
        progressRatio
      );

      // Progress Bar + Playback Cursor
      const scrubY = cy + ch - 108;
      const scrubX = cx + 48;
      const scrubW = cw - 92;
      ctx.fillStyle = isPaper ? 'rgba(20, 32, 22, 0.14)' : (isGlass ? 'rgba(255, 255, 255, 0.22)' : 'rgba(243, 235, 214, 0.14)');
      ctx.fillRect(scrubX, scrubY, scrubW, 5);
      ctx.fillStyle = brass;
      ctx.fillRect(scrubX, scrubY, scrubW * progressRatio, 5);

      const dotX = scrubX + scrubW * progressRatio;
      ctx.beginPath();
      ctx.arc(dotX, scrubY + 2.5, 9, 0, Math.PI * 2);
      ctx.fillStyle = inkPrimary;
      ctx.fill();

      // Clean Player Timecodes (episode current pos & episode length — no clip duration or part numbers)
      ctx.textBaseline = 'top';
      ctx.font = '700 22px Montserrat';
      ctx.fillStyle = inkPrimary;
      ctx.textAlign = 'left';
      ctx.fillText(fmtSec(curAbsSec), scrubX, scrubY + 22);

      ctx.fillStyle = inkMuted;
      ctx.textAlign = 'right';
      ctx.fillText(fmtSec(totalEpSec), scrubX + scrubW, scrubY + 22);
    }

    // Bottom subtle Sticker Cue (above IG Reply bar safe-zone)
    if (state.showLinkHint) {
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = isPaper ? 'rgba(20, 32, 22, 0.62)' : 'rgba(243, 235, 214, 0.68)';
      ctx.font = '700 20px Montserrat';
      setTrack('3.5px');
      ctx.fillText('GANZE FOLGE · LINK UNTEN', STORY_W / 2, 1615);
      setTrack('0px');
    }
  }

  // --- ANIMATION LOOP ---
  function tickFrame(now) {
    const dt = Math.min(0.1, Math.max(0, (now - lastFrameMs) / 1000));
    lastFrameMs = now;

    if (state.isPlaying && !state.isRecording) {
      const aud = activeAudioElement();
      if (!aud.paused && Number.isFinite(aud.currentTime)) {
        state.playRelSec = Math.max(0, aud.currentTime - state.clipStart);
        if (state.playRelSec >= state.clipDur) {
          aud.currentTime = state.clipStart;
          state.playRelSec = 0;
        }
      } else {
        state.playRelSec = (state.playRelSec + dt) % state.clipDur;
      }
      if (state.audioCorsReady && analyserNode) {
        analyserNode.getByteFrequencyData(freqData);
      }
      syncTimeUi();
    }

    if (state.isRecording) {
      if (state.audioCorsReady && analyserNode) {
        analyserNode.getByteFrequencyData(freqData);
      }
    }

    renderStoryCanvas(now);
    requestAnimationFrame(tickFrame);
  }

  // --- MP4 / WEBM VIDEO EXPORT ---
  function pickSupportedMime() {
    if (typeof MediaRecorder === 'undefined') return '';
    const candidates = [
      'video/mp4;codecs="avc1.42E01E,mp4a.40.2"',
      'video/mp4;codecs=avc1,mp4a.40.2',
      'video/mp4',
      'video/webm;codecs=vp9,opus',
      'video/webm;codecs=vp8,opus',
      'video/webm',
    ];
    for (const m of candidates) {
      try {
        if (MediaRecorder.isTypeSupported(m)) return m;
      } catch (_) {}
    }
    return '';
  }

  function waitForSeek(audioEl, sec) {
    return new Promise((resolve) => {
      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        audioEl.removeEventListener('seeked', done);
        resolve();
      };
      audioEl.addEventListener('seeked', done);
      audioEl.currentTime = Math.max(0, sec);
      setTimeout(done, 1500);
    });
  }

  async function recordSingleClip(startSec, partNum) {
    if (!state.audioCorsReady) {
      showToast('Für Video inkl. Ton bitte Worker-URL einrichten oder Audio-Datei laden.');
      el('proxySetupModal')?.classList.add('open');
      return null;
    }

    const mime = pickSupportedMime();
    if (!mime) {
      showToast('Dieser Browser unterstützt kein Video-Recording.');
      return null;
    }

    pauseBothAudio();
    ensureAudioContext();
    if (monitorGainNode) monitorGainNode.gain.value = 0.25; // Quiet monitor while recording

    state.clipStart = clampClipStart(startSec);
    state.partNumber = partNum;
    state.playRelSec = 0;
    state.isRecording = true;
    state.cancelRecordingRequested = false;

    const progBox = el('recProgressBox');
    const progBar = el('recProgressBar');
    const progLbl = el('recProgressLabel');
    if (progBox) progBox.classList.add('active');
    if (progLbl) progLbl.textContent = `Nehme Teil ${partNum} (${state.clipDur}s) auf…`;

    await waitForSeek(elAudioCors, state.clipStart);
    await elAudioCors.play().catch(() => {});

    const canvasStream = canvas.captureStream(30);
    if (destStreamNode && destStreamNode.stream.getAudioTracks().length > 0) {
      destStreamNode.stream.getAudioTracks().forEach(t => canvasStream.addTrack(t));
    }

    const recorder = new MediaRecorder(canvasStream, {
      mimeType: mime,
      videoBitsPerSecond: 6000000,
    });
    const chunks = [];
    recorder.ondataavailable = e => { if (e.data && e.data.size > 0) chunks.push(e.data); };

    const recDone = new Promise(resolve => {
      recorder.onstop = () => resolve(new Blob(chunks, { type: recorder.mimeType || mime }));
    });

    recorder.start(250);
    const t0 = performance.now();
    const durMs = state.clipDur * 1000;

    while (!state.cancelRecordingRequested) {
      const elapsedMs = performance.now() - t0;
      const pct = Math.min(100, (elapsedMs / durMs) * 100);
      state.playRelSec = Math.min(state.clipDur, elapsedMs / 1000);
      if (progBar) progBar.style.width = `${pct.toFixed(1)}%`;
      if (progLbl) progLbl.textContent = `Teil ${partNum}: ${Math.ceil((durMs - elapsedMs) / 1000)}s verbleibend`;
      syncTimeUi();
      if (elapsedMs >= durMs) break;
      await new Promise(r => setTimeout(r, 40));
    }

    if (recorder.state !== 'inactive') recorder.stop();
    elAudioCors.pause();
    if (monitorGainNode) monitorGainNode.gain.value = 1;
    state.isRecording = false;
    if (progBox) progBox.classList.remove('active');

    const blob = await recDone;
    if (state.cancelRecordingRequested) {
      showToast('Aufnahme abgebrochen.');
      return null;
    }

    const isMp4 = (blob.type || mime).includes('mp4');
    const ext = isMp4 ? 'mp4' : 'webm';
    const epSlug = currentEp().title.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '').slice(0, 32);
    const filename = `RespawnRadio_${epSlug}_Teil${partNum}.${ext}`;
    return { blob, filename, mime: blob.type || mime };
  }

  function openResultModal(blob, filename, kind) {
    if (state.lastExportBlobUrl) URL.revokeObjectURL(state.lastExportBlobUrl);
    const url = URL.createObjectURL(blob);
    state.lastExportBlobUrl = url;
    state.lastExportBlob = blob;
    state.lastExportName = filename;

    const vid = el('exportPreviewVideo');
    const img = el('exportPreviewImg');
    const dl = el('btnDownloadExportFile');
    const titleEl = el('exportModalTitle');

    if (kind === 'video') {
      if (titleEl) titleEl.textContent = `Fertige Video-Story (${filename.split('.').pop().toUpperCase()})`;
      if (vid) { vid.src = url; vid.style.display = 'block'; }
      if (img) img.style.display = 'none';
    } else {
      if (titleEl) titleEl.textContent = 'Fertige Story-Grafik (1080×1920 PNG)';
      if (img) { img.src = url; img.style.display = 'block'; }
      if (vid) vid.style.display = 'none';
    }

    if (dl) {
      dl.href = url;
      dl.download = filename;
    }
    el('exportResultModal')?.classList.add('open');
    syncHigModalOpenState();
    triggerHaptic(12);
  }

  async function handleExportVideoSingle() {
    const res = await recordSingleClip(state.clipStart, state.partNumber);
    if (!res) return;
    openResultModal(res.blob, res.filename, 'video');
    showToast(`Video fertig (${Math.round(res.blob.size / 1024)} KB)`);
  }

  async function handleExportTwoParts() {
    const p1 = await recordSingleClip(state.clipStart, state.partNumber);
    if (!p1) return;
    triggerDownload(p1.blob, p1.filename);
    showToast(`Teil ${state.partNumber} gespeichert – starte Teil ${state.partNumber + 1}…`);

    state.partNumber += 1;
    state.clipStart = clampClipStart(state.clipStart + state.clipDur);
    syncTimeUi();
    renderTimelineScrubber();

    const p2 = await recordSingleClip(state.clipStart, state.partNumber);
    if (!p2) return;
    openResultModal(p2.blob, p2.filename, 'video');
    showToast(`Beide Story-Teile fertig!`);
  }

  function triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
  }

  async function handleExportPng() {
    pauseBothAudio();
    renderStoryCanvas();
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png', 1.0));
    if (!blob) {
      showToast('PNG Export fehlgeschlagen.');
      return;
    }
    const epSlug = currentEp().title.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '').slice(0, 32);
    openResultModal(blob, `RespawnRadio_${epSlug}.png`, 'image');
  }

  // --- EVENTS ---
  function bindEvents() {
    el('selEpisode')?.addEventListener('change', (e) => {
      state.selectedIdx = parseInt(e.target.value, 10) || 0;
      state.localAudioUrl = '';
      applySelectedEpisode();
    });

    el('btnRefreshFeed')?.addEventListener('click', loadEpisodesFeed);

    el('btnPickLocalAudio')?.addEventListener('click', () => el('inpLocalAudio')?.click());
    el('inpLocalAudio')?.addEventListener('change', (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      if (state.localAudioUrl) URL.revokeObjectURL(state.localAudioUrl);
      state.localAudioUrl = URL.createObjectURL(f);
      state.localAudioName = f.name;
      bindAudioForCurrentEpisode();
      showToast(`Audio-Datei geladen: ${f.name} (MP4 inkl. Ton bereit!)`);
      e.target.value = '';
    });

    // Timeline scrubbing with floating Apple-style live time bubble
    const tl = el('episodeTimeline');
    const scrubBubble = el('timelineScrubBubble');
    if (tl) {
      const scrubAtEvent = (ev) => {
        const rect = tl.getBoundingClientRect();
        const clientX = ev.touches ? ev.touches[0].clientX : ev.clientX;
        const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(1, rect.width)));
        const sec = Math.floor(ratio * (currentEp().durationSec || 3600));
        setClipStart(sec, true);
        if (scrubBubble) {
          scrubBubble.textContent = fmtSec(sec);
          scrubBubble.style.left = `${Math.max(8, Math.min(92, ratio * 100))}%`;
          scrubBubble.classList.add('visible');
        }
      };
      const endScrub = () => {
        draggingTl = false;
        if (scrubBubble) scrubBubble.classList.remove('visible');
      };
      let draggingTl = false;
      tl.addEventListener('mousedown', (ev) => { draggingTl = true; triggerHaptic(6); scrubAtEvent(ev); });
      window.addEventListener('mousemove', (ev) => { if (draggingTl) scrubAtEvent(ev); });
      window.addEventListener('mouseup', endScrub);
      tl.addEventListener('touchstart', (ev) => { draggingTl = true; triggerHaptic(6); scrubAtEvent(ev); }, { passive: true });
      tl.addEventListener('touchmove', (ev) => { if (draggingTl) scrubAtEvent(ev); }, { passive: true });
      tl.addEventListener('touchend', endScrub);
      tl.addEventListener('touchcancel', endScrub);
    }

    el('rngClipStart')?.addEventListener('input', (e) => {
      setClipStart(parseInt(e.target.value, 10) || 0, true);
    });

    document.querySelectorAll('[data-nudge]').forEach(btn => {
      btn.addEventListener('click', () => {
        const d = parseInt(btn.getAttribute('data-nudge'), 10) || 0;
        setClipStart(state.clipStart + d, true);
      });
    });

    el('btnPlayToggle')?.addEventListener('click', togglePreviewPlayback);
    el('btnStageQuickPlay')?.addEventListener('click', togglePreviewPlayback);
    el('btnToggleFullPreview')?.addEventListener('click', () => {
      triggerHaptic(8);
      const full = document.body.classList.toggle('mob-full-preview');
      const b = el('btnToggleFullPreview');
      if (b) {
        b.innerHTML = full
          ? '<i class="fa-solid fa-compress"></i> Zurück'
          : '<i class="fa-solid fa-expand"></i> Groß';
      }
    });
    el('btnMobExitFullPreview')?.addEventListener('click', () => {
      triggerHaptic(8);
      document.body.classList.remove('mob-full-preview');
      const b = el('btnToggleFullPreview');
      if (b) b.innerHTML = '<i class="fa-solid fa-expand"></i> Groß';
    });

    // Mobile Liquid Glass Bottom Dock
    el('mPodBtnPlay')?.addEventListener('click', () => { triggerHaptic(7); togglePreviewPlayback(); });
    el('mPodBtnPng')?.addEventListener('click', () => { triggerHaptic(8); handleExportPng(); });
    el('mPodBtnTwoParts')?.addEventListener('click', () => { triggerHaptic(8); handleExportTwoParts(); });
    el('mPodBtnVideo')?.addEventListener('click', () => { triggerHaptic(10); handleExportVideoSingle(); });

    el('btnSnapCurrent')?.addEventListener('click', () => {
      const aud = activeAudioElement();
      const absSec = Number.isFinite(aud.currentTime) ? aud.currentTime : (state.clipStart + state.playRelSec);
      setClipStart(absSec, true);
      showToast(`Start auf ${fmtSec(state.clipStart)} gesetzt.`);
    });

    el('durChips')?.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-dur]');
      if (!chip) return;
      state.clipDur = parseInt(chip.dataset.dur, 10) || 15;
      document.querySelectorAll('#durChips .chip').forEach(c => c.classList.toggle('active', c === chip));
      state.clipStart = clampClipStart(state.clipStart);
      state.playRelSec = 0;
      saveLocalConfig();
      syncTimeUi();
      renderTimelineScrubber();
      renderStoryCanvas();
    });

    el('btnNextSegment')?.addEventListener('click', () => {
      const next = clampClipStart(state.clipStart + state.clipDur);
      if (next === state.clipStart) {
        showToast('Ende der Episode erreicht.');
        return;
      }
      state.partNumber += 1;
      setClipStart(next, true);
      if (!state.isPlaying) togglePreviewPlayback();
      showToast(`Teil ${state.partNumber} (${fmtSec(state.clipStart)} – ${fmtSec(state.clipStart + state.clipDur)})`);
    });

    el('btnPrevSegment')?.addEventListener('click', () => {
      state.partNumber = Math.max(1, state.partNumber - 1);
      setClipStart(state.clipStart - state.clipDur, true);
    });

    el('btnCancelRec')?.addEventListener('click', () => {
      state.cancelRecordingRequested = true;
    });

    el('btnExportVideo')?.addEventListener('click', handleExportVideoSingle);
    el('btnExportVideoLeft')?.addEventListener('click', handleExportVideoSingle);
    el('btnExportTwoParts')?.addEventListener('click', handleExportTwoParts);
    el('btnExportPng')?.addEventListener('click', handleExportPng);

    // Audio metadata updates
    [elAudioPrev, elAudioCors].forEach(aud => {
      aud.addEventListener('loadedmetadata', () => {
        if (Number.isFinite(aud.duration) && aud.duration > 5) {
          currentEp().durationSec = Math.round(aud.duration);
          if (el('epDatePreview')) el('epDatePreview').textContent = `${currentEp().pubDateLabel} · ${fmtSec(currentEp().durationSec)}`;
          syncTimeUi();
          renderTimelineScrubber();
        }
        if (aud === elAudioCors && state.audioCorsReady) {
          updateAudioStatusUi('cors_ok');
        }
      });
      aud.addEventListener('error', () => {
        if (aud === elAudioCors && cleanWorkerBase(state.workerUrl) && !state.localAudioUrl) {
          state.audioCorsReady = false;
          updateAudioStatusUi('preview', 'Worker nicht erreichbar · Vorschau-Modus');
        }
      });
    });

    // Layout & Style controls
    el('layoutChips')?.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-layout]');
      if (!chip) return;
      state.layout = chip.dataset.layout;
      document.querySelectorAll('#layoutChips .chip').forEach(c => c.classList.toggle('active', c === chip));
      saveLocalConfig();
      renderStoryCanvas();
    });

    el('chkShowPartBadge')?.addEventListener('change', (e) => {
      state.showPartBadge = e.target.checked;
      saveLocalConfig();
      renderStoryCanvas();
    });
    el('chkShowLinkHint')?.addEventListener('change', (e) => {
      state.showLinkHint = e.target.checked;
      saveLocalConfig();
      renderStoryCanvas();
    });
    el('inpQuote')?.addEventListener('input', (e) => {
      state.quoteText = e.target.value;
      saveLocalConfig();
      renderStoryCanvas();
    });
    el('rngCardOffsetY')?.addEventListener('input', (e) => {
      state.cardOffsetY = parseInt(e.target.value, 10) || 0;
      renderStoryCanvas();
    });

    // Background Photo & sliders
    el('btnUploadBgPhoto')?.addEventListener('click', () => el('inpBgPhoto')?.click());
    el('inpBgPhoto')?.addEventListener('change', (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        const im = new Image();
        im.onload = () => {
          customBgImg = im;
          state.bgOffX = 0;
          state.bgOffY = 0;
          state.bgBlur = 0;
          if (el('rngBgBlur')) el('rngBgBlur').value = '0';
          if (el('lblBgBlur')) el('lblBgBlur').textContent = '0 px';
          renderStoryCanvas();
          showToast('Hintergrund-Foto geladen (auf Vorschau verschiebbar).');
        };
        im.src = r.result;
      };
      r.readAsDataURL(f);
      e.target.value = '';
    });

    el('btnClearPhoto')?.addEventListener('click', () => {
      customBgImg = null;
      state.bgOffX = 0;
      state.bgOffY = 0;
      state.bgBlur = 22;
      if (el('rngBgBlur')) el('rngBgBlur').value = '22';
      if (el('lblBgBlur')) el('lblBgBlur').textContent = '22 px';
      renderStoryCanvas();
    });

    el('btnResetPhotoPos')?.addEventListener('click', () => {
      state.bgOffX = 0;
      state.bgOffY = 0;
      state.bgZoom = 100;
      if (el('rngBgZoom')) el('rngBgZoom').value = '100';
      if (el('lblBgZoom')) el('lblBgZoom').textContent = '100%';
      renderStoryCanvas();
    });

    el('rngBgZoom')?.addEventListener('input', (e) => {
      state.bgZoom = parseInt(e.target.value, 10) || 100;
      if (el('lblBgZoom')) el('lblBgZoom').textContent = `${state.bgZoom}%`;
      renderStoryCanvas();
    });
    el('rngBgDim')?.addEventListener('input', (e) => {
      state.bgDim = parseInt(e.target.value, 10) || 58;
      if (el('lblBgDim')) el('lblBgDim').textContent = `${state.bgDim}%`;
      saveLocalConfig();
      renderStoryCanvas();
    });
    el('rngBgBlur')?.addEventListener('input', (e) => {
      state.bgBlur = parseInt(e.target.value, 10) || 0;
      if (el('lblBgBlur')) el('lblBgBlur').textContent = `${state.bgBlur} px`;
      saveLocalConfig();
      renderStoryCanvas();
    });

    // Canvas interactive gestures: 1-finger drag (Photo or Card Y with center snap), 2-finger pinch zoom, double-tap reset/full
    const zoomHud = el('podZoomHud');
    const snapYLine = el('podSnapY');
    let zoomHudTimer = null;
    const showPodZoomHud = (pct) => {
      if (!zoomHud) return;
      zoomHud.textContent = `${Math.round(pct)}%`;
      zoomHud.classList.add('visible');
      clearTimeout(zoomHudTimer);
      zoomHudTimer = setTimeout(() => zoomHud.classList.remove('visible'), 1000);
    };

    let podPinchDist = 0;
    let podPinchZoom = 100;
    let dragMode = 'bg';
    let lastPodTapTs = 0;
    let podMoved = false;
    let snappedCenterY = false;

    const startBgDrag = (clientX, clientY) => {
      isDraggingBg = true;
      podMoved = false;
      snappedCenterY = false;
      dragMode = customBgImg ? 'bg' : 'card';
      bgDragStart = { x: clientX, y: clientY, ox: state.bgOffX, oy: state.bgOffY, cy: state.cardOffsetY };
    };
    const moveBgDrag = (clientX, clientY) => {
      if (!isDraggingBg) return;
      if (Math.hypot(clientX - bgDragStart.x, clientY - bgDragStart.y) > 4) podMoved = true;
      const r = canvas.getBoundingClientRect();
      const s = STORY_W / Math.max(1, r.width);
      if (dragMode === 'bg') {
        state.bgOffX = bgDragStart.ox + (clientX - bgDragStart.x) * s;
        state.bgOffY = bgDragStart.oy + (clientY - bgDragStart.y) * s;
      } else {
        let ny = Math.max(-280, Math.min(280, Math.round(bgDragStart.cy + (clientY - bgDragStart.y) * s)));
        const hitCenter = Math.abs(ny) <= 12;
        if (hitCenter) {
          ny = 0;
          if (!snappedCenterY) triggerHaptic(8);
        }
        snappedCenterY = hitCenter;
        if (snapYLine) snapYLine.classList.toggle('active', hitCenter);
        state.cardOffsetY = ny;
        if (el('rngCardOffsetY')) el('rngCardOffsetY').value = String(ny);
      }
      renderStoryCanvas();
    };
    const endBgDrag = () => {
      isDraggingBg = false;
      if (snapYLine) snapYLine.classList.remove('active');
    };

    canvas.addEventListener('mousedown', (e) => startBgDrag(e.clientX, e.clientY));
    window.addEventListener('mousemove', (e) => moveBgDrag(e.clientX, e.clientY));
    window.addEventListener('mouseup', endBgDrag);

    canvas.addEventListener('touchstart', (e) => {
      if (e.touches.length === 2) {
        isDraggingBg = false;
        podPinchDist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        podPinchZoom = state.bgZoom || 100;
        return;
      }
      if (e.touches[0]) startBgDrag(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    window.addEventListener('touchmove', (e) => {
      if (e.touches.length === 2 && podPinchDist > 0) {
        const d = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        state.bgZoom = Math.max(80, Math.min(220, Math.round(podPinchZoom * (d / podPinchDist))));
        if (el('rngBgZoom')) el('rngBgZoom').value = String(state.bgZoom);
        if (el('lblBgZoom')) el('lblBgZoom').textContent = `${state.bgZoom}%`;
        showPodZoomHud(state.bgZoom);
        renderStoryCanvas();
        return;
      }
      if (isDraggingBg && e.touches[0]) moveBgDrag(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    window.addEventListener('touchend', (e) => {
      if (e.touches.length < 2) podPinchDist = 0;
      const wasTap = isDraggingBg && !podMoved && e.touches.length === 0;
      endBgDrag();
      if (wasTap && window.innerWidth <= 820) {
        const now = Date.now();
        if (now - lastPodTapTs < 300) {
          triggerHaptic(10);
          document.body.classList.toggle('mob-full-preview');
          lastPodTapTs = 0;
        } else {
          lastPodTapTs = now;
        }
      }
    });

    el('btnToggleSafezone')?.addEventListener('click', () => {
      el('safezoneOverlay')?.classList.toggle('visible');
    });

    // Link Sticker copy buttons
    el('btnCopyAutoLink')?.addEventListener('click', () => {
      const u = new URL('podcast_latest.html?instant=1', window.location.href).href;
      navigator.clipboard?.writeText(u).then(() => showToast('Auto-Link kopiert (führt immer zur neusten Folge).'));
    });
    el('btnCopySpotifyLink')?.addEventListener('click', () => {
      navigator.clipboard?.writeText(SPOTIFY_SHOW_URL).then(() => showToast('Spotify-Show-Link kopiert.'));
    });
    el('btnCopyAppleLink')?.addEventListener('click', () => {
      const u = currentEp().linkUrl || APPLE_SHOW_URL;
      navigator.clipboard?.writeText(u).then(() => showToast('Apple Podcasts Episoden-Link kopiert.'));
    });

    // Worker setup modal & save
    el('btnOpenProxyModal')?.addEventListener('click', () => { el('proxySetupModal')?.classList.add('open'); syncHigModalOpenState(); });
    el('btnAudioStatus')?.addEventListener('click', () => { el('proxySetupModal')?.classList.add('open'); syncHigModalOpenState(); });
    el('btnCloseProxyModal')?.addEventListener('click', () => { el('proxySetupModal')?.classList.remove('open'); syncHigModalOpenState(); });
    el('btnCloseAndApplyWorker')?.addEventListener('click', () => {
      el('proxySetupModal')?.classList.remove('open');
      syncHigModalOpenState();
      if (window.innerWidth <= 820) switchMobView('style');
      el('inpWorkerUrl')?.focus();
    });
    el('btnCopyWorkerCode')?.addEventListener('click', () => {
      navigator.clipboard?.writeText(WORKER_SNIPPET).then(() => showToast('Worker-Code kopiert!'));
    });

    el('btnSaveWorkerUrl')?.addEventListener('click', () => {
      state.workerUrl = cleanWorkerBase(el('inpWorkerUrl')?.value || '');
      saveLocalConfig();
      pushCloudWorkerUrl();
      bindAudioForCurrentEpisode();
    });

    el('btnTestWorkerUrl')?.addEventListener('click', async () => {
      state.workerUrl = cleanWorkerBase(el('inpWorkerUrl')?.value || '');
      const base = state.workerUrl;
      if (!base) {
        showToast('Bitte zuerst eine *.workers.dev URL eintragen.');
        return;
      }
      try {
        const testUrl = `${base}/?url=${encodeURIComponent(currentEp().audioUrl)}`;
        const r = await fetch(testUrl, { method: 'GET', headers: { Range: 'bytes=0-64' } });
        const acao = r.headers.get('Access-Control-Allow-Origin');
        if (r.ok || r.status === 206) {
          updateAudioStatusUi('cors_ok');
          saveLocalConfig();
          bindAudioForCurrentEpisode();
          showToast(`Verbindung OK (HTTP ${r.status}${acao ? ' · CORS aktiv' : ''})`);
        } else {
          showToast(`Worker antwortet mit HTTP ${r.status}`);
        }
      } catch (err) {
        showToast('Worker-Test fehlgeschlagen – URL prüfen.');
      }
    });

    // Export modal close & iOS share
    const closeExportModal = () => {
      el('exportResultModal')?.classList.remove('open');
      syncHigModalOpenState();
      try { el('exportPreviewVideo')?.pause(); } catch (_) {}
    };
    el('btnCloseExportModal')?.addEventListener('click', closeExportModal);
    el('exportResultModal')?.addEventListener('click', (e) => {
      if (e.target === el('exportResultModal')) closeExportModal();
    });
    el('proxySetupModal')?.addEventListener('click', (e) => {
      if (e.target === el('proxySetupModal')) {
        el('proxySetupModal')?.classList.remove('open');
        syncHigModalOpenState();
      }
    });

    el('btnShareExportFile')?.addEventListener('click', async () => {
      if (!state.lastExportBlob) return;
      try {
        const file = new File([state.lastExportBlob], state.lastExportName, { type: state.lastExportBlob.type });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], title: 'Respawn Radio Story' });
          return;
        }
      } catch (e) {
        if (e && e.name === 'AbortError') return;
      }
      triggerDownload(state.lastExportBlob, state.lastExportName);
    });

    // Mobile tabs, sliding pill, horizontal swipe & interactive modal drag-dismiss
    let curMobView = 'clip';
    function switchMobView(view) {
      const prev = curMobView;
      curMobView = view;
      triggerHaptic(7);
      document.body.classList.remove('mob-stage', 'mob-clip', 'mob-style', 'mob-full-preview');
      document.body.classList.add(`mob-${view}`);
      document.querySelectorAll('#mobileTabs button').forEach(b => b.classList.toggle('active', b.dataset.view === view));
      const fullBtn = el('btnToggleFullPreview');
      if (fullBtn) fullBtn.innerHTML = '<i class="fa-solid fa-expand"></i> Groß';

      const leftP = document.querySelector('.panel-left');
      const rightP = document.querySelector('.panel-right');
      [leftP, rightP].forEach(p => p?.classList.remove('hig-enter-left', 'hig-enter-right'));
      if (prev !== view) {
        if (view === 'style' && rightP) rightP.classList.add('hig-enter-right');
        if (view === 'clip' && leftP) leftP.classList.add('hig-enter-left');
      }
      requestAnimationFrame(syncPodSegThumb);
    }

    el('mobileTabs')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-view]');
      if (btn) switchMobView(btn.dataset.view);
    });
    el('btnMobStyleDrawer')?.addEventListener('click', () => {
      document.body.classList.toggle('mob-style');
    });

    // Horizontal swipe between "Folge & Clip" and "Look, Blur & Foto"
    const wsEl = document.querySelector('.workspace');
    if (wsEl) {
      let swX = null;
      let swY = null;
      wsEl.addEventListener('touchstart', (e) => {
        if (window.innerWidth > 820 || e.touches.length !== 1) { swX = null; return; }
        if (e.target.closest('input, textarea, select, canvas, .timeline-track')) { swX = null; return; }
        swX = e.touches[0].clientX;
        swY = e.touches[0].clientY;
      }, { passive: true });
      wsEl.addEventListener('touchend', (e) => {
        if (swX === null || window.innerWidth > 820) return;
        const dx = (e.changedTouches?.[0]?.clientX ?? swX) - swX;
        const dy = (e.changedTouches?.[0]?.clientY ?? swY) - swY;
        swX = null;
        if (Math.abs(dx) > 72 && Math.abs(dx) > Math.abs(dy) * 1.65) {
          if (dx < 0 && curMobView === 'clip') switchMobView('style');
          if (dx > 0 && curMobView === 'style') switchMobView('clip');
        }
      });
    }

    // Swipe-down-to-dismiss for iOS modal sheets
    [
      { id: 'proxySetupModal', close: () => { el('proxySetupModal')?.classList.remove('open'); syncHigModalOpenState(); } },
      { id: 'exportResultModal', close: closeExportModal }
    ].forEach(({ id, close }) => {
      const bd = el(id);
      const box = bd?.querySelector('.modal-box');
      if (!bd || !box) return;
      let mY = null;
      let mDy = 0;
      box.addEventListener('touchstart', (e) => {
        if (window.innerWidth > 820 || e.target.closest('button, input, textarea, video, a, pre')) { mY = null; return; }
        mY = e.touches[0]?.clientY ?? null;
        mDy = 0;
        box.style.transition = 'none';
      }, { passive: true });
      box.addEventListener('touchmove', (e) => {
        if (mY === null || !e.touches[0]) return;
        mDy = Math.max(0, e.touches[0].clientY - mY);
        if (mDy > 4) box.style.transform = `translateY(${mDy}px)`;
      }, { passive: true });
      box.addEventListener('touchend', () => {
        if (mY === null) return;
        box.style.transition = '';
        if (mDy > 90) {
          triggerHaptic(10);
          close();
        }
        box.style.transform = '';
        mY = null;
        mDy = 0;
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        el('proxySetupModal')?.classList.remove('open');
        closeExportModal();
      }
    });
    window.addEventListener('resize', () => requestAnimationFrame(syncPodSegThumb));
    requestAnimationFrame(syncPodSegThumb);
  }

  function applyConfigToUi() {
    if (el('inpWorkerUrl')) el('inpWorkerUrl').value = state.workerUrl;
    if (el('inpQuote')) el('inpQuote').value = state.quoteText;
    if (el('chkShowPartBadge')) el('chkShowPartBadge').checked = state.showPartBadge;
    if (el('chkShowLinkHint')) el('chkShowLinkHint').checked = state.showLinkHint;
    if (el('rngBgDim')) el('rngBgDim').value = String(state.bgDim);
    if (el('lblBgDim')) el('lblBgDim').textContent = `${state.bgDim}%`;
    if (el('rngBgBlur')) el('rngBgBlur').value = String(state.bgBlur);
    if (el('lblBgBlur')) el('lblBgBlur').textContent = `${state.bgBlur} px`;
    document.querySelectorAll('#layoutChips .chip').forEach(c => c.classList.toggle('active', c.dataset.layout === state.layout));
    document.querySelectorAll('#durChips .chip').forEach(c => c.classList.toggle('active', Number(c.dataset.dur) === state.clipDur));
    if (el('workerCodePreview')) el('workerCodePreview').textContent = WORKER_SNIPPET;
  }

  // --- INIT ---
  function init() {
    loadLocalConfig();
    applyConfigToUi();
    bindEvents();
    populateEpisodeSelect();
    applySelectedEpisode();
    pullCloudWorkerUrl();
    loadEpisodesFeed();
    requestAnimationFrame(tickFrame);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => renderStoryCanvas());
    }
  }

  window.__podcastToStories = {
    getState: () => ({ ...state, epCount: state.episodes.length }),
    setClipStart,
    renderStoryCanvas,
  };

  init();
})();
