// DOPPEL XP · Streaming Suite & Start-Zentrale (UI v2)
(function () {
  let hubBase = (location.protocol === 'http:' && (location.hostname === '127.0.0.1' || location.hostname === 'localhost') && location.port !== '8080')
    ? location.origin
    : 'http://127.0.0.1:8790';
  const GH_PAGES_BASE = 'https://christophriemer93-stack.github.io/doppelxpstreamoverlay/';
  const NOTES_KEY = 'dxp_master_notes';
  const TAB_KEY = 'dxp_suite_active_tab';

  const SERVICE_FALLBACK = [
    { id: 'obs-studio', name: 'OBS Studio', category: 'core', port: 4455, description: 'OBS WebSocket v5 – Basis für Mixer, Scene-Fader & Multi-Cam', canStart: true, canStop: false },
    { id: 'streamerbot', name: 'Streamer.bot', category: 'core', port: null, description: 'Chat-Trigger, Ban-Overlay & Salon-Rechnung (WS :8080)', canStart: true, canStop: false },
    { id: 'speakerbot', name: 'Speaker.bot', category: 'core', port: null, description: 'TTS-Stimmen & Sprachausgabe für Twitch-Events', canStart: true, canStop: false },
    { id: 'obs-mixer', name: 'OBS Audiomixer & Scene-Fader', category: 'audio', port: 8787, description: 'Handy-Mischpult im LAN inkl. weichem BRB Scene-Fader', openUrl: 'http://127.0.0.1:8787/', canStart: true, canStop: true },
    { id: 'kitchen-multicam', name: 'Kitchen Multi-Cam Studio', category: 'audio', port: 8788, description: 'iPhone + iPad WebRTC Koch-Regie & OBS-Einbau', openUrl: 'http://127.0.0.1:8788/', cloudUrl: 'https://kitchen-cam.d0ppelxp.workers.dev/', canStart: true, canStop: true },
    { id: 'ytmd-adblock', name: 'YouTube Music + Adblock', category: 'audio', port: 9333, description: 'Startet YouTube Music Desktop werbefrei per CDP', canStart: true, canStop: true },
    { id: 'music-bridge', name: 'Gentlemen Music Bridge', category: 'audio', port: 8974, description: 'WebNowPlaying Chrome-Bridge (:8974) für Song-Overlays', canStart: true, canStop: true },
    { id: 'vod-clipper', name: 'VOD Clipper (9:16 KI-Clips)', category: 'studio', port: 8765, description: 'Twitch-VOD Auto-Highlights & 9:16 Export (:8765)', openUrl: 'http://127.0.0.1:8765/', canStart: true, canStop: true },
    { id: 'gta-artwork', name: 'Vice / GTA Artwork Generator', category: 'studio', port: 8789, description: 'Lokaler Wrangler KI-Artwork Server (:8789)', openUrl: 'http://127.0.0.1:8789/', canStart: true, canStop: true },
    { id: 'fortnite', name: 'Fortnite Infinite Bridge', category: 'game', port: 8120, description: 'Screen-Scanner, Minimap-Cover & Live-Kills (:8120)', openUrl: 'http://127.0.0.1:8120/gentlemen_fortnite.html', obsUrl: 'http://127.0.0.1:8120/gentlemen_fortnite.html?obs=1', canStart: true, canStop: true },
    { id: 'wardogs', name: 'WARDOGS Map & Score Bridge', category: 'game', port: 8118, description: 'Screen-Scanner & Minimap-Abdeckung (:8118)', openUrl: 'http://127.0.0.1:8118/gentlemen_wardogs.html', obsUrl: 'http://127.0.0.1:8118/gentlemen_wardogs.html?obs=1', canStart: true, canStop: true },
    { id: 'poe2', name: 'Path of Exile 2 Bridge', category: 'game', port: 8116, description: 'Client.txt Live-HUD & Death-Sync (:8116)', openUrl: 'http://127.0.0.1:8116/gentlemen_poe2.html', obsUrl: 'http://127.0.0.1:8116/gentlemen_poe2.html?obs=1', canStart: true, canStop: true },
    { id: 'poe2-pricecheck', name: 'PoE2 Preischeck Overlay', category: 'game', port: null, description: 'In-Game Item-Preischeck per Strg+D / Auto-Hover', canStart: true, canStop: true },
    { id: 'hearthstone', name: 'Hearthstone Battlegrounds Bridge', category: 'game', port: 8114, description: 'Power.log Schlachtfeld Tracker (:8114)', openUrl: 'http://127.0.0.1:8114/gentlemen_battlegrounds.html', obsUrl: 'http://127.0.0.1:8114/gentlemen_battlegrounds.html?obs=1', canStart: true, canStop: true },
    { id: 'warthunder', name: 'War Thunder Telemetry Bridge', category: 'game', port: 8112, description: 'Panzer Live-Telemetrie (:8112 -> :8111)', openUrl: 'http://127.0.0.1:8112/gentlemen_warthunder.html', obsUrl: 'http://127.0.0.1:8112/gentlemen_warthunder.html?obs=1', canStart: true, canStop: true },
    { id: 'darts', name: 'Gentlemen Darts Server', category: 'game', port: 8080, description: 'Darts Handy-Regie & OBS-Anzeige (:8080)', openUrl: 'http://127.0.0.1:8080/darts_controller.html', obsUrl: 'http://127.0.0.1:8080/darts_overlay.html', canStart: true, canStop: true },
  ];

  const OBS_SUBFILTERS = [
    { id: 'all', label: 'Alle' },
    { id: 'scenes', label: '16:9 Szenen' },
    { id: 'se', label: 'StreamElements' },
    { id: 'vertical', label: 'Vertikal (9:16)' },
    { id: 'setup', label: 'OBS Setup' },
  ];

  const STUDIO_SUBFILTERS = [
    { id: 'all', label: 'Alle' },
    { id: 'vod', label: 'VOD & YouTube' },
    { id: 'planning', label: 'Planung & Social' },
    { id: 'podcast', label: 'Podcast' },
    { id: 'community', label: 'Community & 3D' },
    { id: 'brand', label: 'Branding & Deck' },
  ];

  // Alle Werkzeuge der Streaming Suite (strukturiert nach Bereich & Untergruppe)
  const TOOLS = [
    // =========================================================================
    // OBS: 16:9 SZENEN & EINBLENDUNGEN
    // =========================================================================
    {
      id: 'ban-overlay', tab: 'obs', group: 'scenes', badge: 'NEU', env: 'LIQUID GLASS · OBS', liveEssential: true,
      icon: '🛡️', name: 'Hausverbot / Ban-Overlay',
      desc: 'Vollbild Liquid-Glass-Einblendung mit weichem OBS-Szenen-Blur, Wunschton & Streamer.bot-Anbindung.',
      href: 'gentlemen_hausverbot_ban.html', primaryText: 'Vorschau & Test',
      obsCopy: 'gentlemen_hausverbot_ban.html?obs=1',
      keywords: 'ban hausverbot timeout liquid glass blur streamerbot snapshot 8080',
    },
    {
      id: 'salon-rechnung', tab: 'obs', group: 'scenes', badge: 'NEU', env: 'FEIERABEND-BON · OBS', liveEssential: true,
      icon: '🧾', name: 'Salon Restaurant-Rechnung',
      desc: 'Animierter Kassenbon zum Streamende mit Subs, Bits, Follows, Raids, Lurks & Fasanenjagd-Bilanz.',
      href: 'gentlemen_salon_rechnung.html', primaryText: 'Bon-Studio öffnen',
      obsCopy: 'gentlemen_salon_rechnung.html?obs=1',
      keywords: 'rechnung receipt kassenbon feierabend streamerbot fasanenjagd',
    },
    {
      id: 'youtube-promo', tab: 'obs', group: 'scenes', badge: 'NEU', env: 'AUTO-PROMO · 30 MIN',
      icon: '▶️', name: 'Auto YouTube-Video Promo',
      desc: 'Fährt alle 30 Min. von links ins Bild und holt automatisch das aktuellste Video von @d0ppelxp.',
      href: 'gentlemen_youtube_promo.html?preview=1', primaryText: 'Vorschau testen',
      obsCopy: 'gentlemen_youtube_promo.html',
      keywords: 'youtube promo neues video slide in automatisch rss d0ppelxp',
    },
    {
      id: 'mini-gazette-plan', tab: 'obs', group: 'scenes', env: 'OBS 9:19 · LIVE SYNC',
      icon: '🗞️', name: '9:19 Mini-Gazette Streamplan',
      desc: 'Fährt von rechts ein und zieht den aktuellen Wochenplan automatisch aus der Cloud.',
      href: 'gentlemen_streamplan_overlay.html', primaryText: 'Vorschau & Test',
      obsCopy: 'gentlemen_streamplan_overlay.html?obs=1',
      secondary: [
        { text: 'Manor Dark', href: 'gentlemen_streamplan_overlay.html?obs=1&theme=dark' },
        { text: 'Demo-Woche', href: 'gentlemen_streamplan_overlay.html?demo=1' },
      ],
      keywords: 'streamplan mini gazette obs overlay 9:19 wochenplan sync',
    },
    {
      id: 'clip-queue', tab: 'obs', group: 'scenes', env: 'OBS + ZUSCHAUER', liveEssential: true,
      icon: '🎞️', name: 'Salon Cinema Clip Queue',
      desc: 'Zuschauer-Einreichung für Reels, TikToks & Twitch-Clips plus 1920×1080 OBS-Bühne mit 16:9 Webcam.',
      href: 'gentlemen_clip_queue.html', primaryText: 'OBS & Regie',
      obsCopy: 'gentlemen_clip_queue.html?obs=1',
      secondary: [{ text: 'Einwurf-Link', href: 'gentlemen_clip_submit.html' }],
      keywords: 'clips queue reels tiktok submission einwurf',
    },
    {
      id: 'scene-screens', tab: 'obs', group: 'scenes', env: '1920×1080 SZENEN',
      icon: '🕰️', name: 'Starting Soon, BRB & End Screen',
      desc: 'Vollbild-Szenen im Salon-Stil mit Timer, Ticker und Social-Daten für Start, Pause und Outro.',
      href: 'gentlemen_starting_soon.html', primaryText: 'Starting Soon',
      obsCopy: 'gentlemen_starting_soon.html',
      secondary: [
        { text: 'BRB', href: 'gentlemen_brb.html' },
        { text: 'End Screen', href: 'gentlemen_end_screen.html' },
      ],
      keywords: 'starting soon brb be right back end screen outro pause',
    },
    {
      id: 'stinger-transition', tab: 'obs', group: 'scenes', env: 'STINGER WEBM · 60 FPS',
      icon: '🎬', name: 'OBS Salon Stinger Transition',
      desc: 'Animierter Szenenwechsel mit DoppelXP-Wappen in WebM VP9 + Alpha (Übergangspunkt 1000 ms).',
      href: 'gentlemen_transition_preview.html', primaryText: 'Vorschau & Setup',
      secondary: [{ text: 'WebM Datei', href: 'doppelxp_transition.webm' }],
      keywords: 'stinger transition blende szenenwechsel webm',
    },
    {
      id: 'cooking-pack', tab: 'obs', group: 'scenes', env: 'KOCH-STREAM',
      icon: '🥩', name: 'Koch-Show Overlay & Handy-Regie',
      desc: 'Rezept-Einblendung, Timer, Kamera-Fokus und Fernbedienung für The Estate Kitchen Streams.',
      href: 'streamelements_cooking_overlay.html', primaryText: 'Koch-Overlay',
      obsCopy: 'streamelements_cooking_overlay.html',
      secondary: [
        { text: 'Regie', href: 'cooking_controller.html' },
        { text: 'Connect', href: 'connect_phone.html' },
      ],
      keywords: 'kochen cooking rezept timer regie kitchen',
    },
    {
      id: 'music-spotify', tab: 'obs', group: 'scenes', env: 'MUSIK · YTM / SPOTIFY',
      icon: '🎵', name: 'Musik-Anzeige & Spotify Card',
      desc: 'Now-Playing Overlays für YouTube Music Desktop (:9863) & Spotify (:8974) im Salon-Look.',
      href: 'gentlemen_music.html', primaryText: 'Music-Overlay',
      obsCopy: 'gentlemen_music.html',
      secondary: [
        { text: 'Spotify Card', href: 'gentlemen_spotify.html' },
        { text: 'YTMD Adblock Info', infoModal: 'ytmd' },
      ],
      keywords: 'musik music spotify song ytmd adblock werbung 8974 9863 9333',
    },
    {
      id: 'banners-poll', tab: 'obs', group: 'scenes', env: 'BAUCHBINDEN & POLL',
      icon: '🏷️', name: 'Werbe-, Game-, Podcast-Banner & Cam-Poll',
      desc: 'Rotierende Bauchbinden & Sponsoren-Slots sowie ein abstimmbares Kamera-Fokus-Poll-Widget.',
      href: 'gentlemen_ad_banner.html', primaryText: 'Ad-Banner',
      obsCopy: 'gentlemen_ad_banner.html',
      secondary: [
        { text: 'Game', href: 'gentlemen_game_banner.html' },
        { text: 'Podcast', href: 'gentlemen_podcast_banner.html' },
        { text: 'Cam-Poll', href: 'gentlemen_cam_poll.html' },
      ],
      keywords: 'banner bauchbinde werbung poll umfrage',
    },

    // =========================================================================
    // OBS: STREAMELEMENTS CUSTOM WIDGETS
    // =========================================================================
    {
      id: 'chat-edel', tab: 'obs', group: 'se', env: '7TV v3 · BTTV · FFZ',
      icon: '💬', name: 'Chat Edel · Haupt-Chat-Overlay',
      desc: 'Vollständige 7TV v3 Integration (Channel + Global + Zero-Width Stacking, 34 px Emotes, 7 Zeilen).',
      href: 'gentlemen_chat.html?preview=1', primaryText: 'Vorschau testen',
      obsCopy: 'gentlemen_chat.html',
      secondary: [
        { text: 'HTML', href: 'streamelements_chat_edel/1_HTML.html' },
        { text: 'CSS', href: 'streamelements_chat_edel/2_CSS.css' },
        { text: 'JS', href: 'streamelements_chat_edel/3_JS.js' },
      ],
      keywords: 'chat edel 7tv bttv ffz twitch emotes zero width streamelements',
    },
    {
      id: 'chat-monitor', tab: 'obs', group: 'se', env: 'REGIE MONITOR', liveEssential: true,
      icon: '🖥️', name: 'Salon Chat Monitor (Handy / Zweitmonitor)',
      desc: 'Gut lesbares Chat- & Event-Monitor-Fenster für Moderation und Regie ohne kleines Overlay-Layout.',
      href: 'gentlemen_chat_monitor.html', primaryText: 'Monitor öffnen',
      obsCopy: 'gentlemen_chat_monitor.html',
      keywords: 'chat monitor mod dashboard lesen groß handy tablet',
    },
    {
      id: 'subathon-studio', tab: 'obs', group: 'se', badge: 'NEU', env: 'SE CUSTOM WIDGET',
      icon: '⏱️', name: 'Subathon Timer Studio',
      desc: 'Konfigurierbarer Subathon-Countdown mit Events, Chat-Befehlen (!subathon) & 1-Klick SE-Export.',
      href: 'gentlemen_subathon_studio.html', primaryText: 'Subathon Studio',
      keywords: 'subathon timer countdown streamelements export subs bits',
    },
    {
      id: 'snowfall-widget', tab: 'obs', group: 'se', badge: 'NEU', env: 'SE SAISON-WIDGET',
      icon: '❄️', name: 'Salon Schneefall (StreamElements)',
      desc: 'Dezenter Tiefenschärfe-Schneefall mit Gaming-Zone & Sub/Raid-Brise als Custom Widget.',
      href: 'streamelements_snowfall/preview.html', primaryText: 'Vorschau & Presets',
      secondary: [
        { text: 'HTML', href: 'streamelements_snowfall/1_HTML.html' },
        { text: 'CSS', href: 'streamelements_snowfall/2_CSS.css' },
        { text: 'JS', href: 'streamelements_snowfall/3_JS.js' },
        { text: 'Fields', href: 'streamelements_snowfall/4_Fields.json' },
      ],
      keywords: 'schnee snowfall winter saison streamelements widget',
    },
    {
      id: 'reaction-widget', tab: 'obs', group: 'se', env: 'REACTION + SE',
      icon: '🍿', name: 'Reaction & Cinema Overlay',
      desc: '100% Fullscreen-PiP und 80% Split-Studio inkl. StreamElements-Emulator für Cam/Chat.',
      href: 'reaction_cinema_overlay.html', primaryText: 'Reaction-Overlay',
      obsCopy: 'reaction_cinema_overlay.html',
      secondary: [{ text: 'SE-Emulator', href: 'streamelements_reaction_widget/test_se_emulator.html' }],
      keywords: 'reaction kino cinema split pip streamelements',
    },
    {
      id: 'se-cam-frame', tab: 'obs', group: 'se', env: 'CAM RAHMEN',
      icon: '🪞', name: 'Cam-Rahmen (SE & Klassik)',
      desc: 'Gold-/Salon-Kamerarahmen als anpassbares SE Custom Widget und klassische 1920×1080 Browserquelle.',
      href: 'gentlemen_se_cam_frame.html', primaryText: 'SE Cam-Rahmen',
      obsCopy: 'gentlemen_se_cam_frame.html',
      secondary: [{ text: 'Klassik', href: 'gentlemen_camera_frame.html' }],
      keywords: 'cam rahmen frame webcam streamelements border',
    },
    {
      id: 'se-alerts-pack', tab: 'obs', group: 'se', env: 'ALERTS & ZIELE',
      icon: '🔔', name: 'Salon Alerts, First Chat, Labels & Goals',
      desc: 'Event-Widgets für Benachrichtigungen, Erst-Nachricht, Labels, Follower-/Sub-Ziele, HypeTrain & Shoutout.',
      href: 'gentlemen_alerts.html', primaryText: 'Alerts öffnen',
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

    // =========================================================================
    // OBS: VERTIKAL (9:16) & SETUP
    // =========================================================================
    {
      id: 'vert-studio', tab: 'obs', group: 'vertical', env: '9:16 TESTSTATION',
      icon: '📱', name: 'Vertical Stream Studio (Aitum 9:16 Guide)',
      desc: 'Live-Teststation mit Safe-Zone-Check und OBS-Koordinaten für alle 6 Hochkant-Szenen.',
      href: 'gentlemen_vertical_studio.html', primaryText: 'Teststation öffnen',
      keywords: 'vertikal 9:16 tiktok aitum studio teststation safe zone',
    },
    {
      id: 'vert-talk', tab: 'obs', group: 'vertical', isVerticalTile: true,
      icon: '🎙️', name: 'Just Chatting (9:16)',
      desc: '1080×1920 Talk-Szene.',
      href: 'gentlemen_vertical_just_chatting.html', primaryText: 'Vorschau',
      obsCopy: 'gentlemen_vertical_just_chatting.html',
      keywords: 'vertical 9:16 just chatting talk',
    },
    {
      id: 'vert-gaming', tab: 'obs', group: 'vertical', isVerticalTile: true,
      icon: '🎮', name: 'Gaming (9:16)',
      desc: '1080×1920 Gameplay-Szene.',
      href: 'gentlemen_vertical_gaming.html', primaryText: 'Vorschau',
      obsCopy: 'gentlemen_vertical_gaming.html',
      keywords: 'vertical 9:16 gaming gameplay',
    },
    {
      id: 'vert-cooking', tab: 'obs', group: 'vertical', isVerticalTile: true,
      icon: '🥩', name: 'Kochen (9:16)',
      desc: '1080×1920 Koch-Szene.',
      href: 'gentlemen_vertical_cooking.html', primaryText: 'Vorschau',
      obsCopy: 'gentlemen_vertical_cooking.html',
      keywords: 'vertical 9:16 kochen cooking',
    },
    {
      id: 'vert-starting', tab: 'obs', group: 'vertical', isVerticalTile: true,
      icon: '⏳', name: 'Starting Soon (9:16)',
      desc: '1080×1920 Start-Szene.',
      href: 'gentlemen_vertical_starting.html', primaryText: 'Vorschau',
      obsCopy: 'gentlemen_vertical_starting.html',
      keywords: 'vertical 9:16 starting soon',
    },
    {
      id: 'vert-brb', tab: 'obs', group: 'vertical', isVerticalTile: true,
      icon: '🥃', name: 'Be Right Back (9:16)',
      desc: '1080×1920 Pause-Szene.',
      href: 'gentlemen_vertical_brb.html', primaryText: 'Vorschau',
      obsCopy: 'gentlemen_vertical_brb.html',
      keywords: 'vertical 9:16 brb pause',
    },
    {
      id: 'vert-end', tab: 'obs', group: 'vertical', isVerticalTile: true,
      icon: '🏁', name: 'Stream End (9:16)',
      desc: '1080×1920 Outro-Szene.',
      href: 'gentlemen_vertical_end.html', primaryText: 'Vorschau',
      obsCopy: 'gentlemen_vertical_end.html',
      keywords: 'vertical 9:16 end outro',
    },
    {
      id: 'obs-theme', tab: 'obs', group: 'setup', badge: 'NEU', env: 'OBS THEME (.OVT)',
      icon: '🎨', name: 'Yami Gentlemen OBS-Theme',
      desc: 'Dunkelgrün-Gold-Oberfläche für OBS Studio selbst (obs_theme/Yami_Gentlemen.ovt).',
      href: 'obs_theme/Yami_Gentlemen.ovt', primaryText: 'Theme laden (.ovt)',
      secondary: [{ text: 'Installation', infoModal: 'obs-setup' }],
      keywords: 'obs theme yami gentlemen ovt design farben',
    },
    {
      id: 'obs-advss', tab: 'obs', group: 'setup', badge: 'NEU', env: 'ADV. SCENE SWITCHER',
      icon: '⚙️', name: 'Auto-Just-Chatting Makro',
      desc: 'Advanced Scene Switcher Preset: wechselt automatisch zu Just Chatting, wenn das Spiel endet.',
      href: 'obs_advss_auto_just_chatting.json', primaryText: 'Makro-JSON laden',
      secondary: [{ text: 'Import-Hinweis', infoModal: 'obs-setup' }],
      keywords: 'obs advanced scene switcher macro auto just chatting crash',
    },

    // =========================================================================
    // GAMES: EINHEITLICHE GAME-KARTEN (BRIDGE + HUD + ZUSATZ-TOOLS)
    // =========================================================================
    {
      id: 'fortnite-hud', tab: 'games', badge: 'NEU', serviceId: 'fortnite',
      icon: '🪂', name: 'Fortnite Infinite',
      desc: 'Screen-Scanner, saubere Minimap-Abdeckung (oben rechts) & Live-Kills/Win-Counter.',
      href: 'gentlemen_fortnite.html', primaryText: 'Kalibrierung & HUD',
      obsCopy: 'http://127.0.0.1:8120/gentlemen_fortnite.html?obs=1',
      keywords: 'fortnite infinite minimap kills ocr bridge 8120',
    },
    {
      id: 'poe2-hud', tab: 'games', badge: 'AKTUALISIERT', serviceId: 'poe2', extraServiceId: 'poe2-pricecheck',
      icon: '🔥', name: 'Path of Exile 2',
      desc: 'Client.txt Live-HUD (Zone, Waystone-Timer, Trade-Alerts) + Death Counter + In-Game Preischeck.',
      href: 'gentlemen_poe2.html', primaryText: 'PoE2 HUD öffnen',
      obsCopy: 'http://127.0.0.1:8116/gentlemen_poe2.html?obs=1',
      secondary: [
        { text: 'Death Counter Studio', href: 'gentlemen_poe2_death_counter.html' },
        { text: 'OBS Death-URL', copyObsTarget: 'gentlemen_poe2_death_counter.html?obs=1' },
        { text: 'SE Bottom-HUD', href: 'gentlemen_se_poe2_hud.html' },
      ],
      keywords: 'poe2 path of exile client txt bridge 8116 death counter preischeck overlay',
    },
    {
      id: 'wardogs-hud', tab: 'games', serviceId: 'wardogs',
      icon: '🪖', name: 'WARDOGS',
      desc: 'Deckt die Minimap sauber ab (4:3 Cam) und liest Fraktions-Punktestände live per OCR.',
      href: 'gentlemen_wardogs.html', primaryText: 'WARDOGS HUD',
      obsCopy: 'http://127.0.0.1:8118/gentlemen_wardogs.html?obs=1',
      keywords: 'wardogs minimap cover ocr bridge 8118 punktestand',
    },
    {
      id: 'hs-hud', tab: 'games', serviceId: 'hearthstone',
      icon: '🃏', name: 'Hearthstone Battlegrounds',
      desc: 'Solo & Duos Schlachtfeld-Overlay aus Power.log (HP, Tier, Gold, Triples, MMR & Top-4-Quote).',
      href: 'gentlemen_battlegrounds.html', primaryText: 'BG HUD öffnen',
      obsCopy: 'http://127.0.0.1:8114/gentlemen_battlegrounds.html?obs=1',
      keywords: 'hearthstone battlegrounds schlachtfeld power log 8114',
    },
    {
      id: 'wt-hud', tab: 'games', serviceId: 'warthunder',
      icon: '🛡️', name: 'War Thunder Panzer',
      desc: '1920×1080 Ground-Battles Overlay mit 4:3 Webcam & Live-Telemetrie (Gang, km/h, Crew, Stabi).',
      href: 'gentlemen_warthunder.html', primaryText: 'War Thunder HUD',
      obsCopy: 'http://127.0.0.1:8112/gentlemen_warthunder.html?obs=1',
      keywords: 'war thunder panzer tank 8111 8112 telemetry',
    },
    {
      id: 'darts-pack', tab: 'games', serviceId: 'darts',
      icon: '🎯', name: 'Gentlemen Darts 501',
      desc: '501 Darts Scoreboard für OBS (:8080) inklusive Smartphone-Touch-Eingabe und Teststation.',
      href: 'darts_overlay.html', primaryText: 'OBS-Overlay öffnen',
      obsCopy: 'http://127.0.0.1:8080/darts_overlay.html',
      secondary: [
        { text: 'Handy-Controller', href: 'darts_controller.html' },
        { text: 'Teststation', href: 'darts_teststation.html' },
      ],
      keywords: 'darts 501 scoreboard controller server 8080',
    },
    {
      id: 'wow-forever', tab: 'games', env: 'REINES OBS-OVERLAY',
      icon: '⚔️', name: 'World of Warcraft Forever',
      desc: 'WoW-Szenen-Overlay mit Pergament-Rahmen und abgestimmten UI-Ausschnitten (ohne Bridge).',
      href: 'gentlemen_wow_forever.html', primaryText: 'WoW-Overlay öffnen',
      obsCopy: 'gentlemen_wow_forever.html',
      keywords: 'wow world of warcraft mmo overlay',
    },

    // =========================================================================
    // STUDIO & CONTENT: VOD & YOUTUBE
    // =========================================================================
    {
      id: 'vod-clipper-tool', tab: 'studio', group: 'vod', badge: 'NEU', serviceId: 'vod-clipper',
      icon: '✂️', name: 'VOD Clipper · 9:16 KI-Highlights',
      desc: 'Lädt Twitch-VODs, findet Highlights über Chat + Audio + Whisper und exportiert 9:16 Clips per NVENC.',
      href: 'http://127.0.0.1:8765/', external: true, primaryText: 'Clipper öffnen (:8765)',
      keywords: 'vod clipper 8765 twitch highlights whisper nvenc 9:16 shorts reels',
    },
    {
      id: 'vod-cockpit', tab: 'studio', group: 'vod', env: 'TIMELINE · REGIE · STORY', liveEssential: true,
      icon: '🎬', name: 'Stream-Cockpit & VOD-Studio Pro',
      desc: 'Live-Ankündigungs-Story, Buzzer-Zeitstempel, Max-vs-Chris Scoreboard & FFmpeg VOD-Splitter.',
      href: 'gentlemen_stream_cockpit.html', primaryText: 'Cockpit öffnen',
      secondary: [
        { text: 'Live-Story', href: 'gentlemen_stream_cockpit.html#view-pre' },
        { text: 'Regie & Buzzer', href: 'gentlemen_stream_cockpit.html#view-prep' },
      ],
      keywords: 'vod splitter ffmpeg bat youtube upload story ankündigung buzzer cockpit',
    },
    {
      id: 'thumb-studio', tab: 'studio', group: 'vod', env: 'YOUTUBE & KI',
      icon: '🖼️', name: 'Thumbnail- & YouTube-SEO-Studio',
      desc: 'KI-Freisteller, Gesichter-Tresor, Video-Frame-Grabber & 500-Zeichen YouTube-Tags/Titel.',
      href: 'gentlemen_thumbnail_studio.html', primaryText: 'Thumbnail-Studio',
      secondary: [{ text: 'Massen-Updater (CLI)', infoModal: 'yt-updater' }],
      keywords: 'thumbnail youtube seo ki freisteller tags uploader',
    },

    // =========================================================================
    // STUDIO & CONTENT: PLANUNG & SOCIAL
    // =========================================================================
    {
      id: 'streamplan-pwa', tab: 'studio', group: 'planning', env: 'CLOUD PWA + LOKAL', liveEssential: true,
      icon: '📅', name: 'Wochen-Streamplan PWA',
      desc: 'Installierbare Wochenplan-App (d0ppelxp.workers.dev): Salon-Themes, Twitch-Cover & Gazette-Sync.',
      href: 'https://doppelxp-streamplan.d0ppelxp.workers.dev/', external: true, primaryText: 'Cloud PWA öffnen',
      obsCopy: 'gentlemen_streamplan_overlay.html?obs=1',
      secondary: [
        { text: 'Lokal / GitHub', href: 'index.html' },
        { text: '9:19 Overlay', href: 'gentlemen_streamplan_overlay.html' },
      ],
      keywords: 'streamplan wochenplan pwa workers sendeplan 9:16 16:9 mp4 gazette',
    },
    {
      id: 'gazette', tab: 'studio', group: 'planning', env: 'SONNTAGS-AUSGABE',
      icon: '📰', name: 'The Gentlemen Gazette',
      desc: 'Sonntags-Zeitung inkl. YouTube-Video-Import (@d0ppelxp), Respawn-Radio-Sync & HD-Export.',
      href: 'gentlemen_gazette.html', primaryText: 'Gazette öffnen',
      keywords: 'zeitung sonntag news youtube sync rss png export',
    },
    {
      id: 'story-studio', tab: 'studio', group: 'planning', badge: 'AKTUALISIERT', env: '1080×1920 STORY',
      icon: '📸', name: 'Minimal Instagram Story Studio',
      desc: '9:16 Editorial-Generator mit zoombarem Hintergrundfoto, IG-Safe-Zone-Overlay & Podcast-Sync.',
      href: 'gentlemen_story_generator.html', primaryText: 'Story-Studio öffnen',
      keywords: 'instagram story safe zone typografie hintergrund',
    },
    {
      id: 'viral-dist', tab: 'studio', group: 'planning', env: 'CROSS-POSTING',
      icon: '🚀', name: 'Viral-Verteiler & Cross-Posting',
      desc: 'Vorlagen für Reddit, X/Threads, TikTok, Instagram Reels, WhatsApp & 5-Tage-Clip-Plan.',
      href: 'gentlemen_viral_distributor.html', primaryText: 'Verteiler öffnen',
      keywords: 'viral reddit x threads tiktok reels whatsapp social',
    },
    {
      id: 'monthly-wrap', tab: 'studio', group: 'planning', env: '5 SLIDES · MP4',
      icon: '🎞️', name: 'Monatsrückblick Studio',
      desc: '5-Slide Rückblick (4:5 Feed, 9:16 Reel, 1:1) mit Twitch-, YouTube- & Podcast-Stats.',
      href: 'gentlemen_monthly_wrap.html', primaryText: 'Rückblick öffnen',
      keywords: 'monat rückblick wrap reel slides stats',
    },
    {
      id: 'mediakit', tab: 'studio', group: 'planning', env: 'SPONSOREN',
      icon: '💼', name: 'Sponsoren-, Media-Kit & Pitch-Studio',
      desc: '16:9 Media-Kit (PNG/PDF) + Pitch-Mails & Instagram-DMs für Marken-Kooperationen.',
      href: 'gentlemen_sponsor_mediakit.html', primaryText: 'Media-Kit öffnen',
      keywords: 'sponsor mediakit pitch pdf mail kooperation',
    },
    {
      id: 'gta-artwork', tab: 'studio', group: 'planning', serviceId: 'gta-artwork',
      icon: '🌴', name: 'Vice / GTA Artwork Generator',
      desc: 'Verwandelt Fotos per Workers AI oder OpenAI in stilisierte Open-World-Poster.',
      href: 'http://127.0.0.1:8789/', external: true, primaryText: 'Generator öffnen (:8789)',
      keywords: 'gta artwork vice city poster ai bild generator wrangler 8789',
    },

    // =========================================================================
    // STUDIO & CONTENT: PODCAST (RESPAWN RADIO)
    // =========================================================================
    {
      id: 'respawn-stories', tab: 'studio', group: 'podcast', env: 'CLOUD + WEB',
      icon: '🎧', name: 'Respawn Radio · To Stories Studio',
      desc: 'Lädt Folgen über RSS/Apple Podcasts und exportiert exakte 15s-Momente als 9:16 Video.',
      href: 'https://respawn-stories.d0ppelxp.workers.dev/', external: true, primaryText: 'Stories Worker',
      secondary: [{ text: 'Lokal-Datei', href: 'gentlemen_podcast_stories.html' }],
      keywords: 'podcast respawn radio stories rss apple mp4 15s reels',
    },
    {
      id: 'podcast-clips', tab: 'studio', group: 'podcast', env: 'AUDIOGRAMME',
      icon: '🎙️', name: 'Podcast-Clip & Audiogramm-Studio',
      desc: 'Erkennt Lacher/Highlights und rendert 9:16 Videos mit pulsierenden Max-&-Chris-Avataren.',
      href: 'gentlemen_podcast_growth_studio.html', primaryText: 'Clip-Studio öffnen',
      keywords: 'podcast shorts audiogramm waveform max chris untertitel',
    },
    {
      id: 'spotify-hub', tab: 'studio', group: 'podcast', env: 'BIO-LINK',
      icon: '🟢', name: 'Spotify Deep-Link & Aktuelle Folge',
      desc: 'Bio-Landingpage zur direkten Öffnung in Spotify + Weiterleitung zur neuesten Episode.',
      href: 'gentlemen_podcast_hub.html', primaryText: 'Bio-Hub öffnen',
      secondary: [{ text: 'Neueste Folge', href: 'podcast_latest.html' }],
      keywords: 'spotify deep link bio hub podcast latest redirect',
    },

    // =========================================================================
    // STUDIO & CONTENT: COMMUNITY, GAMES & 3D
    // =========================================================================
    {
      id: 'chat-games', tab: 'studio', group: 'community', badge: 'AKTUALISIERT', env: 'CHAT-GAMES',
      icon: '🦆', name: 'Fasanenjagd, Wordle & Live-Übersetzer',
      desc: 'Fasanenjagd & Stash-Game (gekoppelt mit der Salon-Rechnung), Salon-Wordle & Chat-Übersetzer.',
      href: 'gentlemen_chat_game.html', primaryText: 'Fasanenjagd',
      obsCopy: 'gentlemen_chat_game.html',
      secondary: [
        { text: 'Wordle', href: 'gentlemen_wordle.html' },
        { text: 'Übersetzer', href: 'gentlemen_translator.html' },
      ],
      keywords: 'fasan pheasant wordle quiz chat game uebersetzer translator stash',
    },
    {
      id: 'showcases', tab: 'studio', group: 'community', env: 'SALON SPECIALS',
      icon: '⌚', name: 'Gentlemen Ledger, Uhren & Tresor',
      desc: 'Punkte-/Kassenbuch (?channel=d0ppelxp), Luxusuhren-Galerie & digitaler Tresor.',
      href: 'gentlemen_ledger.html?channel=d0ppelxp', primaryText: 'Ledger öffnen',
      obsCopy: 'gentlemen_ledger.html?channel=d0ppelxp',
      secondary: [
        { text: 'Uhren', href: 'gentlemen_watches.html' },
        { text: 'Tresor', href: 'tresor_showcase.html' },
      ],
      keywords: 'ledger uhren watches tresor showcase',
    },
    {
      id: 'avatar-3d', tab: 'studio', group: 'community', env: 'THREE.JS / 3DGS',
      icon: '🤵', name: 'Chris 3D-Avatar, KI-Prototyp & Mesh-Viewer',
      desc: 'Interaktiver 3D-Avatar für OBS, Gaussian-Splatting-Viewer & KI-Brain-Prototyp.',
      href: 'obs_3d_avatar.html', primaryText: 'OBS 3D-Avatar',
      obsCopy: 'obs_3d_avatar.html',
      secondary: [
        { text: 'KI-Avatar', href: 'gentlemen_ai_avatar_prototype.html' },
        { text: '3D-Mesh', href: 'chris_3d_viewer.html' },
        { text: '3DGS', href: 'chris_3dgs_viewer.html' },
      ],
      keywords: '3d avatar mesh glb gaussian splatting ki chris',
    },

    // =========================================================================
    // STUDIO & CONTENT: BRANDING & HARDWARE
    // =========================================================================
    {
      id: 'emotes-badges', tab: 'studio', group: 'brand', env: 'TWITCH & DISCORD',
      icon: '😎', name: 'Emotes & Sub-Badges Studio',
      desc: 'Erzeugt freigestellte Emotes & Treue-Abzeichen in allen Pflichtgrößen.',
      href: 'gentlemen_emotes_studio.html', primaryText: 'Emotes-Studio',
      secondary: [{ text: 'Sub-Badges', href: 'gentlemen_sub_badges.html' }],
      keywords: 'emotes sub badges studio abzeichen freisteller',
    },
    {
      id: 'channel-banners', tab: 'studio', group: 'brand', env: 'KANAL-GRAFIKEN',
      icon: '🏛️', name: 'YouTube-, Twitch-Banner & Endcards',
      desc: 'Kanal-Header und Outro-Tafeln im einheitlichen Racing-Green-&-Gold-Design.',
      href: 'gentlemen_youtube_banner.html', primaryText: 'YT-Banner',
      secondary: [
        { text: 'Twitch-Banner', href: 'gentlemen_twitch_banner.html' },
        { text: 'YT-Endcard', href: 'gentlemen_youtube_endcard.html' },
      ],
      keywords: 'banner youtube twitch endcard grafik header',
    },
    {
      id: 'streamdeck-discord', tab: 'studio', group: 'brand', env: 'ICONS & DISCORD',
      icon: '🎛️', name: 'Stream Deck Icons & Discord Assets',
      desc: 'Alle maßgeschneiderten Stream-Deck-Tasten und Discord-Rollen-/Trenner-Grafiken.',
      href: 'streamdeck_gallery.html', primaryText: 'Stream Deck Icons',
      secondary: [{ text: 'Discord Assets', href: 'discord_assets/discord_assets_gallery.html' }],
      keywords: 'streamdeck icons tasten discord banner rollen galerie',
    },
  ];

  const INFO_MODALS = {
    'yt-updater': {
      title: 'YouTube Thumbnail Massen-Updater (CLI)',
      body:
        'Pfad: C:\\Users\\chris\\.gemini\\antigravity\\scratch\\youtube-thumbnail-manager\n\n' +
        'Ablauf im Terminal:\n' +
        '1. python thumbnail_manager.py export   (Videos als videos.csv + new_thumbnails/ anlegen)\n' +
        '2. Neue Bilder nach Video-ID benennen und in new_thumbnails/ legen\n' +
        '3. python thumbnail_manager.py apply --dry-run   (vorab prüfen)\n' +
        '4. python thumbnail_manager.py apply             (auf @d0ppelxp hochladen)\n\n' +
        'Voraussetzung: client_secrets.json im Ordner.',
    },
    'ytmd': {
      title: 'YTMD Adblock & Music Bridge',
      body:
        '• Adblock-Launcher: C:\\Users\\chris\\.gemini\\antigravity\\scratch\\ytmd-adblock\\launcher.mjs\n' +
        '  Startet YouTube Music Desktop mit --remote-debugging-port=9333 und blockiert Werbung.\n' +
        '  Direkt in der Live-Zentrale per 1-Klick startbar.\n\n' +
        '• Overlay-APIs: YTM Companion (:9863) & Gentlemen Music Bridge (:8974)\n' +
        '• Bridge EXE: github_deploy\\gentlemen_music_bridge.exe',
    },
    'obs-setup': {
      title: 'OBS Theme & Advanced Scene Switcher Setup',
      body:
        '1. Yami Gentlemen OBS-Theme (obs_theme/Yami_Gentlemen.ovt):\n' +
        '   Datei nach %APPDATA%\\obs-studio\\themes\\ kopieren und in OBS unter\n' +
        '   Einstellungen -> Erscheinungsbild -> Thema auswählen.\n\n' +
        '2. Auto-Just-Chatting Makro (obs_advss_auto_just_chatting.json):\n' +
        '   In OBS unter Werkzeuge -> Advanced Scene Switcher -> Makros -> Importieren\n' +
        '   einfügen. Wechselt bei Spielende/Crash automatisch zurück zu Just Chatting.',
    },
    'hub-help': {
      title: 'Lokalen Suite-Hub (Port 8790) einrichten',
      body:
        'Aus Browser-Sicherheitsgründen übernimmt der lokale Suite-Hub (127.0.0.1:8790) das Starten, Stoppen und Status-Prüfen lokaler Programme:\n\n' +
        '1. Einmalig unsichtbaren Autostart aktivieren (empfohlen):\n' +
        '   C:\\Users\\chris\\.gemini\\antigravity\\scratch\\suite-hub\\install-autostart.cmd doppelklicken.\n\n' +
        '2. Oder komplett mit allen Stream-Apps starten:\n' +
        '   C:\\Users\\chris\\.gemini\\antigravity\\scratch\\streaming-suite\\Start_Streaming_Suite.bat\n\n' +
        'Sobald der Hub läuft, funktioniert die Live-Steuerung sowohl auf http://127.0.0.1:8790/ als auch auf GitHub Pages.',
    },
  };

  let activeTab = loadSavedTab();
  let obsSubfilter = 'all';
  let studioSubfilter = 'all';
  let searchQuery = '';
  let hubOnline = false;
  let lastStatus = null;
  const busyIds = new Set();

  function loadSavedTab() {
    const hash = location.hash.replace(/^#tab-/, '');
    if (['live', 'obs', 'games', 'studio'].includes(hash)) return hash;
    try {
      const saved = localStorage.getItem(TAB_KEY);
      if (['live', 'obs', 'games', 'studio'].includes(saved)) return saved;
    } catch { /* ignore */ }
    return 'live';
  }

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
    el._t = setTimeout(() => { el.className = 'toast'; }, 2700);
  }

  function copyText(txt, okLabel = '✓ Kopiert:') {
    if (!navigator.clipboard) {
      showToast(txt);
      return;
    }
    navigator.clipboard.writeText(txt).then(
      () => showToast(`${okLabel} ${txt}`),
      () => showToast('Kopieren fehlgeschlagen', true),
    );
  }

  function resolveRelativeUrl(rel) {
    if (!rel) return '';
    if (rel.startsWith('http://') || rel.startsWith('https://')) return rel;
    if (location.protocol === 'http:' && (location.hostname === '127.0.0.1' || location.hostname === 'localhost')) {
      return `${location.origin}/${rel}`;
    }
    return `${GH_PAGES_BASE}${rel}`;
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

  function getServicesList() {
    return lastStatus?.services || SERVICE_FALLBACK;
  }

  function getServiceStatus(serviceId) {
    if (!serviceId) return null;
    return getServicesList().find((s) => s.id === serviceId) || null;
  }

  function formatServiceMeta(svc) {
    if (!svc) return '';
    if (!hubOnline) {
      return svc.port ? `Port :${svc.port}` : 'Desktop-App';
    }
    if (svc.running) {
      if (svc.id === 'obs-studio') {
        return svc.portOpen ? `Aktiv · WS :${svc.port}` : 'OBS läuft (WS aus)';
      }
      if (svc.id === 'ytmd-adblock') {
        return svc.portOpen ? 'Adblock + YTMD (:9333)' : (svc.altPorts?.[9863] ? 'YTMD ohne Adblock' : 'Aktiv');
      }
      if (svc.id === 'kitchen-multicam' && svc.extra?.roomId) {
        return `Läuft :${svc.port} · Raum ${svc.extra.roomId}`;
      }
      return svc.port ? `Läuft · :${svc.port}` : 'Läuft';
    }
    return svc.port ? `Aus · :${svc.port}` : 'Aus';
  }

  function renderServiceRow(svc) {
    const busy = busyIds.has(svc.id);
    const dotCls = !hubOnline ? 'unknown' : (svc.running ? 'on' : 'off');
    const openHref = svc.cloudUrl || svc.openUrl || null;

    let toggleBtn = '';
    if (svc.running && svc.canStop) {
      toggleBtn = `<button type="button" class="btn btn-xs btn-stop" data-svc-stop="${svc.id}" ${busy ? 'disabled' : ''}>${busy ? '…' : 'Stopp'}</button>`;
    } else if (!svc.running && svc.canStart) {
      toggleBtn = `<button type="button" class="btn btn-xs btn-start" data-svc-start="${svc.id}" ${!hubOnline || busy ? 'disabled' : ''}>${busy ? '…' : 'Start'}</button>`;
    }

    return `
      <div class="svc-row ${svc.running ? 'on' : ''}">
        <div class="svc-row-info">
          <span class="dot ${dotCls}"></span>
          <div style="min-width:0;">
            <div class="svc-row-title">${escapeHtml(svc.name)}</div>
            <div class="svc-row-meta">${escapeHtml(formatServiceMeta(svc))}</div>
          </div>
        </div>
        <div class="svc-row-actions">
          ${toggleBtn}
          ${openHref ? `<a href="${escapeHtml(openHref)}" target="_blank" rel="noopener" class="btn btn-xs">Öffnen</a>` : ''}
          ${svc.lanUrl ? `<button type="button" class="btn btn-xs" data-copy-url="${escapeHtml(svc.lanUrl)}" title="Handy-LAN-Link kopieren">LAN</button>` : ''}
          ${hubOnline && svc.category !== 'core' ? `<button type="button" class="btn btn-xs btn-ghost" data-svc-log="${svc.id}" title="Log anzeigen">Log</button>` : ''}
        </div>
      </div>`;
  }

  function renderToolCard(t) {
    const svc = t.serviceId ? getServiceStatus(t.serviceId) : null;
    const extAttr = t.external ? ' target="_blank" rel="noopener"' : '';
    const busy = svc ? busyIds.has(svc.id) : false;

    let rightPill = '';
    if (svc) {
      const lbl = !hubOnline ? (svc.port ? `:${svc.port}` : 'Lokal') : (svc.running ? '● Läuft' : '○ Aus');
      const cls = !hubOnline ? 'port' : (svc.running ? 'on' : 'off');
      rightPill = `<span class="pill ${cls}">${escapeHtml(lbl)}</span>`;
    } else if (t.badge === 'NEU') {
      rightPill = `<span class="pill new">NEU</span>`;
    } else if (t.badge) {
      rightPill = `<span class="pill">${escapeHtml(t.badge)}</span>`;
    }

    const svcControls = svc
      ? (() => {
          if (svc.running && svc.canStop) {
            return `<button type="button" class="btn btn-sm btn-stop" data-svc-stop="${svc.id}" ${busy ? 'disabled' : ''}>${busy ? '…' : '⏹ Stopp'}</button>`;
          }
          if (!svc.running && svc.canStart) {
            return `<button type="button" class="btn btn-sm btn-start" data-svc-start="${svc.id}" ${!hubOnline || busy ? 'disabled' : ''}>${busy ? 'Startet…' : '▶ Start'}</button>`;
          }
          return '';
        })()
      : '';

    const obsBtn = t.obsCopy
      ? `<button type="button" class="btn btn-sm" data-copy-obs="${t.id}" title="OBS Browser-Quellen-URL kopieren">📋 OBS-URL</button>`
      : '';

    const secHtml = (t.secondary || []).map((s) => {
      if (s.infoModal) {
        return `<button type="button" class="btn btn-xs btn-ghost" data-info-modal="${s.infoModal}">${escapeHtml(s.text)}</button>`;
      }
      if (s.copyObsTarget) {
        return `<button type="button" class="btn btn-xs btn-ghost" data-copy-url="${escapeHtml(resolveRelativeUrl(s.copyObsTarget))}">📋 ${escapeHtml(s.text)}</button>`;
      }
      const sExt = s.external ? ' target="_blank" rel="noopener"' : '';
      return `<a href="${escapeHtml(s.href)}" class="btn btn-xs btn-ghost"${sExt}>${escapeHtml(s.text)}</a>`;
    }).join('');

    const subLabel = svc ? (svc.port ? `Port :${svc.port}` : 'Lokaler Dienst') : (t.env || '');

    return `
      <article class="card${svc?.running ? ' svc-running' : ''}">
        <div style="display:flex;flex-direction:column;gap:8px;">
          <div class="card-top">
            <div class="card-title-wrap">
              <div class="card-icon">${t.icon}</div>
              <div style="min-width:0;">
                <div class="card-title">${escapeHtml(t.name)}</div>
                ${subLabel ? `<div class="card-sub">${escapeHtml(subLabel)}</div>` : ''}
              </div>
            </div>
            ${rightPill}
          </div>
          <p class="card-desc">${escapeHtml(t.desc)}</p>
        </div>

        <div style="display:flex;flex-direction:column;gap:8px;">
          <div class="card-actions">
            ${svcControls}
            <a href="${escapeHtml(t.href)}" class="btn btn-sm btn-gold btn-main"${extAttr}>${escapeHtml(t.primaryText)}</a>
            ${obsBtn}
          </div>
          ${secHtml ? `<div class="card-sublinks">${secHtml}</div>` : ''}
        </div>
      </article>`;
  }

  function renderGameCard(t) {
    const svc = getServiceStatus(t.serviceId);
    const extraSvc = t.extraServiceId ? getServiceStatus(t.extraServiceId) : null;
    const busy = svc ? busyIds.has(svc.id) : false;

    const statusBlock = svc
      ? (() => {
          const on = Boolean(svc.running);
          const cls = on ? 'on' : '';
          const txt = !hubOnline ? `Port :${svc.port}` : (on ? `● Läuft (:${svc.port})` : `○ Aus (:${svc.port})`);
          const actionBtn = on
            ? (svc.canStop ? `<button type="button" class="btn btn-xs btn-stop" data-svc-stop="${svc.id}" ${busy ? 'disabled' : ''}>${busy ? '…' : 'Stopp'}</button>` : '')
            : (svc.canStart ? `<button type="button" class="btn btn-xs btn-start" data-svc-start="${svc.id}" ${!hubOnline || busy ? 'disabled' : ''}>${busy ? '…' : 'Start'}</button>` : '');
          const logBtn = hubOnline ? `<button type="button" class="btn btn-xs btn-ghost" data-svc-log="${svc.id}">Log</button>` : '';
          const lanBtn = svc.lanUrl ? `<button type="button" class="btn btn-xs btn-ghost" data-copy-url="${escapeHtml(svc.lanUrl)}">📱 LAN</button>` : '';
          return `
            <div class="bridge-bar">
              <span class="bridge-status ${cls}">${escapeHtml(txt)}</span>
              <div style="display:flex;gap:5px;">${actionBtn}${lanBtn}${logBtn}</div>
            </div>`;
        })()
      : `<div class="bridge-bar"><span class="bridge-status">Reines OBS-Overlay · kein lokaler Server</span></div>`;

    const extraSvcRow = extraSvc
      ? (() => {
          const eBusy = busyIds.has(extraSvc.id);
          const eOn = Boolean(extraSvc.running);
          const eBtn = eOn
            ? `<button type="button" class="btn btn-xs btn-stop" data-svc-stop="${extraSvc.id}" ${eBusy ? 'disabled' : ''}>Stopp</button>`
            : `<button type="button" class="btn btn-xs btn-start" data-svc-start="${extraSvc.id}" ${!hubOnline || eBusy ? 'disabled' : ''}>Start</button>`;
          return `
            <div class="bridge-bar" style="margin-top:-2px;">
              <span class="bridge-status ${eOn ? 'on' : ''}">${eOn ? '●' : '○'} ${escapeHtml(extraSvc.name)} (Strg+D)</span>
              ${eBtn}
            </div>`;
        })()
      : '';

    const secHtml = (t.secondary || []).map((s) => {
      if (s.copyObsTarget) {
        return `<button type="button" class="btn btn-xs btn-ghost" data-copy-url="${escapeHtml(resolveRelativeUrl(s.copyObsTarget))}">📋 ${escapeHtml(s.text)}</button>`;
      }
      return `<a href="${escapeHtml(s.href)}" class="btn btn-xs btn-ghost">${escapeHtml(s.text)}</a>`;
    }).join('');

    const rightPill = t.badge === 'NEU'
      ? '<span class="pill new">NEU</span>'
      : (t.badge ? `<span class="pill">${escapeHtml(t.badge)}</span>` : '');

    return `
      <article class="card${svc?.running || extraSvc?.running ? ' svc-running' : ''}">
        <div style="display:flex;flex-direction:column;gap:8px;">
          <div class="card-top">
            <div class="card-title-wrap">
              <div class="card-icon">${t.icon}</div>
              <div>
                <div class="card-title">${escapeHtml(t.name)}</div>
                <div class="card-sub">${svc ? `Bridge :${svc.port}` : 'OBS-Szene'}</div>
              </div>
            </div>
            ${rightPill}
          </div>
          <p class="card-desc">${escapeHtml(t.desc)}</p>
        </div>

        <div style="display:flex;flex-direction:column;gap:8px;">
          ${statusBlock}
          ${extraSvcRow}
          <div class="card-actions">
            <a href="${escapeHtml(t.href)}" class="btn btn-sm btn-gold btn-main">${escapeHtml(t.primaryText)}</a>
            ${t.obsCopy ? `<button type="button" class="btn btn-sm" data-copy-obs="${t.id}">📋 OBS-URL</button>` : ''}
          </div>
          ${secHtml ? `<div class="card-sublinks">${secHtml}</div>` : ''}
        </div>
      </article>`;
  }

  function renderVerticalTile(t) {
    return `
      <div class="vert-tile">
        <div class="vert-tile-head">
          <span>${t.icon} ${escapeHtml(t.name)}</span>
          <span class="pill">9:16</span>
        </div>
        <div class="card-actions">
          <a href="${escapeHtml(t.href)}" class="btn btn-sm btn-gold btn-main">Vorschau</a>
          <button type="button" class="btn btn-sm" data-copy-obs="${t.id}">📋 OBS-URL</button>
        </div>
      </div>`;
  }

  // =========================================================================
  // PARTIAL LIVE UPDATES (erhält Fokus & Cursor im Notizblock!)
  // =========================================================================
  function updateHeaderAndBadges() {
    const services = getServicesList();
    const runningCount = services.filter((s) => s.running).length;
    const pill = document.getElementById('hubStatusBadge');
    const offlineNotice = document.getElementById('hubOfflineNotice');
    const gamesBadge = document.getElementById('badgeGamesActive');

    if (pill) {
      if (hubOnline) {
        pill.className = 'hub-pill online';
        pill.textContent = `● Hub aktiv · ${runningCount} laufen`;
      } else {
        pill.className = 'hub-pill offline';
        pill.textContent = '○ Hub offline';
      }
    }
    if (offlineNotice) {
      offlineNotice.classList.toggle('show', !hubOnline);
    }

    const activeGames = services.filter((s) => s.category === 'game' && s.running).length;
    if (gamesBadge) {
      gamesBadge.style.display = activeGames > 0 ? 'inline-block' : 'none';
      gamesBadge.textContent = String(activeGames);
    }
  }

  function refreshLiveDynamicRegions() {
    const coreMount = document.getElementById('coreServicesMount');
    const extraMount = document.getElementById('activeExtrasMount');
    const essMount = document.getElementById('liveEssentialsMount');
    const lanLabel = document.getElementById('lblLanIp');

    const services = getServicesList();
    if (lanLabel) {
      lanLabel.textContent = hubOnline && lastStatus?.lanIp
        ? `LAN: ${lastStatus.lanIp}`
        : 'LAN-IP nur mit lokalem Hub';
    }

    if (coreMount) {
      const coreList = services.filter((s) => s.category === 'core' || s.category === 'audio');
      coreMount.innerHTML = coreList.map(renderServiceRow).join('');
    }

    if (extraMount) {
      const activeExtras = services.filter((s) => (s.category === 'game' || s.category === 'studio') && s.running);
      if (activeExtras.length) {
        extraMount.classList.add('show');
        extraMount.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:12px;font-weight:700;color:#9df0b6;">● Aktive Game- &amp; Studio-Server</span>
            <span style="font-size:11px;color:var(--muted);">${activeExtras.length} aktiv</span>
          </div>
          <div class="svc-list">${activeExtras.map(renderServiceRow).join('')}</div>`;
      } else {
        extraMount.classList.remove('show');
        extraMount.innerHTML = '';
      }
    }

    if (essMount) {
      const essentials = TOOLS.filter((t) => t.liveEssential);
      essMount.innerHTML = essentials.map(renderToolCard).join('');
    }
  }

  // =========================================================================
  // VIEW RENDERER
  // =========================================================================
  function renderLiveView(mount) {
    mount.innerHTML = `
      <div class="live-grid">
        <div class="live-col">
          <section class="panel">
            <div class="panel-head">
              <div>
                <div class="panel-title">⚡ Heute streamen</div>
                <div class="panel-sub">1-Klick-Start für das passende Setup · <span id="lblLanIp">LAN wird geprüft…</span></div>
              </div>
              <button type="button" class="btn btn-xs btn-ghost" id="btnRefreshHub">🔄 Prüfen</button>
            </div>

            <div class="mode-grid">
              <button type="button" class="mode-btn primary" data-preset="standard">
                <div class="mode-btn-top"><span>🎬 Standard-Stream</span><span>→</span></div>
                <div class="mode-btn-desc">Startet OBS Audiomixer &amp; YTMD Adblock</div>
              </button>
              <button type="button" class="mode-btn" data-preset="kitchen">
                <div class="mode-btn-top"><span>🍳 Koch-Stream</span><span>→</span></div>
                <div class="mode-btn-desc">Mixer, Kitchen Multi-Cam &amp; YTMD Adblock</div>
              </button>
              <button type="button" class="mode-btn" data-preset="post-stream">
                <div class="mode-btn-top"><span>✂️ Nach dem Stream</span><span>→</span></div>
                <div class="mode-btn-desc">Startet VOD Clipper (:8765) für 9:16 Clips</div>
              </button>
            </div>

            <div class="quick-bar">
              <button type="button" class="btn btn-sm" id="btnRefreshObsSources" title="Lädt alle lokalen OBS-Browserquellen ohne Neustart neu">🔄 OBS-Quellen neu laden</button>
              <button type="button" class="btn btn-sm btn-stop" data-preset="stop-all">⏹ Alle Helfer stoppen</button>
              <button type="button" class="btn btn-sm btn-ghost" id="btnHubHelp">❓ Einrichtung</button>
            </div>
          </section>

          <div id="activeExtrasMount" class="active-extra-box"></div>

          <section class="panel">
            <div class="panel-head">
              <div>
                <div class="panel-title">🎯 Für heute Abend</div>
                <div class="panel-sub">Die wichtigsten Werkzeuge vor, während und nach dem Stream</div>
              </div>
              <button type="button" class="btn btn-xs btn-ghost" data-jump-tab="obs">Alle Overlays →</button>
            </div>
            <div id="liveEssentialsMount" class="essentials-grid"></div>
          </section>
        </div>

        <div class="live-col">
          <section class="panel">
            <div class="panel-head">
              <div>
                <div class="panel-title">🎛️ Basis-Systeme &amp; Audio</div>
                <div class="panel-sub">Live-Status der Stream-Infrastruktur</div>
              </div>
            </div>
            <div id="coreServicesMount" class="svc-list"></div>
          </section>

          <section class="panel">
            <div class="panel-head">
              <div class="panel-title">📝 Schnell-Notizen</div>
              <span style="font-size:10.5px;color:var(--ok);" id="lblSavedStatus">✓ Automatisch gespeichert</span>
            </div>
            <textarea id="dashboardNotes" class="notes-input" placeholder="Ideen für Streams, Podcast-Folgen, Sponsoren oder To-Dos..."></textarea>

            <div style="padding-top:4px;">
              <div style="font-size:11px;font-weight:700;color:var(--muted);margin-bottom:7px;">🔗 1-Klick Kanal- &amp; Cloud-Links kopieren</div>
              <div class="links-grid">
                <button type="button" class="btn btn-xs" data-copy="https://www.twitch.tv/d0ppelxp">🟣 Twitch-Kanal</button>
                <button type="button" class="btn btn-xs" data-copy="https://www.youtube.com/@d0ppelxp?sub_confirmation=1">▶️ YouTube Abo-Link</button>
                <button type="button" class="btn btn-xs" data-copy="https://doppelxp-streamplan.d0ppelxp.workers.dev/">📅 Streamplan PWA</button>
                <button type="button" class="btn btn-xs" data-copy="https://kitchen-cam.d0ppelxp.workers.dev/">🍳 Kitchen Cam Cloud</button>
                <button type="button" class="btn btn-xs" data-copy="https://open.spotify.com/show/4HeBHtKdjlWtfh7a76U110?si=111f79dbe4094dd2">🟢 Spotify Podcast</button>
                <button type="button" class="btn btn-xs" data-copy="https://discord.gg/8aWnbTwJTM">💬 Discord Salon</button>
                <button type="button" class="btn btn-xs" data-copy="https://christophriemer93-stack.github.io/doppelxpstreamoverlay/gentlemen_master_dashboard.html">🏛️ GitHub Suite-Link</button>
                <button type="button" class="btn btn-xs" data-copy="#DoppelXP #TheGentlemenSalon #MaxUndChris #TwitchDE">🏷️ Standard-Hashtags</button>
              </div>
            </div>
          </section>
        </div>
      </div>`;

    refreshLiveDynamicRegions();
    bindNotesBox();
  }

  function renderObsView(mount) {
    const obsTools = TOOLS.filter((t) => t.tab === 'obs');
    const chipsHtml = OBS_SUBFILTERS.map((f) => {
      const cnt = f.id === 'all' ? obsTools.length : obsTools.filter((t) => t.group === f.id).length;
      const active = obsSubfilter === f.id ? ' active' : '';
      return `<button type="button" class="chip${active}" data-obs-filter="${f.id}">${escapeHtml(f.label)} <span class="chip-cnt">${cnt}</span></button>`;
    }).join('');

    const showGroup = (g) => obsSubfilter === 'all' || obsSubfilter === g;
    const sections = [];

    if (showGroup('scenes')) {
      const items = obsTools.filter((t) => t.group === 'scenes');
      sections.push(`
        <section class="section-block">
          <div class="section-head">
            <h2>🎬 16:9 Szenen &amp; Einblendungen</h2>
            <span>1920×1080 Browser-Quellen für OBS Studio</span>
          </div>
          <div class="cards-grid">${items.map(renderToolCard).join('')}</div>
        </section>`);
    }

    if (showGroup('se')) {
      const items = obsTools.filter((t) => t.group === 'se');
      sections.push(`
        <section class="section-block">
          <div class="section-head">
            <h2>⚡ StreamElements Custom Widgets</h2>
            <span>7TV v3 Chat, Subathon, Schneefall, Reaction &amp; Alerts</span>
          </div>
          <div class="cards-grid">${items.map(renderToolCard).join('')}</div>
        </section>`);
    }

    if (showGroup('vertical')) {
      const guide = obsTools.find((t) => t.id === 'vert-studio');
      const tiles = obsTools.filter((t) => t.isVerticalTile);
      sections.push(`
        <section class="section-block">
          <div class="section-head">
            <h2>📱 Vertikal (9:16 · Aitum &amp; TikTok Live)</h2>
            <span>Teststation + alle 6 fertigen 1080×1920 Szenen</span>
          </div>
          ${guide ? `<div class="cards-grid" style="margin-bottom:4px;">${renderToolCard(guide)}</div>` : ''}
          <div class="vertical-grid">${tiles.map(renderVerticalTile).join('')}</div>
        </section>`);
    }

    if (showGroup('setup')) {
      const items = obsTools.filter((t) => t.group === 'setup');
      sections.push(`
        <section class="section-block">
          <div class="section-head">
            <h2>⚙️ OBS Studio Theme &amp; Automatisierung</h2>
            <span>Oberflächen-Theme &amp; Advanced Scene Switcher Makro</span>
          </div>
          <div class="cards-grid">${items.map(renderToolCard).join('')}</div>
        </section>`);
    }

    mount.innerHTML = `
      <div class="subfilter-bar">
        <div class="chip-group">${chipsHtml}</div>
        <button type="button" class="btn btn-sm" id="btnRefreshObsSources">🔄 OBS-Quellen neu laden</button>
      </div>
      ${sections.join('')}`;
  }

  function renderGamesView(mount) {
    const games = TOOLS.filter((t) => t.tab === 'games');
    const services = getServicesList();
    const activeGames = services.filter((s) => s.category === 'game' && s.running);

    mount.innerHTML = `
      <div class="subfilter-bar">
        <div>
          <span style="font-size:15px;font-weight:700;font-family:var(--font-serif);">🎮 Spiel-Bridges &amp; Live-HUDs</span>
          <span style="font-size:11.5px;color:var(--muted);margin-left:8px;">Bridge starten und OBS-URL direkt pro Spiel kopieren</span>
        </div>
        <div style="display:flex;gap:8px;align-items:center;">
          ${activeGames.length ? `<span class="pill on">${activeGames.length} aktiv</span>` : '<span class="pill">Keine Bridge aktiv</span>'}
          <button type="button" class="btn btn-sm" id="btnRefreshHub">🔄 Prüfen</button>
        </div>
      </div>
      <div class="cards-grid">${games.map(renderGameCard).join('')}</div>`;
  }

  function renderStudioView(mount) {
    const items = TOOLS.filter((t) => t.tab === 'studio');
    const chipsHtml = STUDIO_SUBFILTERS.map((f) => {
      const cnt = f.id === 'all' ? items.length : items.filter((t) => t.group === f.id).length;
      const active = studioSubfilter === f.id ? ' active' : '';
      return `<button type="button" class="chip${active}" data-studio-filter="${f.id}">${escapeHtml(f.label)} <span class="chip-cnt">${cnt}</span></button>`;
    }).join('');

    const showGroup = (g) => studioSubfilter === 'all' || studioSubfilter === g;
    const groupsMeta = [
      { id: 'vod', title: '✂️ VOD, Schnitt & YouTube SEO', sub: 'VOD Clipper (:8765), Stream-Cockpit & Thumbnail-Studio' },
      { id: 'planning', title: '📅 Planung, Gazette & Social', sub: 'Wochenplan, Sonntags-Gazette, Instagram Stories & Media-Kit' },
      { id: 'podcast', title: '🎧 Podcast (Respawn Radio)', sub: 'Audiogramme, 9:16 Stories & Spotify Bio-Links' },
      { id: 'community', title: '🎲 Community, Chat-Games & 3D', sub: 'Fasanenjagd, Wordle, Ledger, Uhren & Chris 3D-Avatar' },
      { id: 'brand', title: '🎨 Branding, Emotes & Hardware', sub: 'Emotes, Sub-Badges, Kanal-Banner, Stream Deck & Discord' },
    ];

    const sections = groupsMeta
      .filter((gm) => showGroup(gm.id))
      .map((gm) => {
        const matched = items.filter((t) => t.group === gm.id);
        return `
          <section class="section-block">
            <div class="section-head">
              <h2>${gm.title}</h2>
              <span>${escapeHtml(gm.sub)}</span>
            </div>
            <div class="cards-grid">${matched.map(renderToolCard).join('')}</div>
          </section>`;
      });

    mount.innerHTML = `
      <div class="subfilter-bar">
        <div class="chip-group">${chipsHtml}</div>
      </div>
      ${sections.join('')}`;
  }

  function renderSearchView(mount) {
    const q = searchQuery.trim().toLowerCase();
    const matchedServices = getServicesList().filter((s) => {
      const hay = `${s.name} ${s.description} ${s.port || ''} ${s.id}`.toLowerCase();
      return hay.includes(q);
    });
    const matchedTools = TOOLS.filter((t) => {
      const hay = `${t.name} ${t.desc} ${t.env || ''} ${t.keywords || ''} ${t.href} ${t.badge || ''}`.toLowerCase();
      return hay.includes(q);
    });

    if (!matchedServices.length && !matchedTools.length) {
      mount.innerHTML = `
        <div class="empty-state">
          <div style="font-size:14px;color:var(--cream);font-weight:700;">Keine Treffer für „${escapeHtml(searchQuery)}“</div>
          <div>Suche nach Spielnamen (PoE2, Fortnite, Darts), Ports (8765, 8120) oder Overlays (Ban, Rechnung, 7TV, 9:16).</div>
          <button type="button" class="btn btn-sm btn-gold" id="btnResetSearch">Suche zurücksetzen</button>
        </div>`;
      return;
    }

    const svcBlock = matchedServices.length
      ? `
        <section class="section-block">
          <div class="section-head">
            <h2>⚡ Lokale Dienste &amp; Bridges</h2>
            <span>${matchedServices.length} Treffer</span>
          </div>
          <div class="svc-list">${matchedServices.map(renderServiceRow).join('')}</div>
        </section>`
      : '';

    const toolBlock = matchedTools.length
      ? `
        <section class="section-block">
          <div class="section-head">
            <h2>🧰 Tools, Overlays &amp; Studios</h2>
            <span>${matchedTools.length} Treffer</span>
          </div>
          <div class="cards-grid">${matchedTools.map((t) => (t.tab === 'games' ? renderGameCard(t) : renderToolCard(t))).join('')}</div>
        </section>`
      : '';

    mount.innerHTML = `
      <div class="subfilter-bar">
        <span style="font-size:13px;color:var(--muted);">Suchergebnisse für <strong style="color:var(--gold-hi);">„${escapeHtml(searchQuery)}“</strong></span>
        <button type="button" class="btn btn-xs btn-ghost" id="btnResetSearch">✕ Suche schließen (Esc)</button>
      </div>
      ${svcBlock}
      ${toolBlock}`;
  }

  function renderActiveView({ preserveNotesFocus = false } = {}) {
    updateHeaderAndBadges();

    const searchWrap = document.getElementById('searchBoxWrap');
    if (searchWrap) {
      searchWrap.classList.toggle('has-query', Boolean(searchQuery.trim()));
    }

    document.querySelectorAll('.nav-tab[data-tab]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-tab') === activeTab && !searchQuery.trim());
    });

    const mount = document.getElementById('viewMount');
    if (!mount) return;

    if (searchQuery.trim()) {
      renderSearchView(mount);
      return;
    }

    if (activeTab === 'live') {
      if (preserveNotesFocus && document.getElementById('coreServicesMount')) {
        refreshLiveDynamicRegions();
      } else {
        renderLiveView(mount);
      }
    } else if (activeTab === 'obs') {
      renderObsView(mount);
    } else if (activeTab === 'games') {
      renderGamesView(mount);
    } else if (activeTab === 'studio') {
      renderStudioView(mount);
    }
  }

  function bindNotesBox() {
    const notesEl = document.getElementById('dashboardNotes');
    const statusEl = document.getElementById('lblSavedStatus');
    if (!notesEl) return;
    try {
      notesEl.value = localStorage.getItem(NOTES_KEY) ||
        '• Vor Live: Standard-Stream starten (Mixer + YTMD Adblock)\n' +
        '• Sonntags: Wochenplan in Cloud-PWA bauen & Gazette exportieren\n' +
        '• Nach Stream: VOD Clipper (:8765) für 9:16 Clips starten';
    } catch { /* ignore */ }
    notesEl.addEventListener('input', () => {
      try { localStorage.setItem(NOTES_KEY, notesEl.value); } catch { /* ignore */ }
      if (statusEl) {
        statusEl.textContent = '💾 Gespeichert';
        clearTimeout(statusEl._t);
        statusEl._t = setTimeout(() => { statusEl.textContent = '✓ Automatisch gespeichert'; }, 1400);
      }
    });
  }

  function switchTab(nextTab) {
    if (!['live', 'obs', 'games', 'studio'].includes(nextTab)) return;
    activeTab = nextTab;
    searchQuery = '';
    const inp = document.getElementById('inpToolSearch');
    if (inp) inp.value = '';
    try { localStorage.setItem(TAB_KEY, nextTab); } catch { /* ignore */ }
    if (location.hash !== `#tab-${nextTab}`) {
      history.replaceState(null, '', `#tab-${nextTab}`);
    }
    renderActiveView();
  }

  // =========================================================================
  // HUB API COMMUNICATION
  // =========================================================================
  async function refreshStatus() {
    try {
      let res = await fetch(`${hubBase}/api/status`, { cache: 'no-store', signal: AbortSignal.timeout(1200) });
      if (!res.ok && hubBase !== 'http://127.0.0.1:8790') {
        res = await fetch('http://127.0.0.1:8790/api/status', { cache: 'no-store', signal: AbortSignal.timeout(1200) });
        if (res.ok) hubBase = 'http://127.0.0.1:8790';
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      lastStatus = await res.json();
      hubOnline = true;
    } catch {
      hubOnline = false;
      lastStatus = null;
    }
    renderActiveView({ preserveNotesFocus: true });
  }

  async function callHubApi(endpoint, payload, busyKey, okMsg) {
    if (!hubOnline) {
      openModal('Suite-Hub nicht verbunden', INFO_MODALS['hub-help'].body);
      return null;
    }
    if (busyKey) busyIds.add(busyKey);
    renderActiveView({ preserveNotesFocus: true });
    try {
      const res = await fetch(`${hubBase}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload || {}),
      });
      const data = await res.json();
      if (!res.ok || data.ok === false) {
        showToast(data.error || 'Aktion fehlgeschlagen', true);
      } else if (okMsg) {
        showToast(typeof okMsg === 'function' ? okMsg(data) : okMsg);
      }
      return data;
    } catch {
      showToast('Verbindung zum Suite-Hub verloren', true);
      return null;
    } finally {
      if (busyKey) busyIds.delete(busyKey);
      await refreshStatus();
    }
  }

  async function showServiceLog(id) {
    try {
      const res = await fetch(`${hubBase}/api/logs?id=${encodeURIComponent(id)}`, { cache: 'no-store' });
      const data = await res.json();
      openModal(`Log · ${id}`, data.log || 'Keine Einträge');
    } catch {
      showToast('Log konnte nicht geladen werden', true);
    }
  }

  function initEvents() {
    // Topbar Tabs
    document.querySelectorAll('.nav-tab[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.getAttribute('data-tab')));
    });

    // Global Search + Shortcuts (Strg+K, /, Esc)
    const searchInp = document.getElementById('inpToolSearch');
    searchInp?.addEventListener('input', (e) => {
      searchQuery = e.target.value || '';
      renderActiveView();
    });

    document.getElementById('btnClearSearchInput')?.addEventListener('click', () => {
      searchQuery = '';
      if (searchInp) {
        searchInp.value = '';
        searchInp.focus();
      }
      renderActiveView();
    });

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInp?.focus();
        searchInp?.select();
        return;
      }
      if (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
        e.preventDefault();
        searchInp?.focus();
        return;
      }
      if (e.key === 'Escape') {
        if (document.getElementById('infoModal')?.classList.contains('open')) {
          closeModal();
        } else if (searchQuery) {
          searchQuery = '';
          if (searchInp) searchInp.value = '';
          renderActiveView();
        }
      }
    });

    // Delegated Workspace Actions
    document.getElementById('viewMount')?.addEventListener('click', (e) => {
      const target = e.target;

      const jumpBtn = target.closest('button[data-jump-tab]');
      if (jumpBtn) {
        switchTab(jumpBtn.getAttribute('data-jump-tab'));
        return;
      }

      const obsFilterBtn = target.closest('button[data-obs-filter]');
      if (obsFilterBtn) {
        obsSubfilter = obsFilterBtn.getAttribute('data-obs-filter') || 'all';
        renderActiveView();
        return;
      }

      const studioFilterBtn = target.closest('button[data-studio-filter]');
      if (studioFilterBtn) {
        studioSubfilter = studioFilterBtn.getAttribute('data-studio-filter') || 'all';
        renderActiveView();
        return;
      }

      if (target.closest('#btnResetSearch')) {
        searchQuery = '';
        if (searchInp) searchInp.value = '';
        renderActiveView();
        return;
      }

      const obsCopyBtn = target.closest('button[data-copy-obs]');
      if (obsCopyBtn) {
        const t = TOOLS.find((x) => x.id === obsCopyBtn.getAttribute('data-copy-obs'));
        if (t?.obsCopy) copyText(resolveRelativeUrl(t.obsCopy), '✓ OBS-URL kopiert:');
        return;
      }

      const copyUrlBtn = target.closest('button[data-copy-url]');
      if (copyUrlBtn) {
        copyText(copyUrlBtn.getAttribute('data-copy-url'));
        return;
      }

      const copyChipBtn = target.closest('button[data-copy]');
      if (copyChipBtn) {
        copyText(copyChipBtn.getAttribute('data-copy'));
        return;
      }

      const infoBtn = target.closest('button[data-info-modal]');
      if (infoBtn) {
        const m = INFO_MODALS[infoBtn.getAttribute('data-info-modal')];
        if (m) openModal(m.title, m.body);
        return;
      }

      const startBtn = target.closest('button[data-svc-start]');
      if (startBtn) {
        const id = startBtn.getAttribute('data-svc-start');
        callHubApi('/api/start', { id }, id, `✓ ${id} gestartet`);
        return;
      }

      const stopBtn = target.closest('button[data-svc-stop]');
      if (stopBtn) {
        const id = stopBtn.getAttribute('data-svc-stop');
        callHubApi('/api/stop', { id }, id, `⏹ ${id} gestoppt`);
        return;
      }

      const logBtn = target.closest('button[data-svc-log]');
      if (logBtn) {
        showServiceLog(logBtn.getAttribute('data-svc-log'));
        return;
      }

      const presetBtn = target.closest('button[data-preset]');
      if (presetBtn) {
        const preset = presetBtn.getAttribute('data-preset');
        const label = presetBtn.querySelector('.mode-btn-top span')?.textContent || presetBtn.textContent.trim();
        callHubApi('/api/preset', { preset }, null, `✓ Preset ausgeführt: ${label}`);
        return;
      }

      if (target.closest('#btnRefreshObsSources')) {
        callHubApi('/api/obs/refresh-sources', {}, null, (d) => {
          const n = d.refreshed?.length || 0;
          return n > 0
            ? `✓ ${n} OBS-Browserquelle(n) neu geladen (${d.refreshed.join(', ')})`
            : '✓ OBS geprüft (keine lokalen Browserquellen zum Neuladen)';
        });
        return;
      }

      if (target.closest('#btnRefreshHub')) {
        refreshStatus();
        showToast('Status aktualisiert');
        return;
      }

      if (target.closest('#btnHubHelp')) {
        openModal(INFO_MODALS['hub-help'].title, INFO_MODALS['hub-help'].body);
      }
    });

    document.getElementById('hubStatusBadge')?.addEventListener('click', () => {
      openModal(INFO_MODALS['hub-help'].title, INFO_MODALS['hub-help'].body);
    });
    document.getElementById('btnHubOfflineSetup')?.addEventListener('click', () => {
      openModal(INFO_MODALS['hub-help'].title, INFO_MODALS['hub-help'].body);
    });
    document.getElementById('btnCloseModal')?.addEventListener('click', closeModal);
    document.getElementById('infoModal')?.addEventListener('click', (e) => {
      if (e.target.id === 'infoModal') closeModal();
    });

    setInterval(() => {
      if (!document.hidden) refreshStatus();
    }, 5000);
  }

  renderActiveView();
  initEvents();
  refreshStatus();
})();
