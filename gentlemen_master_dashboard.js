// DOPPEL XP · Master-Dashboard & Start-Center Logik
(function () {
  const HUB_BASE = 'http://127.0.0.1:8790';
  const GH_PAGES_BASE = 'https://christophriemer93-stack.github.io/doppelxpstreamoverlay/';
  const NOTES_KEY = 'dxp_master_notes';

  const SERVICE_FALLBACK = [
    { id: 'obs-studio', name: 'OBS Studio', category: 'core', port: 4455, description: 'OBS WebSocket v5 – Basis für Audiomixer & Multi-Cam', canStart: true, canStop: false },
    { id: 'obs-mixer', name: 'OBS Audiomixer Mobil', category: 'audio', port: 8787, description: 'Handy-Mischpult im LAN (Soft-Fades & VU-Meter)', openUrl: 'http://127.0.0.1:8787/', canStart: true, canStop: true },
    { id: 'kitchen-multicam', name: 'Kitchen Multi-Cam Studio', category: 'audio', port: 8788, description: 'iPhone + iPad WebRTC Koch-Regie & OBS-Einbau', openUrl: 'http://127.0.0.1:8788/', cloudUrl: 'https://kitchen-cam.d0ppelxp.workers.dev/', canStart: true, canStop: true },
    { id: 'ytmd-adblock', name: 'YouTube Music Desktop + Adblock', category: 'audio', port: 9333, description: 'Startet YouTube Music Desktop werbefrei per CDP', canStart: true, canStop: true },
    { id: 'music-bridge', name: 'Gentlemen Music Bridge', category: 'audio', port: 8974, description: 'WebNowPlaying Chrome-Bridge (:8974) für das Song-Overlay', canStart: true, canStop: true },
    { id: 'wardogs', name: 'WARDOGS Map & Score Bridge', category: 'game', port: 8118, description: 'Screen-Scanner & Minimap-Abdeckung (:8118)', openUrl: 'http://127.0.0.1:8118/gentlemen_wardogs.html', obsUrl: 'http://127.0.0.1:8118/gentlemen_wardogs.html?obs=1', canStart: true, canStop: true },
    { id: 'poe2', name: 'Path of Exile 2 Bridge', category: 'game', port: 8116, description: 'Client.txt Live-HUD Server (:8116)', openUrl: 'http://127.0.0.1:8116/gentlemen_poe2.html', obsUrl: 'http://127.0.0.1:8116/gentlemen_poe2.html?obs=1', canStart: true, canStop: true },
    { id: 'hearthstone', name: 'Hearthstone Battlegrounds Bridge', category: 'game', port: 8114, description: 'Power.log Schlachtfeld Tracker (:8114)', openUrl: 'http://127.0.0.1:8114/gentlemen_battlegrounds.html', obsUrl: 'http://127.0.0.1:8114/gentlemen_battlegrounds.html?obs=1', canStart: true, canStop: true },
    { id: 'warthunder', name: 'War Thunder Telemetry Bridge', category: 'game', port: 8112, description: 'Panzer Live-Telemetrie (:8112 -> :8111)', openUrl: 'http://127.0.0.1:8112/gentlemen_warthunder.html', obsUrl: 'http://127.0.0.1:8112/gentlemen_warthunder.html?obs=1', canStart: true, canStop: true },
    { id: 'darts', name: 'Gentlemen Darts Server', category: 'game', port: 8080, description: 'Darts Handy-Regie & OBS-Anzeige (:8080)', openUrl: 'http://127.0.0.1:8080/darts_controller.html', obsUrl: 'http://127.0.0.1:8080/darts_overlay.html', canStart: true, canStop: true },
    { id: 'gta-artwork', name: 'Vice / GTA Artwork Generator', category: 'studio', port: 8789, description: 'Lokaler Wrangler KI-Artwork Server (:8789)', openUrl: 'http://127.0.0.1:8789/', canStart: true, canStop: true },
  ];

  const CATEGORIES = [
    { id: 'all', label: 'Alle Tools', icon: '✦' },
    { id: 'cloud', label: 'Cloud & Live-Tools', icon: '☁️', sub: 'Cloudflare Workers, Live-Steuerung & Automatisierung im Salon' },
    { id: 'studios', label: 'Creator-Studios', icon: '👑', sub: 'Content, YouTube SEO, VOD-Schnitt, Podcast-Clips & Monetarisierung' },
    { id: 'se', label: 'StreamElements', icon: '⚡', sub: 'Custom Widgets inkl. 7TV v3 Chat Edel, Alerts, PoE2 Bottom-HUD & Reaction' },
    { id: 'obs', label: 'OBS Overlays & Szenen', icon: '🎬', sub: '1920×1080 Browser-Quellen, Stinger Transition, Kochen, Darts & Banner' },
    { id: 'games', label: 'Game HUDs & Bridges', icon: '🎮', sub: 'Spezial-HUDs für WARDOGS, Path of Exile 2, Hearthstone & War Thunder' },
    { id: 'vertical', label: 'Vertikal (9:16)', icon: '📱', sub: 'Alle Hochkant-Szenen für Aitum Vertical, TikTok Live & Shorts' },
    { id: 'community', label: 'Community, Games & 3D', icon: '🎲', sub: 'Interaktive Chat-Spiele, Showcases, Ledger & Chris 3D-Avatar' },
    { id: 'brand', label: 'Branding, Plan & Deck', icon: '🎨', sub: 'Wochen-Streampläne, Emotes, Sub-Badges, Banner, Stream Deck & Discord' },
  ];

  const TOOLS = [
    // CLOUD & LIVE TOOLS
    {
      id: 'gazette', cat: 'cloud', badge: 'NEU', env: 'WEB APP', flagship: true,
      icon: '📰', name: 'The Gentlemen Gazette',
      desc: 'Sonntags-Ausgabe & Community-Generator inkl. YouTube-Video-Import (@d0ppelxp), Respawn-Radio-Sync, Streamplan-Import & HD-Export.',
      href: 'gentlemen_gazette.html', primaryText: '📰 Gazette öffnen',
      keywords: 'zeitung sonntag news youtube sync rss png export',
    },
    {
      id: 'kitchen-cam', cat: 'cloud', badge: 'NEU', env: 'CLOUD + LOKAL', flagship: true, serviceId: 'kitchen-multicam',
      icon: '🍳', name: 'Gentlemen Kitchen Multi-Cam Studio',
      desc: 'iPhone + iPad LAN-WebRTC Regie für Koch-Streams mit schaltbaren Zoom-Stufen, Kabel-Audio & 1-Klick OBS-Szenen-Einbau („Kochen“).',
      href: 'https://kitchen-cam.d0ppelxp.workers.dev/', external: true, primaryText: '☁️ Cloud-Studio öffnen',
      secondary: [{ text: '🏠 Lokal (:8788)', href: 'http://127.0.0.1:8788/', external: true }],
      keywords: 'kochen kamera iphone ipad webrtc zoom wavelink cable obs',
    },
    {
      id: 'obs-mixer-tool', cat: 'cloud', badge: 'NEU', env: 'LOKAL-WEB (:8787)', flagship: true, serviceId: 'obs-mixer',
      icon: '🎚️', name: 'OBS Audiomixer (Mobil)',
      desc: 'Handy-Mischpult im British-Racing-Green-Look für OBS WebSocket v5: weiches Mute-Fading, VU-Meter & frei wählbare Kanäle.',
      href: 'http://127.0.0.1:8787/', external: true, primaryText: '🎚️ Mixer öffnen',
      keywords: 'audio mixer fader mute lautstaerke handy obs websocket 8787',
    },
    {
      id: 'streamplan-pwa', cat: 'cloud', badge: 'AKTUALISIERT', env: 'CLOUD PWA', flagship: true,
      icon: '📅', name: 'Wochen-Streamplan PWA (Cloud)',
      desc: 'Installierbare Handy-/Desktop-PWA auf d0ppelxp.workers.dev: Salon-Themes, automatische Twitch-Cover & direkter Gazette-Sync.',
      href: 'https://doppelxp-streamplan.d0ppelxp.workers.dev/', external: true, primaryText: '☁️ PWA öffnen',
      obsCopy: 'gentlemen_streamplan_overlay.html?obs=1',
      secondary: [
        { text: 'GitHub-Version', href: 'index.html' },
        { text: '🗞️ 9:19 OBS-Overlay', href: 'gentlemen_streamplan_overlay.html' },
      ],
      keywords: 'streamplan wochenplan pwa workers sendeplan 9:16 16:9 mp4 obs gazette',
    },
    {
      id: 'respawn-stories', cat: 'cloud', env: 'CLOUD + WEB', flagship: true,
      icon: '🎧', name: 'Respawn Radio · To Stories Studio',
      desc: 'Lädt Folgen über respawn-podcast-proxy aus RSS/Apple Podcasts und exportiert exakte 15s-Momente als 9:16 Video mit Ton.',
      href: 'https://respawn-stories.d0ppelxp.workers.dev/', external: true, primaryText: '☁️ Stories Worker',
      secondary: [{ text: 'Lokal-Datei', href: 'gentlemen_podcast_stories.html' }],
      keywords: 'podcast respawn radio stories rss apple mp4 15s reels',
    },
    {
      id: 'spotify-hub', cat: 'cloud', env: 'BIO-LINK',
      icon: '🟢', name: 'Spotify Deep-Link & Aktuelle Folge',
      desc: 'Bio-Landingpage zur direkten Öffnung in der Spotify-App plus 1-Klick-Weiterleitung zur allerneuesten Respawn-Radio-Episode.',
      href: 'gentlemen_podcast_hub.html', primaryText: '🟢 Bio-Hub öffnen',
      secondary: [{ text: 'Neueste Folge', href: 'podcast_latest.html' }],
      keywords: 'spotify deep link bio hub podcast latest redirect',
    },

    // CREATOR STUDIOS
    {
      id: 'thumb-studio', cat: 'studios', env: 'YOUTUBE & KI', flagship: true,
      icon: '🖼️', name: 'Thumbnail- & YouTube-SEO-Studio Pro',
      desc: 'Lokaler KI-Hintergrund-Entferner, Webcam, Gesichter-Tresor, Video-Frame-Grabber & 500-Zeichen YouTube-Tags/Titel.',
      href: 'gentlemen_thumbnail_studio.html', primaryText: '🖼️ Thumbnail-Studio',
      secondary: [{ text: 'YT-Massen-Updater (CLI)', infoModal: 'yt-updater' }],
      keywords: 'thumbnail youtube seo ki freisteller tags uploader massen updater',
    },
    {
      id: 'podcast-clips', cat: 'studios', env: 'SHORTS & REELS', flagship: true,
      icon: '🎙️', name: 'Podcast-Clip, Shorts & Audiogramm-Studio',
      desc: 'Findet automatisch die lautesten Lacher/Highlights und rendert fertige 9:16 Videos mit pulsierenden Max-&-Chris-Avataren.',
      href: 'gentlemen_podcast_growth_studio.html', primaryText: '🎙️ Clip-Studio öffnen',
      keywords: 'podcast shorts audiogramm waveform max chris untertitel',
    },
    {
      id: 'vod-cockpit', cat: 'studios', env: 'TIMELINE · FFmpeg', flagship: true,
      icon: '✂️', name: 'VOD-Studio Pro & Stream-Cockpit',
      desc: 'Timeline, Trim In/Out, Buzzer-Kapitel, 30-Min-Batch-Splitter, YouTube-Upload-Deck & Live-Ankündigungs-Generator.',
      href: 'gentlemen_stream_cockpit.html#vod', primaryText: '✂️ VOD-Studio öffnen',
      secondary: [{ text: 'Live-Story', href: 'gentlemen_stream_cockpit.html#view-pre' }],
      keywords: 'vod splitter ffmpeg bat youtube upload story ankündigung buzzer',
    },
    {
      id: 'viral-dist', cat: 'studios', env: 'CROSS-POSTING',
      icon: '🚀', name: 'Viral-Verteiler & Cross-Posting Zentrale',
      desc: 'Fertige Vorlagen für Reddit, X/Threads, TikTok, Instagram Reels, WhatsApp & 5-Tage-Clip-Plan.',
      href: 'gentlemen_viral_distributor.html', primaryText: '🚀 Verteiler öffnen',
      keywords: 'viral reddit x threads tiktok reels whatsapp social',
    },
    {
      id: 'story-studio', cat: 'studios', env: '1080×1920',
      icon: '📸', name: 'Minimal Instagram Story Studio',
      desc: '9:16 Editorial-Generator mit frei zoombarem Hintergrundfoto, IG-Safe-Zone-Overlay & Live-Podcast-Sync.',
      href: 'gentlemen_story_generator.html', primaryText: '📸 Story-Studio öffnen',
      keywords: 'instagram story safe zone typografie hintergrund',
    },
    {
      id: 'monthly-wrap', cat: 'studios', env: '5 SLIDES · VIDEO',
      icon: '🎞️', name: 'Monatsrückblick Studio',
      desc: 'Monatlicher 5-Slide Rückblick (4:5 Feed, 9:16 Reel, 1:1) mit Twitch-, YouTube- & Podcast-Statistiken als JPG oder MP4.',
      href: 'gentlemen_monthly_wrap.html', primaryText: '🎞️ Rückblick öffnen',
      keywords: 'monat rückblick wrap reel slides stats',
    },
    {
      id: 'mediakit', cat: 'studios', env: 'SPONSOREN',
      icon: '💼', name: 'Sponsoren-, Media-Kit & Pitch-Studio',
      desc: '16:9 Media-Kit im Gentlemen-Design (PNG/PDF) + fertige Pitch-Mails & Instagram-DMs für Gaming-, Food- & Tech-Marken.',
      href: 'gentlemen_sponsor_mediakit.html', primaryText: '💼 Media-Kit öffnen',
      keywords: 'sponsor mediakit pitch pdf mail kooperation',
    },
    {
      id: 'gta-artwork', cat: 'studios', badge: 'NEU', env: 'LOKAL WORKER (:8789)', serviceId: 'gta-artwork',
      icon: '🌴', name: 'Vice / GTA Artwork Generator',
      desc: 'Verwandelt Fotos per Workers AI oder OpenAI gpt-image-1 in stilisierte Open-World-Poster im Sonnenuntergangs-Look.',
      href: 'http://127.0.0.1:8789/', external: true, primaryText: '🌴 Generator öffnen (:8789)',
      keywords: 'gta artwork vice city poster ai bild generator wrangler',
    },

    // STREAMELEMENTS WIDGETS
    {
      id: 'chat-edel', cat: 'se', badge: '7TV UPDATE', env: 'SE CUSTOM WIDGET', flagship: true,
      icon: '💬', name: 'Chat Edel · 7TV v3, BTTV, FFZ & Twitch',
      desc: 'Dein Haupt-Chat-Overlay mit vollständiger 7TV v3 Integration (Channel + Global + Zero-Width Stacking, 34px Emotes, 7 Zeilen).',
      href: 'gentlemen_chat.html?preview=1', primaryText: '💬 Vorschau testen',
      obsCopy: 'gentlemen_chat.html',
      secondary: [
        { text: 'HTML', href: 'streamelements_chat_edel/1_HTML.html' },
        { text: 'CSS', href: 'streamelements_chat_edel/2_CSS.css' },
        { text: 'JS', href: 'streamelements_chat_edel/3_JS.js' },
      ],
      keywords: 'chat edel 7tv bttv ffz twitch emotes zero width streamelements',
    },
    {
      id: 'chat-monitor', cat: 'se', env: 'REGIE MONITOR',
      icon: '🖥️', name: 'Salon Chat Monitor (Moderator / Zweitmonitor)',
      desc: 'Großes, gut lesbares Chat-Monitor-Fenster für Stream-Moderation und Regie ohne kleines Overlay-Layout.',
      href: 'gentlemen_chat_monitor.html', primaryText: '🖥️ Monitor öffnen',
      obsCopy: 'gentlemen_chat_monitor.html',
      keywords: 'chat monitor mod dashboard lesen groß',
    },
    {
      id: 'se-poe2-hud', cat: 'se', badge: 'NEU', env: 'SE BOTTOM HUD', flagship: true,
      icon: '🔥', name: 'Path of Exile 2 · StreamElements Bottom-HUD',
      desc: 'Kompaktes Bottom-HUD als StreamElements Custom Widget (Ordner streamelements_poe2_hud) für PoE 2 Streams.',
      href: 'gentlemen_se_poe2_hud.html', primaryText: '🔥 PoE2 SE-Studio',
      obsCopy: 'gentlemen_se_poe2_hud.html',
      secondary: [{ text: 'SE HTML', href: 'streamelements_poe2_hud/1_HTML.html' }],
      keywords: 'poe2 path of exile streamelements bottom hud widget',
    },
    {
      id: 'se-cam-frame', cat: 'se', env: 'CAM RAHMEN',
      icon: '🪞', name: 'Cam-Rahmen (StreamElements + Klassik)',
      desc: 'Edler Gold-/Salon-Kamerarahmen einmal als anpassbares StreamElements Custom Widget und als klassische 1920×1080 Browserquelle.',
      href: 'gentlemen_se_cam_frame.html', primaryText: '🪞 SE Cam-Rahmen',
      obsCopy: 'gentlemen_se_cam_frame.html',
      secondary: [{ text: 'Klassik', href: 'gentlemen_camera_frame.html' }],
      keywords: 'cam rahmen frame webcam streamelements border',
    },
    {
      id: 'reaction-widget', cat: 'se', env: 'REACTION + SE',
      icon: '🍿', name: 'Reaction & Cinema Overlay (+ SE Widget)',
      desc: '100% Fullscreen-PIP und 80% Split-Studio plus StreamElements-Emulator für automatische Cam-/Chat-Anordnung.',
      href: 'reaction_cinema_overlay.html', primaryText: '🍿 Reaction-Overlay',
      obsCopy: 'reaction_cinema_overlay.html',
      secondary: [{ text: '⚡ SE-Emulator', href: 'streamelements_reaction_widget/test_se_emulator.html' }],
      keywords: 'reaction kino cinema split pip streamelements',
    },
    {
      id: 'se-alerts-pack', cat: 'se', env: 'ALERTS & ZIELE',
      icon: '🔔', name: 'Salon Alerts, First Chat, Labels & Goals',
      desc: 'Sammlung aller Event-Widgets: Benachrichtigungen, Erst-Nachricht-Begrüßung, Recent Labels, Follower-/Sub-Ziele, Hype-Train & Shoutout.',
      href: 'gentlemen_alerts.html', primaryText: '🔔 Alerts',
      obsCopy: 'gentlemen_alerts.html',
      secondary: [
        { text: 'First Chat', href: 'gentlemen_first_chat.html' },
        { text: 'Labels', href: 'gentlemen_labels.html' },
        { text: 'Goal', href: 'gentlemen_goal.html' },
        { text: 'HypeTrain', href: 'gentlemen_hypetrain_rain.html' },
        { text: 'Shoutout', href: 'gentlemen_shoutout.html?channel=d0ppelxp' },
      ],
      keywords: 'alerts follow sub first chat labels goal hypetrain shoutout',
    },

    // OBS OVERLAYS & SZENEN
    {
      id: 'mini-gazette-plan', cat: 'obs', badge: 'NEU', env: 'OBS 9:19 · LIVE SYNC', flagship: true,
      icon: '🗞️', name: '9:19 Mini-Gazette · Streamplan Overlay',
      desc: 'Fährt beim Einblenden in OBS von rechts ins Bild (9:19 Format) und zieht sich bei jeder Aktualisierung sofort den aktuellen Wochenplan aus der Cloud.',
      href: 'gentlemen_streamplan_overlay.html', primaryText: '🗞️ Vorschau & Test',
      obsCopy: 'gentlemen_streamplan_overlay.html?obs=1',
      secondary: [
        { text: '🌙 Manor Dark (OBS)', href: 'gentlemen_streamplan_overlay.html?obs=1&theme=dark' },
        { text: '📋 Demo-Woche', href: 'gentlemen_streamplan_overlay.html?demo=1' },
      ],
      keywords: 'streamplan mini gazette obs overlay 9:19 wochenplan sync live rechts',
    },
    {
      id: 'clip-queue', cat: 'obs', env: 'OBS + ZUSCHAUER', flagship: true,
      icon: '🎞️', name: 'Salon Cinema Clip Queue',
      desc: 'Offene Zuschauer-Einreichung für Reels, TikToks & Twitch Clips plus 1920×1080 OBS-Bühne mit exaktem 16:9 Webcam-Fenster.',
      href: 'gentlemen_clip_queue.html', primaryText: '🎞️ OBS & Regie',
      obsCopy: 'gentlemen_clip_queue.html?obs=1',
      secondary: [{ text: '📥 Zuschauer-Einwurf', href: 'gentlemen_clip_submit.html' }],
      keywords: 'clips queue reels tiktok submission einwurf',
    },
    {
      id: 'stinger-transition', cat: 'obs', badge: 'NEU', env: 'STINGER WEBM',
      icon: '🎬', name: 'OBS Salon Stinger Transition (60 fps)',
      desc: 'Animierter Szenenwechsel mit DoppelXP-Wappen in WebM VP9 + Alpha (2,00 s · OBS Übergangspunkt 1000 ms).',
      href: 'gentlemen_transition_preview.html', primaryText: '▶ Vorschau & Download',
      secondary: [{ text: 'WebM Datei', href: 'doppelxp_transition.webm' }],
      keywords: 'stinger transition blende weiche szenenwechsel webm',
    },
    {
      id: 'scene-screens', cat: 'obs', badge: 'AKTUALISIERT', env: '1920×1080 SZENEN',
      icon: '🕰️', name: 'Starting Soon, BRB & Stream End Screen',
      desc: 'Vollbild-Szenen im Salon-Stil mit Timer, Ticker und Social-Daten für Streamstart, kurze Pause (BRB) und Feierabend-Outro.',
      href: 'gentlemen_starting_soon.html', primaryText: '⏳ Starting Soon',
      obsCopy: 'gentlemen_starting_soon.html',
      secondary: [
        { text: '🥃 BRB', href: 'gentlemen_brb.html' },
        { text: '🏁 End Screen', href: 'gentlemen_end_screen.html' },
      ],
      keywords: 'starting soon brb be right back end screen outro pause',
    },
    {
      id: 'cooking-pack', cat: 'obs', env: 'KOCH-STREAM',
      icon: '🥩', name: 'Koch-Show Overlay & Handy-Regie',
      desc: 'Rezept-Einblendung, Timer, Kamera-Fokus und Fernbedienung speziell für The Estate Kitchen Streams.',
      href: 'streamelements_cooking_overlay.html', primaryText: '🥩 Koch-Overlay',
      obsCopy: 'streamelements_cooking_overlay.html',
      secondary: [
        { text: '🎛️ Regie', href: 'cooking_controller.html' },
        { text: '📱 Connect', href: 'connect_phone.html' },
      ],
      keywords: 'kochen cooking rezept timer regie kitchen',
    },
    {
      id: 'darts-pack', cat: 'obs', env: 'SERVER (:8080)', serviceId: 'darts',
      icon: '🎯', name: 'Darts-Turnier Overlay & Controller',
      desc: '501 Darts Scoreboard für OBS (:8080) inklusive Smartphone-Touch-Eingabe und lokaler Teststation.',
      href: 'darts_overlay.html', primaryText: '🎯 Overlay',
      obsCopy: 'http://127.0.0.1:8080/darts_overlay.html',
      secondary: [
        { text: '📱 Controller', href: 'darts_controller.html' },
        { text: 'Test', href: 'darts_teststation.html' },
      ],
      keywords: 'darts 501 scoreboard controller server 8080',
    },
    {
      id: 'music-spotify', cat: 'obs', badge: 'AKTUALISIERT', env: 'AUDIO & ADBLOCK', serviceId: 'ytmd-adblock',
      icon: '🎵', name: 'Musik-Anzeige, Spotify-Card & YTMD Adblock',
      desc: 'Now-Playing Overlays für YouTube Music & Spotify plus der neue DevTools-Adblocker für YouTube Music Desktop.',
      href: 'gentlemen_music.html', primaryText: '🎵 Music-Overlay',
      obsCopy: 'gentlemen_music.html',
      secondary: [
        { text: '💚 Spotify Overlay', href: 'gentlemen_spotify.html' },
        { text: '🛡 YTMD Adblock', infoModal: 'ytmd' },
      ],
      keywords: 'musik music spotify song ytmd adblock werbung 8974 9863 9333',
    },
    {
      id: 'banners-poll', cat: 'obs', env: 'EINBLENDUNGEN',
      icon: '🏷️', name: 'Werbebanner, Game-/Podcast-Banner & Cam-Poll',
      desc: 'Rotierende Bauchbinden & Sponsoren-Slots für Discord/Podcast/Game sowie abstimmbares Kamera-Fokus-Poll-Widget.',
      href: 'gentlemen_ad_banner.html', primaryText: '🏷️ Ad-Banner',
      obsCopy: 'gentlemen_ad_banner.html',
      secondary: [
        { text: 'Game', href: 'gentlemen_game_banner.html' },
        { text: 'Podcast', href: 'gentlemen_podcast_banner.html' },
        { text: 'Cam-Poll', href: 'gentlemen_cam_poll.html' },
      ],
      keywords: 'banner bauchbinde werbung poll umfrage',
    },
    {
      id: 'wow-forever', cat: 'obs', env: 'MMO SZENE',
      icon: '⚔️', name: 'World of Warcraft Forever Overlay',
      desc: 'Maßgeschneidertes WoW-Szenen-Overlay mit Pergament-Rahmen und abgestimmten UI-Ausschnitten.',
      href: 'gentlemen_wow_forever.html', primaryText: '⚔️ WoW-Overlay',
      obsCopy: 'gentlemen_wow_forever.html',
      keywords: 'wow world of warcraft mmo overlay',
    },

    // GAME HUDS & BRIDGES
    {
      id: 'wardogs-hud', cat: 'games', badge: 'NEU', env: 'OCR BRIDGE (:8118)', flagship: true, serviceId: 'wardogs',
      icon: '🪖', name: 'WARDOGS Map-Cover & Score HUD',
      desc: 'Deckt die Minimap sauber ab (4:3 Cam) und liest Fraktions-Punktestände live per OCR aus dem Spielbild.',
      href: 'gentlemen_wardogs.html', primaryText: '🪖 WARDOGS HUD',
      obsCopy: 'http://127.0.0.1:8118/gentlemen_wardogs.html?obs=1',
      keywords: 'wardogs minimap cover ocr bridge 8118 punktestand',
    },
    {
      id: 'poe2-hud', cat: 'games', env: 'CLIENT.TXT (:8116)', flagship: true, serviceId: 'poe2',
      icon: '🔥', name: 'Path of Exile 2 Live-Overlay',
      desc: '4:3 Webcam-Layout inkl. Zone-/Waystone-Level, Map-Timer, Hideout-Quote, Trade-Whispers & Toden.',
      href: 'gentlemen_poe2.html', primaryText: '🔥 PoE2 HUD öffnen',
      obsCopy: 'http://127.0.0.1:8116/gentlemen_poe2.html?obs=1',
      secondary: [{ text: 'SE Bottom-HUD', href: 'gentlemen_se_poe2_hud.html' }],
      keywords: 'poe2 path of exile client txt bridge 8116',
    },
    {
      id: 'hs-hud', cat: 'games', env: 'POWER.LOG (:8114)', flagship: true, serviceId: 'hearthstone',
      icon: '🃏', name: 'Hearthstone Battlegrounds HUD',
      desc: 'Solo & Duos Schlachtfeld-Overlay mit Live-Stats aus Power.log (HP, Tier, Gold, Triples, MMR & Top-4-Quote).',
      href: 'gentlemen_battlegrounds.html', primaryText: '🃏 BG HUD öffnen',
      obsCopy: 'http://127.0.0.1:8114/gentlemen_battlegrounds.html?obs=1',
      keywords: 'hearthstone battlegrounds schlachtfeld power log 8114',
    },
    {
      id: 'wt-hud', cat: 'games', env: 'PANZER (:8112)', flagship: true, serviceId: 'warthunder',
      icon: '🛡️', name: 'War Thunder Panzer Telemetry HUD',
      desc: '1920×1080 Ground-Battles Overlay mit 4:3 Webcam & Live-Daten (Gang, km/h, RPM, Crew, Stabi, Ready-Rack).',
      href: 'gentlemen_warthunder.html', primaryText: '🛡️ War Thunder HUD',
      obsCopy: 'http://127.0.0.1:8112/gentlemen_warthunder.html?obs=1',
      keywords: 'war thunder panzer tank 8111 8112 telemetry',
    },

    // VERTIKAL 9:16
    {
      id: 'vert-studio', cat: 'vertical', env: '9:16 TESTSTATION', flagship: true,
      icon: '📱', name: 'Vertical Stream Suite (9:16 Guide)',
      desc: 'Vorschau & OBS-Einrichtungshilfe für alle Aitum Vertical Szenen (Just Chatting, Gaming, Kochen, Start, BRB, End).',
      href: 'gentlemen_vertical_studio.html', primaryText: '📱 Vertical-Studio',
      keywords: 'vertikal 9:16 tiktok aitum studio teststation',
    },
    {
      id: 'vert-scenes', cat: 'vertical', badge: 'KOMPLETT', env: 'ALLE 6 SZENEN',
      icon: '📲', name: 'Alle 6 Vertikalen OBS-Overlays (1080×1920)',
      desc: 'Direktzugriff und OBS-URL-Kopie für Talk, Gaming, Starting Soon, BRB, Kochen und Stream End.',
      href: 'gentlemen_vertical_just_chatting.html', primaryText: '🎙️ Talk (9:16)',
      obsCopy: 'gentlemen_vertical_just_chatting.html',
      secondary: [
        { text: '🎮 Gaming', href: 'gentlemen_vertical_gaming.html' },
        { text: '⏳ Starting', href: 'gentlemen_vertical_starting.html' },
        { text: '🥃 BRB', href: 'gentlemen_vertical_brb.html' },
        { text: '🥩 Kochen', href: 'gentlemen_vertical_cooking.html' },
        { text: '🏁 End', href: 'gentlemen_vertical_end.html' },
      ],
      keywords: 'vertical just chatting gaming starting brb cooking end 9:16',
    },

    // COMMUNITY, GAMES & 3D
    {
      id: 'chat-games', cat: 'community', env: 'INTERAKTIV',
      icon: '🧩', name: 'Salon Wordle, Chat-Quiz & Live-Übersetzer',
      desc: 'Interaktive Zuschauer-Spiele direkt im Twitch-Chat sowie automatischer Mehrsprachen-Chat-Übersetzer.',
      href: 'gentlemen_wordle.html', primaryText: '🧩 Wordle',
      obsCopy: 'gentlemen_wordle.html',
      secondary: [
        { text: 'Chat-Game', href: 'gentlemen_chat_game.html' },
        { text: 'Übersetzer', href: 'gentlemen_translator.html' },
      ],
      keywords: 'wordle quiz chat game uebersetzer translator',
    },
    {
      id: 'showcases', cat: 'community', env: 'SALON SPECIALS',
      icon: '⌚', name: 'Gentlemen Ledger, Uhren & Tresor',
      desc: 'Punkte-/Kassenbuch (?channel=d0ppelxp), Luxusuhren-Galerie & digitaler Tresor.',
      href: 'gentlemen_ledger.html?channel=d0ppelxp', primaryText: '📒 Ledger',
      obsCopy: 'gentlemen_ledger.html?channel=d0ppelxp',
      secondary: [
        { text: '⌚ Uhren', href: 'gentlemen_watches.html' },
        { text: '🗝 Tresor', href: 'tresor_showcase.html' },
      ],
      keywords: 'ledger uhren watches tresor showcase',
    },
    {
      id: 'avatar-3d', cat: 'community', env: 'THREE.JS / 3DGS',
      icon: '🤵', name: 'Chris 3D Avatar, KI-Prototyp & Mesh-Viewer',
      desc: 'Interaktiver 3D-Avatar für OBS, Gaussian-Splatting-Viewer & KI-Brain-Prototyp mit direkter Twitch-Chat-Anbindung.',
      href: 'obs_3d_avatar.html', primaryText: '🤵 OBS 3D-Avatar',
      obsCopy: 'obs_3d_avatar.html',
      secondary: [
        { text: 'KI-Avatar', href: 'gentlemen_ai_avatar_prototype.html' },
        { text: '3D-Mesh', href: 'chris_3d_viewer.html' },
        { text: '3DGS', href: 'chris_3dgs_viewer.html' },
      ],
      keywords: '3d avatar mesh glb gaussian splatting ki chris',
    },

    // BRANDING, PLAN & STREAM DECK
    {
      id: 'plan-classic', cat: 'brand', env: '9:16 · 16:9 · MP4',
      icon: '🗓️', name: 'Wochen-Streamplan Creator (GitHub/Lokal)',
      desc: '5 Salon-Farbwelten, Cover-Suche, 4 exportierbare Formate und animiertes 15s-MP4-Video ohne Server-Abhängigkeit.',
      href: 'index.html', primaryText: '🗓️ Streamplan Creator',
      secondary: [{ text: '☁️ Cloud PWA', href: 'https://doppelxp-streamplan.d0ppelxp.workers.dev/', external: true }],
      keywords: 'streamplan index schedule generator mp4 png',
    },
    {
      id: 'emotes-badges', cat: 'brand', env: 'TWITCH & DISCORD',
      icon: '😎', name: 'Gentlemen Emotes & Sub-Badges Studio',
      desc: 'Erzeugt freigestellte Emotes & Treue-Abzeichen in allen Pflichtgrößen (112px, 56px, 28px & 72px, 36px, 18px).',
      href: 'gentlemen_emotes_studio.html', primaryText: '😎 Emotes-Studio',
      secondary: [{ text: '🏅 Sub-Badges', href: 'gentlemen_sub_badges.html' }],
      keywords: 'emotes sub badges studio abzeichen freisteller',
    },
    {
      id: 'channel-banners', cat: 'brand', env: 'KANAL-GRAFIKEN',
      icon: '🏛️', name: 'YouTube-, Twitch-Banner & Endcards',
      desc: 'Kanal-Header und Outro-Tafeln im einheitlichen Racing-Green-&-Gold-Salon-Design.',
      href: 'gentlemen_youtube_banner.html', primaryText: '📺 YT-Banner',
      secondary: [
        { text: 'Twitch-Banner', href: 'gentlemen_twitch_banner.html' },
        { text: 'YT-Endcard', href: 'gentlemen_youtube_endcard.html' },
      ],
      keywords: 'banner youtube twitch endcard grafik header',
    },
    {
      id: 'streamdeck-discord', cat: 'brand', badge: 'NEU IM HUB', env: 'ICONS & DISCORD',
      icon: '🎛️', name: 'Stream Deck Icon Suite & Discord Galerie',
      desc: 'Alle maßgeschneiderten Stream-Deck-Icons und Discord-Rollen-/Trenner-/Willkommens-Grafiken zum direkten Speichern.',
      href: 'streamdeck_gallery.html', primaryText: '🎛️ Stream Deck Icons',
      secondary: [{ text: '💬 Discord Assets', href: 'discord_assets/discord_assets_gallery.html' }],
      keywords: 'streamdeck icons tasten discord banner rollen galerie',
    },
  ];

  const INFO_MODALS = {
    'yt-updater': {
      title: 'YouTube Thumbnail Massen-Updater (CLI)',
      body:
        'Pfad: C:\\Users\\chris\\.gemini\\antigravity\\scratch\\youtube-thumbnail-manager\n\n' +
        'Ablauf im Terminal (Ordner youtube-thumbnail-manager):\n' +
        '1. python thumbnail_manager.py export   (Videos als videos.csv + new_thumbnails/ anlegen)\n' +
        '2. Neue Bilder nach Video-ID benennen und in new_thumbnails/ legen\n' +
        '3. python thumbnail_manager.py apply --dry-run   (vorab prüfen)\n' +
        '4. python thumbnail_manager.py apply             (automatisch auf @d0ppelxp hochladen)\n\n' +
        'Voraussetzung: client_secrets.json (YouTube Data API v3 Desktop OAuth) im Ordner.',
    },
    'ytmd': {
      title: 'YTMD Adblock & Music Bridge',
      body:
        '• Adblock-Launcher: C:\\Users\\chris\\.gemini\\antigravity\\scratch\\ytmd-adblock\\launcher.mjs\n' +
        '  Startet YouTube Music Desktop mit --remote-debugging-port=9333 und blockiert Werbung & Ads.\n' +
        '  Kann direkt oben im Start- & Status-Center per 1-Klick gestartet werden!\n\n' +
        '• Music-Overlay APIs: YTM Companion (:9863) & Gentlemen Music Bridge (:8974)\n' +
        '• Chrome-Bridge EXE: github_deploy\\gentlemen_music_bridge.exe',
    },
    'hub-help': {
      title: 'Lokales Start- & Status-Center (Port 8790) einrichten',
      body:
        'Die Webseite selbst darf aus Browser-Sicherheitsgründen keine Programme direkt starten – darum übernimmt das unser leichtgewichtiger lokaler Suite-Hub (127.0.0.1:8790):\n\n' +
        '1. Einmalig Autostart einrichten (empfohlen):\n' +
        '   C:\\Users\\chris\\.gemini\\antigravity\\scratch\\suite-hub\\install-autostart.cmd doppelklicken.\n\n' +
        '2. Oder manuell starten:\n' +
        '   START_STREAMING_SUITE.bat doppelklicken (startet den Hub und öffnet http://127.0.0.1:8790/).\n\n' +
        'Sobald der Hub läuft, funktioniert die Live-Steuerung auch direkt auf https://christophriemer93-stack.github.io/doppelxpstreamoverlay/gentlemen_master_dashboard.html!',
    },
  };

  let activeCat = 'all';
  let searchQuery = '';
  let hubOnline = false;
  let lastStatus = null;
  let busyIds = new Set();

  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function showToast(msg, isErr = false) {
    const el = document.getElementById('toastBanner');
    if (!el) return;
    el.textContent = msg;
    el.className = 'toast show' + (isErr ? ' err' : '');
    clearTimeout(el._t);
    el._t = setTimeout(() => { el.className = 'toast'; }, 2600);
  }

  function copyText(txt, okLabel = '✓ Kopiert!') {
    if (!navigator.clipboard) {
      showToast(txt);
      return;
    }
    navigator.clipboard.writeText(txt).then(
      () => showToast(okLabel + '  ' + txt),
      () => showToast('Kopieren fehlgeschlagen', true),
    );
  }

  function buildObsUrl(tool) {
    if (tool.obsCopy.startsWith('http://') || tool.obsCopy.startsWith('https://')) {
      return tool.obsCopy;
    }
    if (location.protocol === 'http:' && (location.hostname === '127.0.0.1' || location.hostname === 'localhost')) {
      return `${location.origin}/${tool.obsCopy}`;
    }
    return `${GH_PAGES_BASE}${tool.obsCopy}`;
  }

  function openModal(title, text) {
    const dlg = document.getElementById('infoModal');
    const h = document.getElementById('modalTitle');
    const pre = document.getElementById('modalBody');
    if (!dlg || !h || !pre) return;
    h.textContent = title;
    pre.textContent = text;
    dlg.classList.add('open');
  }

  function closeModal() {
    document.getElementById('infoModal')?.classList.remove('open');
  }

  function renderFilterPills() {
    const wrap = document.getElementById('filterPills');
    if (!wrap) return;
    wrap.innerHTML = CATEGORIES.map((c) => {
      const count = c.id === 'all' ? TOOLS.length : TOOLS.filter((t) => t.cat === c.id).length;
      const active = activeCat === c.id ? ' active' : '';
      return `<button type="button" class="filter-pill${active}" data-cat="${c.id}">${c.icon} ${c.label} <span class="pill-cnt">${count}</span></button>`;
    }).join('');
  }

  function getServiceStatus(serviceId) {
    if (!lastStatus?.services) return null;
    return lastStatus.services.find((s) => s.id === serviceId) || null;
  }

  function renderTools() {
    const mount = document.getElementById('catalogMount');
    if (!mount) return;
    const q = searchQuery.trim().toLowerCase();

    const groups = CATEGORIES.filter((c) => c.id !== 'all' && (activeCat === 'all' || activeCat === c.id));
    let renderedCount = 0;
    const sectionsHtml = [];

    for (const cat of groups) {
      const matched = TOOLS.filter((t) => {
        if (t.cat !== cat.id) return false;
        if (!q) return true;
        const hay = `${t.name} ${t.desc} ${t.env || ''} ${t.keywords || ''} ${t.href} ${t.badge || ''}`.toLowerCase();
        return hay.includes(q);
      });
      if (!matched.length) continue;
      renderedCount += matched.length;

      const cards = matched.map((t) => {
        const svc = t.serviceId ? getServiceStatus(t.serviceId) : null;
        const liveDot = svc
          ? `<span class="svc-mini ${svc.running ? 'on' : 'off'}" title="${svc.running ? 'Dienst läuft lokal' : 'Dienst gestoppt'}">● ${svc.running ? 'Läuft' : 'Aus'}</span>`
          : '';
        const newPill = t.badge ? `<span class="tag-new">${escapeHtml(t.badge)}</span>` : '';
        const extAttr = t.external ? ' target="_blank" rel="noopener"' : '';
        const obsBtn = t.obsCopy
          ? `<button type="button" class="btn-sec" data-copy-obs="${t.id}" title="OBS Browser-Quellen-URL kopieren">📋 OBS-URL</button>`
          : '';
        const secBtns = (t.secondary || []).map((s) => {
          if (s.infoModal) {
            return `<button type="button" class="btn-sec" data-info-modal="${s.infoModal}">${escapeHtml(s.text)}</button>`;
          }
          const sExt = s.external ? ' target="_blank" rel="noopener"' : '';
          return `<a href="${escapeHtml(s.href)}" class="btn-sec"${sExt}>${escapeHtml(s.text)}</a>`;
        }).join('');

        return `
          <article class="tool-card${t.flagship ? ' flagship' : ''}">
            <div>
              <div class="tool-top">
                <div class="tool-icon">${t.icon}</div>
                <div class="tool-badges">${liveDot}${newPill}<span class="tool-tag">${escapeHtml(t.env)}</span></div>
              </div>
              <div class="tool-name">${escapeHtml(t.name)}</div>
              <p class="tool-desc">${escapeHtml(t.desc)}</p>
            </div>
            <div class="tool-actions-wrap">
              <div class="tool-actions">
                <a href="${escapeHtml(t.href)}" class="btn-launch"${extAttr}>${escapeHtml(t.primaryText)}</a>
                ${obsBtn}
              </div>
              ${secBtns ? `<div class="tool-sub-actions">${secBtns}</div>` : ''}
            </div>
          </article>`;
      }).join('');

      sectionsHtml.push(`
        <section class="cat-section">
          <div class="cat-header">
            <div class="cat-title">${cat.icon} ${escapeHtml(cat.label.toUpperCase())} <span class="cat-cnt">${matched.length}</span></div>
            <span class="cat-sub">${escapeHtml(cat.sub || '')}</span>
          </div>
          <div class="tools-grid">${cards}</div>
        </section>`);
    }

    mount.innerHTML = renderedCount
      ? sectionsHtml.join('')
      : `<div class="empty-search">Keine Tools für „${escapeHtml(searchQuery)}“ gefunden. <button type="button" class="btn-sec" id="btnResetSearch">Suche zurücksetzen</button></div>`;
  }

  function renderServicesPanel() {
    const grid = document.getElementById('servicesGrid');
    const pill = document.getElementById('hubStatusBadge');
    const offlineNotice = document.getElementById('hubOfflineNotice');
    const lanLabel = document.getElementById('lblLanIp');
    if (!grid) return;

    const list = lastStatus?.services || SERVICE_FALLBACK;
    const runningCount = list.filter((s) => s.running).length;

    if (pill) {
      if (hubOnline) {
        pill.className = 'hub-pill online';
        pill.textContent = `● Hub aktiv (:8790 · ${runningCount} aktiv)`;
      } else {
        pill.className = 'hub-pill offline';
        pill.textContent = '○ Hub offline (Nur Vorschau)';
      }
    }
    if (offlineNotice) offlineNotice.style.display = hubOnline ? 'none' : 'flex';
    if (lanLabel) lanLabel.textContent = hubOnline && lastStatus?.lanIp ? `LAN-IP: ${lastStatus.lanIp}` : 'LAN-IP: nur mit lokalem Hub';

    grid.innerHTML = list.map((svc) => {
      const busy = busyIds.has(svc.id);
      let statusTxt = 'Aus';
      let statusCls = 'off';
      if (!hubOnline) {
        statusTxt = `Port :${svc.port}`;
        statusCls = 'unknown';
      } else if (svc.running) {
        if (svc.id === 'obs-studio') {
          statusTxt = svc.portOpen ? `Aktiv (WS :${svc.port})` : 'OBS läuft (WS aus)';
        } else if (svc.id === 'ytmd-adblock') {
          statusTxt = svc.portOpen ? 'Adblock + YTMD' : (svc.altPorts?.[9863] ? 'YTMD ohne Adblock' : 'Aktiv');
        } else {
          statusTxt = `Läuft (:${svc.port})`;
        }
        statusCls = 'on';
      }

      const openHref = svc.cloudUrl || svc.openUrl || null;
      const roomLine = svc.extra?.roomId
        ? `<div class="svc-meta">Raum: <code>${escapeHtml(svc.extra.roomId)}</code></div>`
        : '';

      const actionBtn = svc.running
        ? (svc.canStop
          ? `<button type="button" class="svc-btn stop" data-svc-stop="${svc.id}" ${busy ? 'disabled' : ''}>${busy ? '…' : 'Stopp'}</button>`
          : '')
        : (svc.canStart
          ? `<button type="button" class="svc-btn start" data-svc-start="${svc.id}" ${!hubOnline || busy ? 'disabled' : ''}>${busy ? 'Startet…' : 'Start'}</button>`
          : '');

      return `
        <div class="svc-card ${statusCls}">
          <div class="svc-head">
            <span class="svc-title">${escapeHtml(svc.name)}</span>
            <span class="svc-badge ${statusCls}">${escapeHtml(statusTxt)}</span>
          </div>
          <div class="svc-desc">${escapeHtml(svc.description)}</div>
          ${roomLine}
          <div class="svc-actions">
            ${actionBtn}
            ${openHref ? `<a href="${escapeHtml(openHref)}" target="_blank" rel="noopener" class="svc-btn">Öffnen</a>` : ''}
            ${svc.lanUrl ? `<button type="button" class="svc-btn" data-copy-url="${escapeHtml(svc.lanUrl)}" title="Handy-LAN-Link kopieren">📱 LAN</button>` : ''}
            ${svc.obsUrl ? `<button type="button" class="svc-btn" data-copy-url="${escapeHtml(svc.obsUrl)}" title="OBS Browser-URL kopieren">OBS</button>` : ''}
            ${hubOnline && svc.id !== 'obs-studio' ? `<button type="button" class="svc-btn ghost" data-svc-log="${svc.id}" title="Log ansehen">Log</button>` : ''}
          </div>
        </div>`;
    }).join('');
  }

  async function refreshStatus() {
    try {
      const res = await fetch(`${HUB_BASE}/api/status`, { cache: 'no-store', signal: AbortSignal.timeout(1200) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      lastStatus = await res.json();
      hubOnline = true;
    } catch {
      hubOnline = false;
      lastStatus = null;
    }
    renderServicesPanel();
    renderTools();
  }

  async function callHubApi(endpoint, payload, busyKey, okMsg) {
    if (!hubOnline) {
      openModal('Suite-Hub nicht verbunden', INFO_MODALS['hub-help'].body);
      return;
    }
    if (busyKey) busyIds.add(busyKey);
    renderServicesPanel();
    try {
      const res = await fetch(`${HUB_BASE}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || data.ok === false) {
        showToast(data.error || 'Aktion fehlgeschlagen', true);
      } else {
        showToast(okMsg);
      }
    } catch (err) {
      showToast('Verbindung zum Suite-Hub verloren', true);
    } finally {
      if (busyKey) busyIds.delete(busyKey);
      await refreshStatus();
    }
  }

  async function showServiceLog(id) {
    try {
      const res = await fetch(`${HUB_BASE}/api/logs?id=${encodeURIComponent(id)}`, { cache: 'no-store' });
      const data = await res.json();
      openModal(`Log · ${id}`, data.log || 'Keine Einträge');
    } catch {
      showToast('Log konnte nicht geladen werden', true);
    }
  }

  function initEvents() {
    document.getElementById('filterPills')?.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-cat]');
      if (!btn) return;
      activeCat = btn.getAttribute('data-cat') || 'all';
      renderFilterPills();
      renderTools();
    });

    document.getElementById('inpToolSearch')?.addEventListener('input', (e) => {
      searchQuery = e.target.value || '';
      renderTools();
    });

    document.getElementById('catalogMount')?.addEventListener('click', (e) => {
      const obsBtn = e.target.closest('button[data-copy-obs]');
      if (obsBtn) {
        const t = TOOLS.find((x) => x.id === obsBtn.getAttribute('data-copy-obs'));
        if (t) copyText(buildObsUrl(t), '✓ OBS-URL kopiert:');
        return;
      }
      const infoBtn = e.target.closest('button[data-info-modal]');
      if (infoBtn) {
        const m = INFO_MODALS[infoBtn.getAttribute('data-info-modal')];
        if (m) openModal(m.title, m.body);
        return;
      }
      if (e.target.id === 'btnResetSearch') {
        searchQuery = '';
        activeCat = 'all';
        const inp = document.getElementById('inpToolSearch');
        if (inp) inp.value = '';
        renderFilterPills();
        renderTools();
      }
    });

    document.getElementById('servicesGrid')?.addEventListener('click', (e) => {
      const startBtn = e.target.closest('button[data-svc-start]');
      if (startBtn) {
        const id = startBtn.getAttribute('data-svc-start');
        callHubApi('/api/start', { id }, id, `✓ ${id} gestartet`);
        return;
      }
      const stopBtn = e.target.closest('button[data-svc-stop]');
      if (stopBtn) {
        const id = stopBtn.getAttribute('data-svc-stop');
        callHubApi('/api/stop', { id }, id, `⏹ ${id} gestoppt`);
        return;
      }
      const copyBtn = e.target.closest('button[data-copy-url]');
      if (copyBtn) {
        copyText(copyBtn.getAttribute('data-copy-url'));
        return;
      }
      const logBtn = e.target.closest('button[data-svc-log]');
      if (logBtn) showServiceLog(logBtn.getAttribute('data-svc-log'));
    });

    document.querySelectorAll('button[data-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const preset = btn.getAttribute('data-preset');
        const label = btn.textContent.trim();
        callHubApi('/api/preset', { preset }, null, `✓ Preset ausgeführt: ${label}`);
      });
    });

    document.getElementById('btnRefreshHub')?.addEventListener('click', refreshStatus);
    document.getElementById('btnHubHelp')?.addEventListener('click', () => openModal(INFO_MODALS['hub-help'].title, INFO_MODALS['hub-help'].body));
    document.getElementById('btnHubOfflineSetup')?.addEventListener('click', () => openModal(INFO_MODALS['hub-help'].title, INFO_MODALS['hub-help'].body));
    document.getElementById('btnCloseModal')?.addEventListener('click', closeModal);
    document.getElementById('infoModal')?.addEventListener('click', (e) => {
      if (e.target.id === 'infoModal') closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });

    const notesEl = document.getElementById('dashboardNotes');
    const statusEl = document.getElementById('lblSavedStatus');
    if (notesEl) {
      notesEl.value = localStorage.getItem(NOTES_KEY) ||
        '• Vor Live: Standard-Setup im Start-Center klicken (OBS Mixer + YTMD Adblock)\n' +
        '• Sonntags: Wochenplan in Cloud-PWA bauen & Gazette exportieren\n' +
        '• Nach Stream: VOD im Cockpit schneiden & Clips über Viral-Verteiler posten';
      notesEl.addEventListener('input', () => {
        localStorage.setItem(NOTES_KEY, notesEl.value);
        if (statusEl) {
          statusEl.textContent = '💾 Gespeichert!';
          setTimeout(() => { statusEl.textContent = '✓ Automatisch gespeichert'; }, 1500);
        }
      });
    }

    document.querySelectorAll('button[data-copy]').forEach((btn) => {
      btn.addEventListener('click', () => copyText(btn.getAttribute('data-copy')));
    });

    // Polling pausieren, wenn Tab im Hintergrund liegt
    setInterval(() => {
      if (!document.hidden) refreshStatus();
    }, 5000);
  }

  renderFilterPills();
  renderServicesPanel();
  renderTools();
  initEvents();
  refreshStatus();
})();
