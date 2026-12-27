/**
 * DOPPEL XP • SALON STREAMPLAN CREATOR & 15s MP4 VIDEO EXPORTER
 * Gentlemen's Club & Victorian / Art Deco Luxury Aesthetic
 */

document.addEventListener('DOMContentLoaded', () => {

  const STORAGE_KEY = 'doppelxp_streamplan_save_v1';
  const TEMPLATES_STORAGE_KEY = 'doppelxp_streamplan_templates_v1';
  const STREAMPLAN_CLOUD_URL = 'https://doppelxp-stream-default-rtdb.europe-west1.firebasedatabase.app/streamplan_latest.json';

  // ==========================================
  // SALON PRESET COVERS & GAME CATALOG
  // ==========================================
  const SALON_COVERS = {
  "DARTS_COVER_SVG": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyODUiIGhlaWdodD0iMzgwIiB2aWV3Qm94PSIwIDAgMjg1IDM4MCI+CiAgPGRlZnM+CiAgICA8cmFkaWFsR3JhZGllbnQgaWQ9ImRhcnRCZyIgY3g9IjUwJSIgY3k9IjQyJSIgcj0iNTUlIj4KICAgICAgPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzE0MmUyMiIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjYwJSIgc3RvcC1jb2xvcj0iIzBiMWExMyIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiMwNDBiMDgiLz4KICAgIDwvcmFkaWFsR3JhZGllbnQ+CiAgICA8bGluZWFyR3JhZGllbnQgaWQ9ImdvbGRHcmFkIiB4MT0iMCUiIHkxPSIwJSIgeDI9IjEwMCUiIHkyPSIxMDAlIj4KICAgICAgPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2ZjZWRiZSIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjM1JSIgc3RvcC1jb2xvcj0iI2Q0YWYzNyIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiM4YzZkMjMiLz4KICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIyODUiIGhlaWdodD0iMzgwIiByeD0iMTIiIGZpbGw9InVybCgjZGFydEJnKSIgc3Ryb2tlPSJ1cmwoI2dvbGRHcmFkKSIgc3Ryb2tlLXdpZHRoPSIyLjUiLz4KICA8cmVjdCB4PSI4IiB5PSI4IiB3aWR0aD0iMjY5IiBoZWlnaHQ9IjM2NCIgcng9IjgiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyMTIsMTc1LDU1LDAuMykiIHN0cm9rZS13aWR0aD0iMSIvPgogIAogIDwhLS0gRGFydGJvYXJkIFJpbmdzIC0tPgogIDxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE0MiwgMTYwKSI+CiAgICA8Y2lyY2xlIGN4PSIwIiBjeT0iMCIgcj0iOTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0idXJsKCNnb2xkR3JhZCkiIHN0cm9rZS13aWR0aD0iMS41IiBvcGFjaXR5PSIwLjMiLz4KICAgIDxjaXJjbGUgY3g9IjAiIGN5PSIwIiByPSI4MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ1cmwoI2dvbGRHcmFkKSIgc3Ryb2tlLXdpZHRoPSI2IiBvcGFjaXR5PSIwLjYiLz4KICAgIDxjaXJjbGUgY3g9IjAiIGN5PSIwIiByPSI1OCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ1cmwoI2dvbGRHcmFkKSIgc3Ryb2tlLXdpZHRoPSIyIiBvcGFjaXR5PSIwLjQiLz4KICAgIDxjaXJjbGUgY3g9IjAiIGN5PSIwIiByPSIzNiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ1cmwoI2dvbGRHcmFkKSIgc3Ryb2tlLXdpZHRoPSI1IiBvcGFjaXR5PSIwLjc1Ii8+CiAgICA8Y2lyY2xlIGN4PSIwIiBjeT0iMCIgcj0iMTYiIGZpbGw9IiM5OTFiMWIiIHN0cm9rZT0idXJsKCNnb2xkR3JhZCkiIHN0cm9rZS13aWR0aD0iMiIvPgogICAgPGNpcmNsZSBjeD0iMCIgY3k9IjAiIHI9IjciIGZpbGw9IiNmY2VkYmUiLz4KICAgIDwhLS0gTGluZXMgLS0+CiAgICA8bGluZSB4MT0iLTk1IiB5MT0iMCIgeDI9Ijk1IiB5Mj0iMCIgc3Ryb2tlPSJ1cmwoI2dvbGRHcmFkKSIgc3Ryb2tlLXdpZHRoPSIxIiBvcGFjaXR5PSIwLjMiLz4KICAgIDxsaW5lIHgxPSIwIiB5MT0iLTk1IiB4Mj0iMCIgeTI9Ijk1IiBzdHJva2U9InVybCgjZ29sZEdyYWQpIiBzdHJva2Utd2lkdGg9IjEiIG9wYWNpdHk9IjAuMyIvPgogICAgPGxpbmUgeDE9Ii02NyIgeTE9Ii02NyIgeDI9IjY3IiB5Mj0iNjciIHN0cm9rZT0idXJsKCNnb2xkR3JhZCkiIHN0cm9rZS13aWR0aD0iMSIgb3BhY2l0eT0iMC4zIi8+CiAgICA8bGluZSB4MT0iLTY3IiB5MT0iNjciIHgyPSI2NyIgeTI9Ii02NyIgc3Ryb2tlPSJ1cmwoI2dvbGRHcmFkKSIgc3Ryb2tlLXdpZHRoPSIxIiBvcGFjaXR5PSIwLjMiLz4KICA8L2c+CgogIDwhLS0gSGVhZGVyICYgRm9vdGVyIFR5cG9ncmFwaHkgLS0+CiAgPHRleHQgeD0iMTQyIiB5PSI0OCIgZm9udC1mYW1pbHk9IidDaW56ZWwnLCBzZXJpZiwgR2VvcmdpYSIgZm9udC1zaXplPSIxMiIgZm9udC13ZWlnaHQ9IjkwMCIgZmlsbD0idXJsKCNnb2xkR3JhZCkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGxldHRlci1zcGFjaW5nPSI0Ij7impwgNTAxIERBUlRTIOKanDwvdGV4dD4KICA8bGluZSB4MT0iNjAiIHkxPSI1NiIgeDI9IjIyNSIgeTI9IjU2IiBzdHJva2U9InVybCgjZ29sZEdyYWQpIiBzdHJva2Utd2lkdGg9IjEiIG9wYWNpdHk9IjAuNCIvPgoKICA8dGV4dCB4PSIxNDIiIHk9IjMxNSIgZm9udC1mYW1pbHk9IidDaW56ZWwnLCBzZXJpZiwgR2VvcmdpYSIgZm9udC1zaXplPSIyMCIgZm9udC13ZWlnaHQ9IjkwMCIgZmlsbD0idXJsKCNnb2xkR3JhZCkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGxldHRlci1zcGFjaW5nPSIzIj5EQVJUUyBTQUxPTjwvdGV4dD4KICA8dGV4dCB4PSIxNDIiIHk9IjM0MCIgZm9udC1mYW1pbHk9IidQbGF5ZmFpciBEaXNwbGF5Jywgc2VyaWYiIGZvbnQtc2l6ZT0iMTMiIGZvbnQtc3R5bGU9Iml0YWxpYyIgZmlsbD0iI2NmYmVhYSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgbGV0dGVyLXNwYWNpbmc9IjEiPlBmZWlsZSBmbGllZ2VuIGFtIEJvYXJkPC90ZXh0Pgo8L3N2Zz4=",
  "GAMING_COVER_SVG": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyODUiIGhlaWdodD0iMzgwIiB2aWV3Qm94PSIwIDAgMjg1IDM4MCI+CiAgPGRlZnM+CiAgICA8cmFkaWFsR3JhZGllbnQgaWQ9ImdhbWVCZyIgY3g9IjUwJSIgY3k9IjQyJSIgcj0iNTUlIj4KICAgICAgPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzE0MmM0NCIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjYwJSIgc3RvcC1jb2xvcj0iIzBhMTkyOCIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiMwNDBiMTIiLz4KICAgIDwvcmFkaWFsR3JhZGllbnQ+CiAgICA8bGluZWFyR3JhZGllbnQgaWQ9ImJsdWVHb2xkIiB4MT0iMCUiIHkxPSIwJSIgeDI9IjEwMCUiIHkyPSIxMDAlIj4KICAgICAgPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2ZjZWRiZSIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjQwJSIgc3RvcC1jb2xvcj0iI2Q0YWYzNyIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiMzYjgyZjYiLz4KICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIyODUiIGhlaWdodD0iMzgwIiByeD0iMTIiIGZpbGw9InVybCgjZ2FtZUJnKSIgc3Ryb2tlPSJ1cmwoI2JsdWVHb2xkKSIgc3Ryb2tlLXdpZHRoPSIyLjUiLz4KICA8cmVjdCB4PSI4IiB5PSI4IiB3aWR0aD0iMjY5IiBoZWlnaHQ9IjM2NCIgcng9IjgiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyMTIsMTc1LDU1LDAuMykiIHN0cm9rZS13aWR0aD0iMSIvPgoKICA8dGV4dCB4PSIxNDIiIHk9IjQ4IiBmb250LWZhbWlseT0iJ0NpbnplbCcsIHNlcmlmLCBHZW9yZ2lhIiBmb250LXNpemU9IjEyIiBmb250LXdlaWdodD0iOTAwIiBmaWxsPSJ1cmwoI2JsdWVHb2xkKSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgbGV0dGVyLXNwYWNpbmc9IjQiPuKanCBHQU1JTkcgTklHSFQg4pqcPC90ZXh0PgogIDxsaW5lIHgxPSI2MCIgeTE9IjU2IiB4Mj0iMjI1IiB5Mj0iNTYiIHN0cm9rZT0idXJsKCNibHVlR29sZCkiIHN0cm9rZS13aWR0aD0iMSIgb3BhY2l0eT0iMC40Ii8+CgogIDwhLS0gQ29udHJvbGxlciBJY29uIC0tPgogIDxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE0MiwgMTYwKSBzY2FsZSgxLjM1KSI+CiAgICA8cGF0aCBkPSJNLTQ1LC0yMCBDLTQ1LC0zMiAtMzIsLTM4IC0xNSwtMzggTDE1LC0zOCBDMzIsLTM4IDQ1LC0zMiA0NSwtMjAgQzQ1LC01IDUwLDMwIDM1LDM4IEMyNSw0MyAxNSwzNSAxMCwyNSBMLTEwLDI1IEMtMTUsMzUgLTI1LDQzIC0zNSwzOCBDLTUwLDMwIC00NSwtNSAtNDUsLTIwIFoiIGZpbGw9IiMxZTNhOGEiIHN0cm9rZT0idXJsKCNibHVlR29sZCkiIHN0cm9rZS13aWR0aD0iMi4yIi8+CiAgICA8cGF0aCBkPSJNLTI4LC0xNCBMLTIyLC0xNCBMLTIyLC0yMCBMLTE4LC0yMCBMLTE4LC0xNCBMLTEyLC0xNCBMLTEyLC0xMCBMLTE4LC0xMCBMLTE4LC00IEwtMjIsLTQgTC0yMiwtMTAgTC0yOCwtMTAgWiIgZmlsbD0iI2ZjZWRiZSIvPgogICAgPGNpcmNsZSBjeD0iMTgiIGN5PSItMTYiIHI9IjMiIGZpbGw9IiNmY2VkYmUiLz4KICAgIDxjaXJjbGUgY3g9IjI2IiBjeT0iLTEyIiByPSIzIiBmaWxsPSIjZmNlZGJlIi8+CiAgICA8Y2lyY2xlIGN4PSIyMCIgY3k9Ii02IiByPSIzIiBmaWxsPSIjZmNlZGJlIi8+CiAgICA8Y2lyY2xlIGN4PSIxNCIgY3k9Ii0xMCIgcj0iMyIgZmlsbD0iI2ZjZWRiZSIvPgogIDwvZz4KCiAgPHRleHQgeD0iMTQyIiB5PSIzMTUiIGZvbnQtZmFtaWx5PSInQ2luemVsJywgc2VyaWYsIEdlb3JnaWEiIGZvbnQtc2l6ZT0iMjAiIGZvbnQtd2VpZ2h0PSI5MDAiIGZpbGw9InVybCgjYmx1ZUdvbGQpIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBsZXR0ZXItc3BhY2luZz0iMyI+R0FNRSBOSUdIVDwvdGV4dD4KICA8dGV4dCB4PSIxNDIiIHk9IjM0MCIgZm9udC1mYW1pbHk9IidQbGF5ZmFpciBEaXNwbGF5Jywgc2VyaWYiIGZvbnQtc2l6ZT0iMTMiIGZvbnQtc3R5bGU9Iml0YWxpYyIgZmlsbD0iI2NiZDVlMSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgbGV0dGVyLXNwYWNpbmc9IjEiPkdhbWluZyAmYW1wOyBDb21tdW5pdHk8L3RleHQ+Cjwvc3ZnPg==",
  "KITCHEN_COVER_SVG": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyODUiIGhlaWdodD0iMzgwIiB2aWV3Qm94PSIwIDAgMjg1IDM4MCI+CiAgPGRlZnM+CiAgICA8cmFkaWFsR3JhZGllbnQgaWQ9ImtpdGNoQmciIGN4PSI1MCUiIGN5PSI0MiUiIHI9IjU1JSI+CiAgICAgIDxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiM0NTE0MTkiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSI2MCUiIHN0b3AtY29sb3I9IiMyMjA4MGIiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMGQwMzA0Ii8+CiAgICA8L3JhZGlhbEdyYWRpZW50PgogICAgPGxpbmVhckdyYWRpZW50IGlkPSJjb3BwZXJHcmFkIiB4MT0iMCUiIHkxPSIwJSIgeDI9IjEwMCUiIHkyPSIxMDAlIj4KICAgICAgPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2ZlZDdhYSIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjQwJSIgc3RvcC1jb2xvcj0iI2Y1OWUwYiIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNiNDUzMDkiLz4KICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIyODUiIGhlaWdodD0iMzgwIiByeD0iMTIiIGZpbGw9InVybCgja2l0Y2hCZykiIHN0cm9rZT0idXJsKCNjb3BwZXJHcmFkKSIgc3Ryb2tlLXdpZHRoPSIyLjUiLz4KICA8cmVjdCB4PSI4IiB5PSI4IiB3aWR0aD0iMjY5IiBoZWlnaHQ9IjM2NCIgcng9IjgiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNDUsMTU4LDExLDAuMykiIHN0cm9rZS13aWR0aD0iMSIvPgoKICA8dGV4dCB4PSIxNDIiIHk9IjQ4IiBmb250LWZhbWlseT0iJ0NpbnplbCcsIHNlcmlmLCBHZW9yZ2lhIiBmb250LXNpemU9IjEyIiBmb250LXdlaWdodD0iOTAwIiBmaWxsPSJ1cmwoI2NvcHBlckdyYWQpIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBsZXR0ZXItc3BhY2luZz0iNCI+4pqcIEVTVEFURSBLSVRDSEVOIOKanDwvdGV4dD4KICA8bGluZSB4MT0iNjAiIHkxPSI1NiIgeDI9IjIyNSIgeTI9IjU2IiBzdHJva2U9InVybCgjY29wcGVyR3JhZCkiIHN0cm9rZS13aWR0aD0iMSIgb3BhY2l0eT0iMC40Ii8+CgogIDwhLS0gQ2xvY2hlIEljb24gLS0+CiAgPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTQyLCAxNjUpIHNjYWxlKDEuMikiPgogICAgPHBhdGggZD0iTS01MCwxNSBMNTAsMTUgQzUwLDE1IDQ4LC0zNSAwLC0zNSBDLTQ4LC0zNSAtNTAsMTUgLTUwLDE1IFoiIGZpbGw9IiM5OTFiMWIiIHN0cm9rZT0idXJsKCNjb3BwZXJHcmFkKSIgc3Ryb2tlLXdpZHRoPSIyLjUiLz4KICAgIDxjaXJjbGUgY3g9IjAiIGN5PSItNDAiIHI9IjYiIGZpbGw9InVybCgjY29wcGVyR3JhZCkiLz4KICAgIDxyZWN0IHg9Ii01NiIgeT0iMTYiIHdpZHRoPSIxMTIiIGhlaWdodD0iNiIgcng9IjMiIGZpbGw9InVybCgjY29wcGVyR3JhZCkiLz4KICAgIDwhLS0gU3RlYW0gLS0+CiAgICA8cGF0aCBkPSJNLTE1LC00OCBRLTEwLC01OCAtMTUsLTY2IiBzdHJva2U9IiNmY2QzNGQiIHN0cm9rZS13aWR0aD0iMiIgZmlsbD0ibm9uZSIgb3BhY2l0eT0iMC42Ii8+CiAgICA8cGF0aCBkPSJNMCwtNTAgUTUsLTYyIDAsLTcyIiBzdHJva2U9IiNmY2QzNGQiIHN0cm9rZS13aWR0aD0iMiIgZmlsbD0ibm9uZSIgb3BhY2l0eT0iMC44Ii8+CiAgICA8cGF0aCBkPSJNMTUsLTQ4IFEyMCwtNTggMTUsLTY2IiBzdHJva2U9IiNmY2QzNGQiIHN0cm9rZS13aWR0aD0iMiIgZmlsbD0ibm9uZSIgb3BhY2l0eT0iMC42Ii8+CiAgPC9nPgoKICA8dGV4dCB4PSIxNDIiIHk9IjMxNSIgZm9udC1mYW1pbHk9IidDaW56ZWwnLCBzZXJpZiwgR2VvcmdpYSIgZm9udC1zaXplPSIxOSIgZm9udC13ZWlnaHQ9IjkwMCIgZmlsbD0idXJsKCNjb3BwZXJHcmFkKSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgbGV0dGVyLXNwYWNpbmc9IjMiPkVTVEFURSBLSVRDSEVOPC90ZXh0PgogIDx0ZXh0IHg9IjE0MiIgeT0iMzQwIiBmb250LWZhbWlseT0iJ1BsYXlmYWlyIERpc3BsYXknLCBzZXJpZiIgZm9udC1zaXplPSIxMyIgZm9udC1zdHlsZT0iaXRhbGljIiBmaWxsPSIjZmRlNjhhIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBsZXR0ZXItc3BhY2luZz0iMSI+S29jaGVuIG1pdCBNYXggJmFtcDsgQ2hyaXM8L3RleHQ+Cjwvc3ZnPg==",
  "REACTION_COVER_SVG": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyODUiIGhlaWdodD0iMzgwIiB2aWV3Qm94PSIwIDAgMjg1IDM4MCI+CiAgPGRlZnM+CiAgICA8cmFkaWFsR3JhZGllbnQgaWQ9InJlYWN0QmciIGN4PSI1MCUiIGN5PSI0MiUiIHI9IjU1JSI+CiAgICAgIDxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiMzNjE3NGQiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSI2MCUiIHN0b3AtY29sb3I9IiMxOTA5MjYiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMGEwMzEwIi8+CiAgICA8L3JhZGlhbEdyYWRpZW50PgogICAgPGxpbmVhckdyYWRpZW50IGlkPSJwdXJwbGVHb2xkIiB4MT0iMCUiIHkxPSIwJSIgeDI9IjEwMCUiIHkyPSIxMDAlIj4KICAgICAgPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2ZjZWRiZSIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjQwJSIgc3RvcC1jb2xvcj0iI2Q0YWYzNyIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNhODU1ZjciLz4KICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIyODUiIGhlaWdodD0iMzgwIiByeD0iMTIiIGZpbGw9InVybCgjcmVhY3RCZykiIHN0cm9rZT0idXJsKCNwdXJwbGVHb2xkKSIgc3Ryb2tlLXdpZHRoPSIyLjUiLz4KICA8cmVjdCB4PSI4IiB5PSI4IiB3aWR0aD0iMjY5IiBoZWlnaHQ9IjM2NCIgcng9IjgiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyMTIsMTc1LDU1LDAuMykiIHN0cm9rZS13aWR0aD0iMSIvPgoKICA8dGV4dCB4PSIxNDIiIHk9IjQ4IiBmb250LWZhbWlseT0iJ0NpbnplbCcsIHNlcmlmLCBHZW9yZ2lhIiBmb250LXNpemU9IjEyIiBmb250LXdlaWdodD0iOTAwIiBmaWxsPSJ1cmwoI3B1cnBsZUdvbGQpIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBsZXR0ZXItc3BhY2luZz0iNCI+4pqcIFJFQUNUSU9OIFNBTE9OIOKanDwvdGV4dD4KICA8bGluZSB4MT0iNjAiIHkxPSI1NiIgeDI9IjIyNSIgeTI9IjU2IiBzdHJva2U9InVybCgjcHVycGxlR29sZCkiIHN0cm9rZS13aWR0aD0iMSIgb3BhY2l0eT0iMC40Ii8+CgogIDwhLS0gU2NyZWVuIC8gRmlsbSBJY29uIC0tPgogIDxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE0MiwgMTYwKSBzY2FsZSgxLjIpIj4KICAgIDxyZWN0IHg9Ii00NCIgeT0iLTMyIiB3aWR0aD0iODgiIGhlaWdodD0iNjQiIHJ4PSI4IiBmaWxsPSIjNTgxYzg3IiBzdHJva2U9InVybCgjcHVycGxlR29sZCkiIHN0cm9rZS13aWR0aD0iMi41Ii8+CiAgICA8cG9seWdvbiBwb2ludHM9Ii04LC0xMiAxOCwwIC04LDEyIiBmaWxsPSIjZmNlZGJlIi8+CiAgICA8bGluZSB4MT0iLTM4IiB5MT0iLTI2IiB4Mj0iLTIyIiB5Mj0iLTI2IiBzdHJva2U9IiNmY2VkYmUiIHN0cm9rZS13aWR0aD0iMiIgb3BhY2l0eT0iMC42Ii8+CiAgPC9nPgoKICA8dGV4dCB4PSIxNDIiIHk9IjMxNSIgZm9udC1mYW1pbHk9IidDaW56ZWwnLCBzZXJpZiwgR2VvcmdpYSIgZm9udC1zaXplPSIxOSIgZm9udC13ZWlnaHQ9IjkwMCIgZmlsbD0idXJsKCNwdXJwbGVHb2xkKSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgbGV0dGVyLXNwYWNpbmc9IjMiPlJFQUNUSU9OIFNBTE9OPC90ZXh0PgogIDx0ZXh0IHg9IjE0MiIgeT0iMzQwIiBmb250LWZhbWlseT0iJ1BsYXlmYWlyIERpc3BsYXknLCBzZXJpZiIgZm9udC1zaXplPSIxMyIgZm9udC1zdHlsZT0iaXRhbGljIiBmaWxsPSIjZTlkNWZmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBsZXR0ZXItc3BhY2luZz0iMSI+WW91VHViZSwgVGFsayAmYW1wOyBGdW48L3RleHQ+Cjwvc3ZnPg==",
  "PAUSE_COVER_SVG": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyODUiIGhlaWdodD0iMzgwIiB2aWV3Qm94PSIwIDAgMjg1IDM4MCI+CiAgPGRlZnM+CiAgICA8cmFkaWFsR3JhZGllbnQgaWQ9InBhdXNlQmciIGN4PSI1MCUiIGN5PSI0MiUiIHI9IjU1JSI+CiAgICAgIDxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiMyNDJiMjYiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSI2MCUiIHN0b3AtY29sb3I9IiMxMjE3MTMiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMDgwYjA5Ii8+CiAgICA8L3JhZGlhbEdyYWRpZW50PgogICAgPGxpbmVhckdyYWRpZW50IGlkPSJtdXRlZEdvbGQiIHgxPSIwJSIgeTE9IjAlIiB4Mj0iMTAwJSIgeTI9IjEwMCUiPgogICAgICA8c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjZTVkNWJlIi8+CiAgICAgIDxzdG9wIG9mZnNldD0iNTAlIiBzdG9wLWNvbG9yPSIjYTM5Mjc2Ii8+CiAgICAgIDxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzU0NDkzNyIvPgogICAgPC9saW5lYXJHcmFkaWVudD4KICA8L2RlZnM+CiAgPHJlY3Qgd2lkdGg9IjI4NSIgaGVpZ2h0PSIzODAiIHJ4PSIxMiIgZmlsbD0idXJsKCNwYXVzZUJnKSIgc3Ryb2tlPSJ1cmwoI211dGVkR29sZCkiIHN0cm9rZS13aWR0aD0iMi41Ii8+CiAgPHJlY3QgeD0iOCIgeT0iOCIgd2lkdGg9IjI2OSIgaGVpZ2h0PSIzNjQiIHJ4PSI4IiBmaWxsPSJub25lIiBzdHJva2U9InJnYmEoMTYzLDE0NiwxMTgsMC4zKSIgc3Ryb2tlLXdpZHRoPSIxIi8+CgogIDx0ZXh0IHg9IjE0MiIgeT0iNDgiIGZvbnQtZmFtaWx5PSInQ2luemVsJywgc2VyaWYsIEdlb3JnaWEiIGZvbnQtc2l6ZT0iMTIiIGZvbnQtd2VpZ2h0PSI5MDAiIGZpbGw9InVybCgjbXV0ZWRHb2xkKSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgbGV0dGVyLXNwYWNpbmc9IjQiPuKanCBTQUxPTiBQQVVTRSDimpw8L3RleHQ+CiAgPGxpbmUgeDE9IjYwIiB5MT0iNTYiIHgyPSIyMjUiIHkyPSI1NiIgc3Ryb2tlPSJ1cmwoI211dGVkR29sZCkiIHN0cm9rZS13aWR0aD0iMSIgb3BhY2l0eT0iMC40Ii8+CgogIDwhLS0gV2F0Y2ggSWNvbiAtLT4KICA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxNDIsIDE2MCkgc2NhbGUoMS4yKSI+CiAgICA8Y2lyY2xlIGN4PSIwIiBjeT0iMCIgcj0iMzgiIGZpbGw9Im5vbmUiIHN0cm9rZT0idXJsKCNtdXRlZEdvbGQpIiBzdHJva2Utd2lkdGg9IjMiLz4KICAgIDxjaXJjbGUgY3g9IjAiIGN5PSIwIiByPSIzMiIgZmlsbD0iIzE0MTgxNSIvPgogICAgPGxpbmUgeDE9IjAiIHkxPSIwIiB4Mj0iMCIgeTI9Ii0xOCIgc3Ryb2tlPSIjZTVkNWJlIiBzdHJva2Utd2lkdGg9IjIuNSIvPgogICAgPGxpbmUgeDE9IjAiIHkxPSIwIiB4Mj0iMTQiIHkyPSI4IiBzdHJva2U9IiNlNWQ1YmUiIHN0cm9rZS13aWR0aD0iMiIvPgogICAgPGNpcmNsZSBjeD0iMCIgY3k9Ii00MyIgcj0iNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ1cmwoI211dGVkR29sZCkiIHN0cm9rZS13aWR0aD0iMiIvPgogIDwvZz4KCiAgPHRleHQgeD0iMTQyIiB5PSIzMTUiIGZvbnQtZmFtaWx5PSInQ2luemVsJywgc2VyaWYsIEdlb3JnaWEiIGZvbnQtc2l6ZT0iMjAiIGZvbnQtd2VpZ2h0PSI5MDAiIGZpbGw9InVybCgjbXV0ZWRHb2xkKSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgbGV0dGVyLXNwYWNpbmc9IjMiPlJVSEVUQUc8L3RleHQ+CiAgPHRleHQgeD0iMTQyIiB5PSIzNDAiIGZvbnQtZmFtaWx5PSInUGxheWZhaXIgRGlzcGxheScsIHNlcmlmIiBmb250LXNpemU9IjEzIiBmb250LXN0eWxlPSJpdGFsaWMiIGZpbGw9IiM5Y2EzYWYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGxldHRlci1zcGFjaW5nPSIxIj5TYWxvbiBnZXNjaGxvc3NlbjwvdGV4dD4KPC9zdmc+"
};
  const GAME_CATALOG = [
  {
    "name": "501 Darts Salon",
    "keywords": [
      "darts",
      "dart",
      "501",
      "pfeile",
      "board",
      "target"
    ],
    "cover": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyODUiIGhlaWdodD0iMzgwIiB2aWV3Qm94PSIwIDAgMjg1IDM4MCI+CiAgPGRlZnM+CiAgICA8cmFkaWFsR3JhZGllbnQgaWQ9ImRhcnRCZyIgY3g9IjUwJSIgY3k9IjQyJSIgcj0iNTUlIj4KICAgICAgPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzE0MmUyMiIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjYwJSIgc3RvcC1jb2xvcj0iIzBiMWExMyIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiMwNDBiMDgiLz4KICAgIDwvcmFkaWFsR3JhZGllbnQ+CiAgICA8bGluZWFyR3JhZGllbnQgaWQ9ImdvbGRHcmFkIiB4MT0iMCUiIHkxPSIwJSIgeDI9IjEwMCUiIHkyPSIxMDAlIj4KICAgICAgPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2ZjZWRiZSIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjM1JSIgc3RvcC1jb2xvcj0iI2Q0YWYzNyIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiM4YzZkMjMiLz4KICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIyODUiIGhlaWdodD0iMzgwIiByeD0iMTIiIGZpbGw9InVybCgjZGFydEJnKSIgc3Ryb2tlPSJ1cmwoI2dvbGRHcmFkKSIgc3Ryb2tlLXdpZHRoPSIyLjUiLz4KICA8cmVjdCB4PSI4IiB5PSI4IiB3aWR0aD0iMjY5IiBoZWlnaHQ9IjM2NCIgcng9IjgiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyMTIsMTc1LDU1LDAuMykiIHN0cm9rZS13aWR0aD0iMSIvPgogIAogIDwhLS0gRGFydGJvYXJkIFJpbmdzIC0tPgogIDxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE0MiwgMTYwKSI+CiAgICA8Y2lyY2xlIGN4PSIwIiBjeT0iMCIgcj0iOTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0idXJsKCNnb2xkR3JhZCkiIHN0cm9rZS13aWR0aD0iMS41IiBvcGFjaXR5PSIwLjMiLz4KICAgIDxjaXJjbGUgY3g9IjAiIGN5PSIwIiByPSI4MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ1cmwoI2dvbGRHcmFkKSIgc3Ryb2tlLXdpZHRoPSI2IiBvcGFjaXR5PSIwLjYiLz4KICAgIDxjaXJjbGUgY3g9IjAiIGN5PSIwIiByPSI1OCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ1cmwoI2dvbGRHcmFkKSIgc3Ryb2tlLXdpZHRoPSIyIiBvcGFjaXR5PSIwLjQiLz4KICAgIDxjaXJjbGUgY3g9IjAiIGN5PSIwIiByPSIzNiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ1cmwoI2dvbGRHcmFkKSIgc3Ryb2tlLXdpZHRoPSI1IiBvcGFjaXR5PSIwLjc1Ii8+CiAgICA8Y2lyY2xlIGN4PSIwIiBjeT0iMCIgcj0iMTYiIGZpbGw9IiM5OTFiMWIiIHN0cm9rZT0idXJsKCNnb2xkR3JhZCkiIHN0cm9rZS13aWR0aD0iMiIvPgogICAgPGNpcmNsZSBjeD0iMCIgY3k9IjAiIHI9IjciIGZpbGw9IiNmY2VkYmUiLz4KICAgIDwhLS0gTGluZXMgLS0+CiAgICA8bGluZSB4MT0iLTk1IiB5MT0iMCIgeDI9Ijk1IiB5Mj0iMCIgc3Ryb2tlPSJ1cmwoI2dvbGRHcmFkKSIgc3Ryb2tlLXdpZHRoPSIxIiBvcGFjaXR5PSIwLjMiLz4KICAgIDxsaW5lIHgxPSIwIiB5MT0iLTk1IiB4Mj0iMCIgeTI9Ijk1IiBzdHJva2U9InVybCgjZ29sZEdyYWQpIiBzdHJva2Utd2lkdGg9IjEiIG9wYWNpdHk9IjAuMyIvPgogICAgPGxpbmUgeDE9Ii02NyIgeTE9Ii02NyIgeDI9IjY3IiB5Mj0iNjciIHN0cm9rZT0idXJsKCNnb2xkR3JhZCkiIHN0cm9rZS13aWR0aD0iMSIgb3BhY2l0eT0iMC4zIi8+CiAgICA8bGluZSB4MT0iLTY3IiB5MT0iNjciIHgyPSI2NyIgeTI9Ii02NyIgc3Ryb2tlPSJ1cmwoI2dvbGRHcmFkKSIgc3Ryb2tlLXdpZHRoPSIxIiBvcGFjaXR5PSIwLjMiLz4KICA8L2c+CgogIDwhLS0gSGVhZGVyICYgRm9vdGVyIFR5cG9ncmFwaHkgLS0+CiAgPHRleHQgeD0iMTQyIiB5PSI0OCIgZm9udC1mYW1pbHk9IidDaW56ZWwnLCBzZXJpZiwgR2VvcmdpYSIgZm9udC1zaXplPSIxMiIgZm9udC13ZWlnaHQ9IjkwMCIgZmlsbD0idXJsKCNnb2xkR3JhZCkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGxldHRlci1zcGFjaW5nPSI0Ij7impwgNTAxIERBUlRTIOKanDwvdGV4dD4KICA8bGluZSB4MT0iNjAiIHkxPSI1NiIgeDI9IjIyNSIgeTI9IjU2IiBzdHJva2U9InVybCgjZ29sZEdyYWQpIiBzdHJva2Utd2lkdGg9IjEiIG9wYWNpdHk9IjAuNCIvPgoKICA8dGV4dCB4PSIxNDIiIHk9IjMxNSIgZm9udC1mYW1pbHk9IidDaW56ZWwnLCBzZXJpZiwgR2VvcmdpYSIgZm9udC1zaXplPSIyMCIgZm9udC13ZWlnaHQ9IjkwMCIgZmlsbD0idXJsKCNnb2xkR3JhZCkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGxldHRlci1zcGFjaW5nPSIzIj5EQVJUUyBTQUxPTjwvdGV4dD4KICA8dGV4dCB4PSIxNDIiIHk9IjM0MCIgZm9udC1mYW1pbHk9IidQbGF5ZmFpciBEaXNwbGF5Jywgc2VyaWYiIGZvbnQtc2l6ZT0iMTMiIGZvbnQtc3R5bGU9Iml0YWxpYyIgZmlsbD0iI2NmYmVhYSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgbGV0dGVyLXNwYWNpbmc9IjEiPlBmZWlsZSBmbGllZ2VuIGFtIEJvYXJkPC90ZXh0Pgo8L3N2Zz4="
  },
  {
    "name": "Salon Gaming Night",
    "keywords": [
      "gaming",
      "game night",
      "zocken",
      "community"
    ],
    "cover": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyODUiIGhlaWdodD0iMzgwIiB2aWV3Qm94PSIwIDAgMjg1IDM4MCI+CiAgPGRlZnM+CiAgICA8cmFkaWFsR3JhZGllbnQgaWQ9ImdhbWVCZyIgY3g9IjUwJSIgY3k9IjQyJSIgcj0iNTUlIj4KICAgICAgPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzE0MmM0NCIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjYwJSIgc3RvcC1jb2xvcj0iIzBhMTkyOCIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiMwNDBiMTIiLz4KICAgIDwvcmFkaWFsR3JhZGllbnQ+CiAgICA8bGluZWFyR3JhZGllbnQgaWQ9ImJsdWVHb2xkIiB4MT0iMCUiIHkxPSIwJSIgeDI9IjEwMCUiIHkyPSIxMDAlIj4KICAgICAgPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2ZjZWRiZSIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjQwJSIgc3RvcC1jb2xvcj0iI2Q0YWYzNyIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiMzYjgyZjYiLz4KICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIyODUiIGhlaWdodD0iMzgwIiByeD0iMTIiIGZpbGw9InVybCgjZ2FtZUJnKSIgc3Ryb2tlPSJ1cmwoI2JsdWVHb2xkKSIgc3Ryb2tlLXdpZHRoPSIyLjUiLz4KICA8cmVjdCB4PSI4IiB5PSI4IiB3aWR0aD0iMjY5IiBoZWlnaHQ9IjM2NCIgcng9IjgiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyMTIsMTc1LDU1LDAuMykiIHN0cm9rZS13aWR0aD0iMSIvPgoKICA8dGV4dCB4PSIxNDIiIHk9IjQ4IiBmb250LWZhbWlseT0iJ0NpbnplbCcsIHNlcmlmLCBHZW9yZ2lhIiBmb250LXNpemU9IjEyIiBmb250LXdlaWdodD0iOTAwIiBmaWxsPSJ1cmwoI2JsdWVHb2xkKSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgbGV0dGVyLXNwYWNpbmc9IjQiPuKanCBHQU1JTkcgTklHSFQg4pqcPC90ZXh0PgogIDxsaW5lIHgxPSI2MCIgeTE9IjU2IiB4Mj0iMjI1IiB5Mj0iNTYiIHN0cm9rZT0idXJsKCNibHVlR29sZCkiIHN0cm9rZS13aWR0aD0iMSIgb3BhY2l0eT0iMC40Ii8+CgogIDwhLS0gQ29udHJvbGxlciBJY29uIC0tPgogIDxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE0MiwgMTYwKSBzY2FsZSgxLjM1KSI+CiAgICA8cGF0aCBkPSJNLTQ1LC0yMCBDLTQ1LC0zMiAtMzIsLTM4IC0xNSwtMzggTDE1LC0zOCBDMzIsLTM4IDQ1LC0zMiA0NSwtMjAgQzQ1LC01IDUwLDMwIDM1LDM4IEMyNSw0MyAxNSwzNSAxMCwyNSBMLTEwLDI1IEMtMTUsMzUgLTI1LDQzIC0zNSwzOCBDLTUwLDMwIC00NSwtNSAtNDUsLTIwIFoiIGZpbGw9IiMxZTNhOGEiIHN0cm9rZT0idXJsKCNibHVlR29sZCkiIHN0cm9rZS13aWR0aD0iMi4yIi8+CiAgICA8cGF0aCBkPSJNLTI4LC0xNCBMLTIyLC0xNCBMLTIyLC0yMCBMLTE4LC0yMCBMLTE4LC0xNCBMLTEyLC0xNCBMLTEyLC0xMCBMLTE4LC0xMCBMLTE4LC00IEwtMjIsLTQgTC0yMiwtMTAgTC0yOCwtMTAgWiIgZmlsbD0iI2ZjZWRiZSIvPgogICAgPGNpcmNsZSBjeD0iMTgiIGN5PSItMTYiIHI9IjMiIGZpbGw9IiNmY2VkYmUiLz4KICAgIDxjaXJjbGUgY3g9IjI2IiBjeT0iLTEyIiByPSIzIiBmaWxsPSIjZmNlZGJlIi8+CiAgICA8Y2lyY2xlIGN4PSIyMCIgY3k9Ii02IiByPSIzIiBmaWxsPSIjZmNlZGJlIi8+CiAgICA8Y2lyY2xlIGN4PSIxNCIgY3k9Ii0xMCIgcj0iMyIgZmlsbD0iI2ZjZWRiZSIvPgogIDwvZz4KCiAgPHRleHQgeD0iMTQyIiB5PSIzMTUiIGZvbnQtZmFtaWx5PSInQ2luemVsJywgc2VyaWYsIEdlb3JnaWEiIGZvbnQtc2l6ZT0iMjAiIGZvbnQtd2VpZ2h0PSI5MDAiIGZpbGw9InVybCgjYmx1ZUdvbGQpIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBsZXR0ZXItc3BhY2luZz0iMyI+R0FNRSBOSUdIVDwvdGV4dD4KICA8dGV4dCB4PSIxNDIiIHk9IjM0MCIgZm9udC1mYW1pbHk9IidQbGF5ZmFpciBEaXNwbGF5Jywgc2VyaWYiIGZvbnQtc2l6ZT0iMTMiIGZvbnQtc3R5bGU9Iml0YWxpYyIgZmlsbD0iI2NiZDVlMSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgbGV0dGVyLXNwYWNpbmc9IjEiPkdhbWluZyAmYW1wOyBDb21tdW5pdHk8L3RleHQ+Cjwvc3ZnPg=="
  },
  {
    "name": "The Estate Kitchen",
    "keywords": [
      "kitchen",
      "kochen",
      "estate kitchen",
      "cook",
      "cooking",
      "essen",
      "food"
    ],
    "cover": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyODUiIGhlaWdodD0iMzgwIiB2aWV3Qm94PSIwIDAgMjg1IDM4MCI+CiAgPGRlZnM+CiAgICA8cmFkaWFsR3JhZGllbnQgaWQ9ImtpdGNoQmciIGN4PSI1MCUiIGN5PSI0MiUiIHI9IjU1JSI+CiAgICAgIDxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiM0NTE0MTkiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSI2MCUiIHN0b3AtY29sb3I9IiMyMjA4MGIiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMGQwMzA0Ii8+CiAgICA8L3JhZGlhbEdyYWRpZW50PgogICAgPGxpbmVhckdyYWRpZW50IGlkPSJjb3BwZXJHcmFkIiB4MT0iMCUiIHkxPSIwJSIgeDI9IjEwMCUiIHkyPSIxMDAlIj4KICAgICAgPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2ZlZDdhYSIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjQwJSIgc3RvcC1jb2xvcj0iI2Y1OWUwYiIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNiNDUzMDkiLz4KICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIyODUiIGhlaWdodD0iMzgwIiByeD0iMTIiIGZpbGw9InVybCgja2l0Y2hCZykiIHN0cm9rZT0idXJsKCNjb3BwZXJHcmFkKSIgc3Ryb2tlLXdpZHRoPSIyLjUiLz4KICA8cmVjdCB4PSI4IiB5PSI4IiB3aWR0aD0iMjY5IiBoZWlnaHQ9IjM2NCIgcng9IjgiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNDUsMTU4LDExLDAuMykiIHN0cm9rZS13aWR0aD0iMSIvPgoKICA8dGV4dCB4PSIxNDIiIHk9IjQ4IiBmb250LWZhbWlseT0iJ0NpbnplbCcsIHNlcmlmLCBHZW9yZ2lhIiBmb250LXNpemU9IjEyIiBmb250LXdlaWdodD0iOTAwIiBmaWxsPSJ1cmwoI2NvcHBlckdyYWQpIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBsZXR0ZXItc3BhY2luZz0iNCI+4pqcIEVTVEFURSBLSVRDSEVOIOKanDwvdGV4dD4KICA8bGluZSB4MT0iNjAiIHkxPSI1NiIgeDI9IjIyNSIgeTI9IjU2IiBzdHJva2U9InVybCgjY29wcGVyR3JhZCkiIHN0cm9rZS13aWR0aD0iMSIgb3BhY2l0eT0iMC40Ii8+CgogIDwhLS0gQ2xvY2hlIEljb24gLS0+CiAgPGcgdHJhbnNmb3JtPSJ0cmFuc2xhdGUoMTQyLCAxNjUpIHNjYWxlKDEuMikiPgogICAgPHBhdGggZD0iTS01MCwxNSBMNTAsMTUgQzUwLDE1IDQ4LC0zNSAwLC0zNSBDLTQ4LC0zNSAtNTAsMTUgLTUwLDE1IFoiIGZpbGw9IiM5OTFiMWIiIHN0cm9rZT0idXJsKCNjb3BwZXJHcmFkKSIgc3Ryb2tlLXdpZHRoPSIyLjUiLz4KICAgIDxjaXJjbGUgY3g9IjAiIGN5PSItNDAiIHI9IjYiIGZpbGw9InVybCgjY29wcGVyR3JhZCkiLz4KICAgIDxyZWN0IHg9Ii01NiIgeT0iMTYiIHdpZHRoPSIxMTIiIGhlaWdodD0iNiIgcng9IjMiIGZpbGw9InVybCgjY29wcGVyR3JhZCkiLz4KICAgIDwhLS0gU3RlYW0gLS0+CiAgICA8cGF0aCBkPSJNLTE1LC00OCBRLTEwLC01OCAtMTUsLTY2IiBzdHJva2U9IiNmY2QzNGQiIHN0cm9rZS13aWR0aD0iMiIgZmlsbD0ibm9uZSIgb3BhY2l0eT0iMC42Ii8+CiAgICA8cGF0aCBkPSJNMCwtNTAgUTUsLTYyIDAsLTcyIiBzdHJva2U9IiNmY2QzNGQiIHN0cm9rZS13aWR0aD0iMiIgZmlsbD0ibm9uZSIgb3BhY2l0eT0iMC44Ii8+CiAgICA8cGF0aCBkPSJNMTUsLTQ4IFEyMCwtNTggMTUsLTY2IiBzdHJva2U9IiNmY2QzNGQiIHN0cm9rZS13aWR0aD0iMiIgZmlsbD0ibm9uZSIgb3BhY2l0eT0iMC42Ii8+CiAgPC9nPgoKICA8dGV4dCB4PSIxNDIiIHk9IjMxNSIgZm9udC1mYW1pbHk9IidDaW56ZWwnLCBzZXJpZiwgR2VvcmdpYSIgZm9udC1zaXplPSIxOSIgZm9udC13ZWlnaHQ9IjkwMCIgZmlsbD0idXJsKCNjb3BwZXJHcmFkKSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgbGV0dGVyLXNwYWNpbmc9IjMiPkVTVEFURSBLSVRDSEVOPC90ZXh0PgogIDx0ZXh0IHg9IjE0MiIgeT0iMzQwIiBmb250LWZhbWlseT0iJ1BsYXlmYWlyIERpc3BsYXknLCBzZXJpZiIgZm9udC1zaXplPSIxMyIgZm9udC1zdHlsZT0iaXRhbGljIiBmaWxsPSIjZmRlNjhhIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBsZXR0ZXItc3BhY2luZz0iMSI+S29jaGVuIG1pdCBNYXggJmFtcDsgQ2hyaXM8L3RleHQ+Cjwvc3ZnPg=="
  },
  {
    "name": "Reaction Salon",
    "keywords": [
      "reaction",
      "react",
      "youtube",
      "video",
      "watch"
    ],
    "cover": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyODUiIGhlaWdodD0iMzgwIiB2aWV3Qm94PSIwIDAgMjg1IDM4MCI+CiAgPGRlZnM+CiAgICA8cmFkaWFsR3JhZGllbnQgaWQ9InJlYWN0QmciIGN4PSI1MCUiIGN5PSI0MiUiIHI9IjU1JSI+CiAgICAgIDxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiMzNjE3NGQiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSI2MCUiIHN0b3AtY29sb3I9IiMxOTA5MjYiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMGEwMzEwIi8+CiAgICA8L3JhZGlhbEdyYWRpZW50PgogICAgPGxpbmVhckdyYWRpZW50IGlkPSJwdXJwbGVHb2xkIiB4MT0iMCUiIHkxPSIwJSIgeDI9IjEwMCUiIHkyPSIxMDAlIj4KICAgICAgPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2ZjZWRiZSIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjQwJSIgc3RvcC1jb2xvcj0iI2Q0YWYzNyIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNhODU1ZjciLz4KICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIyODUiIGhlaWdodD0iMzgwIiByeD0iMTIiIGZpbGw9InVybCgjcmVhY3RCZykiIHN0cm9rZT0idXJsKCNwdXJwbGVHb2xkKSIgc3Ryb2tlLXdpZHRoPSIyLjUiLz4KICA8cmVjdCB4PSI4IiB5PSI4IiB3aWR0aD0iMjY5IiBoZWlnaHQ9IjM2NCIgcng9IjgiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyMTIsMTc1LDU1LDAuMykiIHN0cm9rZS13aWR0aD0iMSIvPgoKICA8dGV4dCB4PSIxNDIiIHk9IjQ4IiBmb250LWZhbWlseT0iJ0NpbnplbCcsIHNlcmlmLCBHZW9yZ2lhIiBmb250LXNpemU9IjEyIiBmb250LXdlaWdodD0iOTAwIiBmaWxsPSJ1cmwoI3B1cnBsZUdvbGQpIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBsZXR0ZXItc3BhY2luZz0iNCI+4pqcIFJFQUNUSU9OIFNBTE9OIOKanDwvdGV4dD4KICA8bGluZSB4MT0iNjAiIHkxPSI1NiIgeDI9IjIyNSIgeTI9IjU2IiBzdHJva2U9InVybCgjcHVycGxlR29sZCkiIHN0cm9rZS13aWR0aD0iMSIgb3BhY2l0eT0iMC40Ii8+CgogIDwhLS0gU2NyZWVuIC8gRmlsbSBJY29uIC0tPgogIDxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE0MiwgMTYwKSBzY2FsZSgxLjIpIj4KICAgIDxyZWN0IHg9Ii00NCIgeT0iLTMyIiB3aWR0aD0iODgiIGhlaWdodD0iNjQiIHJ4PSI4IiBmaWxsPSIjNTgxYzg3IiBzdHJva2U9InVybCgjcHVycGxlR29sZCkiIHN0cm9rZS13aWR0aD0iMi41Ii8+CiAgICA8cG9seWdvbiBwb2ludHM9Ii04LC0xMiAxOCwwIC04LDEyIiBmaWxsPSIjZmNlZGJlIi8+CiAgICA8bGluZSB4MT0iLTM4IiB5MT0iLTI2IiB4Mj0iLTIyIiB5Mj0iLTI2IiBzdHJva2U9IiNmY2VkYmUiIHN0cm9rZS13aWR0aD0iMiIgb3BhY2l0eT0iMC42Ii8+CiAgPC9nPgoKICA8dGV4dCB4PSIxNDIiIHk9IjMxNSIgZm9udC1mYW1pbHk9IidDaW56ZWwnLCBzZXJpZiwgR2VvcmdpYSIgZm9udC1zaXplPSIxOSIgZm9udC13ZWlnaHQ9IjkwMCIgZmlsbD0idXJsKCNwdXJwbGVHb2xkKSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgbGV0dGVyLXNwYWNpbmc9IjMiPlJFQUNUSU9OIFNBTE9OPC90ZXh0PgogIDx0ZXh0IHg9IjE0MiIgeT0iMzQwIiBmb250LWZhbWlseT0iJ1BsYXlmYWlyIERpc3BsYXknLCBzZXJpZiIgZm9udC1zaXplPSIxMyIgZm9udC1zdHlsZT0iaXRhbGljIiBmaWxsPSIjZTlkNWZmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBsZXR0ZXItc3BhY2luZz0iMSI+WW91VHViZSwgVGFsayAmYW1wOyBGdW48L3RleHQ+Cjwvc3ZnPg=="
  },
  {
    "name": "Ruhetag / Pause",
    "keywords": [
      "ruhetag",
      "pause",
      "frei",
      "off",
      "chill"
    ],
    "cover": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyODUiIGhlaWdodD0iMzgwIiB2aWV3Qm94PSIwIDAgMjg1IDM4MCI+CiAgPGRlZnM+CiAgICA8cmFkaWFsR3JhZGllbnQgaWQ9InBhdXNlQmciIGN4PSI1MCUiIGN5PSI0MiUiIHI9IjU1JSI+CiAgICAgIDxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiMyNDJiMjYiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSI2MCUiIHN0b3AtY29sb3I9IiMxMjE3MTMiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMDgwYjA5Ii8+CiAgICA8L3JhZGlhbEdyYWRpZW50PgogICAgPGxpbmVhckdyYWRpZW50IGlkPSJtdXRlZEdvbGQiIHgxPSIwJSIgeTE9IjAlIiB4Mj0iMTAwJSIgeTI9IjEwMCUiPgogICAgICA8c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjZTVkNWJlIi8+CiAgICAgIDxzdG9wIG9mZnNldD0iNTAlIiBzdG9wLWNvbG9yPSIjYTM5Mjc2Ii8+CiAgICAgIDxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzU0NDkzNyIvPgogICAgPC9saW5lYXJHcmFkaWVudD4KICA8L2RlZnM+CiAgPHJlY3Qgd2lkdGg9IjI4NSIgaGVpZ2h0PSIzODAiIHJ4PSIxMiIgZmlsbD0idXJsKCNwYXVzZUJnKSIgc3Ryb2tlPSJ1cmwoI211dGVkR29sZCkiIHN0cm9rZS13aWR0aD0iMi41Ii8+CiAgPHJlY3QgeD0iOCIgeT0iOCIgd2lkdGg9IjI2OSIgaGVpZ2h0PSIzNjQiIHJ4PSI4IiBmaWxsPSJub25lIiBzdHJva2U9InJnYmEoMTYzLDE0NiwxMTgsMC4zKSIgc3Ryb2tlLXdpZHRoPSIxIi8+CgogIDx0ZXh0IHg9IjE0MiIgeT0iNDgiIGZvbnQtZmFtaWx5PSInQ2luemVsJywgc2VyaWYsIEdlb3JnaWEiIGZvbnQtc2l6ZT0iMTIiIGZvbnQtd2VpZ2h0PSI5MDAiIGZpbGw9InVybCgjbXV0ZWRHb2xkKSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgbGV0dGVyLXNwYWNpbmc9IjQiPuKanCBTQUxPTiBQQVVTRSDimpw8L3RleHQ+CiAgPGxpbmUgeDE9IjYwIiB5MT0iNTYiIHgyPSIyMjUiIHkyPSI1NiIgc3Ryb2tlPSJ1cmwoI211dGVkR29sZCkiIHN0cm9rZS13aWR0aD0iMSIgb3BhY2l0eT0iMC40Ii8+CgogIDwhLS0gV2F0Y2ggSWNvbiAtLT4KICA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgxNDIsIDE2MCkgc2NhbGUoMS4yKSI+CiAgICA8Y2lyY2xlIGN4PSIwIiBjeT0iMCIgcj0iMzgiIGZpbGw9Im5vbmUiIHN0cm9rZT0idXJsKCNtdXRlZEdvbGQpIiBzdHJva2Utd2lkdGg9IjMiLz4KICAgIDxjaXJjbGUgY3g9IjAiIGN5PSIwIiByPSIzMiIgZmlsbD0iIzE0MTgxNSIvPgogICAgPGxpbmUgeDE9IjAiIHkxPSIwIiB4Mj0iMCIgeTI9Ii0xOCIgc3Ryb2tlPSIjZTVkNWJlIiBzdHJva2Utd2lkdGg9IjIuNSIvPgogICAgPGxpbmUgeDE9IjAiIHkxPSIwIiB4Mj0iMTQiIHkyPSI4IiBzdHJva2U9IiNlNWQ1YmUiIHN0cm9rZS13aWR0aD0iMiIvPgogICAgPGNpcmNsZSBjeD0iMCIgY3k9Ii00MyIgcj0iNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ1cmwoI211dGVkR29sZCkiIHN0cm9rZS13aWR0aD0iMiIvPgogIDwvZz4KCiAgPHRleHQgeD0iMTQyIiB5PSIzMTUiIGZvbnQtZmFtaWx5PSInQ2luemVsJywgc2VyaWYsIEdlb3JnaWEiIGZvbnQtc2l6ZT0iMjAiIGZvbnQtd2VpZ2h0PSI5MDAiIGZpbGw9InVybCgjbXV0ZWRHb2xkKSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgbGV0dGVyLXNwYWNpbmc9IjMiPlJVSEVUQUc8L3RleHQ+CiAgPHRleHQgeD0iMTQyIiB5PSIzNDAiIGZvbnQtZmFtaWx5PSInUGxheWZhaXIgRGlzcGxheScsIHNlcmlmIiBmb250LXNpemU9IjEzIiBmb250LXN0eWxlPSJpdGFsaWMiIGZpbGw9IiM5Y2EzYWYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGxldHRlci1zcGFjaW5nPSIxIj5TYWxvbiBnZXNjaGxvc3NlbjwvdGV4dD4KPC9zdmc+"
  },
  {
    "name": "ARC Raiders",
    "keywords": [
      "arc raiders",
      "arc",
      "raiders",
      "embark",
      "ark raiders"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1808500/library_600x900.jpg"
  },
  {
    "name": "Red Dead Redemption 2",
    "keywords": [
      "red dead redemption 2",
      "red dead",
      "red ded",
      "red ded redemption 2",
      "rdr2",
      "rdr",
      "arthur morgan",
      "red dead 2"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1174180/library_600x900.jpg"
  },
  {
    "name": "Call of Duty: Black Ops 6",
    "keywords": [
      "call of duty",
      "cod",
      "black ops 6",
      "bo6",
      "black ops",
      "warzone"
    ],
    "cover": "https://static-cdn.jtvnw.net/ttv-boxart/Call%20of%20Duty:%20Black%20Ops%206-285x380.jpg"
  },
  {
    "name": "Call of Duty: Warzone",
    "keywords": [
      "warzone",
      "cod warzone",
      "wz"
    ],
    "cover": "https://static-cdn.jtvnw.net/ttv-boxart/Call%20of%20Duty:%20Warzone-285x380.jpg"
  },
  {
    "name": "Counter-Strike 2",
    "keywords": [
      "cs2",
      "counter strike",
      "counter-strike",
      "cs:go",
      "csgo"
    ],
    "cover": "https://static-cdn.jtvnw.net/ttv-boxart/Counter-Strike%202-285x380.jpg"
  },
  {
    "name": "Valorant",
    "keywords": [
      "valorant",
      "valo",
      "riot"
    ],
    "cover": "https://static-cdn.jtvnw.net/ttv-boxart/Valorant-285x380.jpg"
  },
  {
    "name": "Apex Legends",
    "keywords": [
      "apex",
      "apex legends"
    ],
    "cover": "https://static-cdn.jtvnw.net/ttv-boxart/Apex%20Legends-285x380.jpg"
  },
  {
    "name": "Fortnite",
    "keywords": [
      "fortnite",
      "fn",
      "battle royale"
    ],
    "cover": "https://static-cdn.jtvnw.net/ttv-boxart/Fortnite-285x380.jpg"
  },
  {
    "name": "Grand Theft Auto V",
    "keywords": [
      "gta",
      "gta 5",
      "gta v",
      "grand theft auto",
      "fivem",
      "gta rp"
    ],
    "cover": "https://static-cdn.jtvnw.net/ttv-boxart/Grand%20Theft%20Auto%20V-285x380.jpg"
  },
  {
    "name": "EA Sports FC 25",
    "keywords": [
      "fc 25",
      "ea fc",
      "fifa",
      "fifa 25",
      "ea sports fc 25",
      "fussball"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2669320/library_600x900.jpg"
  },
  {
    "name": "EA Sports FC 24",
    "keywords": [
      "fc 24",
      "fifa 24",
      "ea fc 24"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2195250/library_600x900.jpg"
  },
  {
    "name": "Rocket League",
    "keywords": [
      "rocket league",
      "rl"
    ],
    "cover": "https://static-cdn.jtvnw.net/ttv-boxart/Rocket%20League-285x380.jpg"
  },
  {
    "name": "Tom Clancy's Rainbow Six Siege",
    "keywords": [
      "rainbow six",
      "r6",
      "siege",
      "r6s"
    ],
    "cover": "https://static-cdn.jtvnw.net/ttv-boxart/Tom%20Clancy's%20Rainbow%20Six%20Siege-285x380.jpg"
  },
  {
    "name": "Overwatch 2",
    "keywords": [
      "overwatch",
      "ow",
      "ow2",
      "overwatch 2"
    ],
    "cover": "https://static-cdn.jtvnw.net/ttv-boxart/Overwatch%202-285x380.jpg"
  },
  {
    "name": "PUBG: BATTLEGROUNDS",
    "keywords": [
      "pubg",
      "battlegrounds"
    ],
    "cover": "https://static-cdn.jtvnw.net/ttv-boxart/PUBG:%20BATTLEGROUNDS-285x380.jpg"
  },
  {
    "name": "Escape from Tarkov",
    "keywords": [
      "tarkov",
      "eft"
    ],
    "cover": "https://static-cdn.jtvnw.net/ttv-boxart/Escape%20from%20Tarkov-285x380.jpg"
  },
  {
    "name": "Rust",
    "keywords": [
      "rust",
      "survival"
    ],
    "cover": "https://static-cdn.jtvnw.net/ttv-boxart/Rust-285x380.jpg"
  },
  {
    "name": "Helldivers 2",
    "keywords": [
      "helldivers",
      "helldivers 2",
      "hd2"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/553850/library_600x900.jpg"
  },
  {
    "name": "Space Marine 2",
    "keywords": [
      "space marine",
      "space marine 2",
      "warhammer"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2183900/library_600x900.jpg"
  },
  {
    "name": "S.T.A.L.K.E.R. 2: Heart of Chornobyl",
    "keywords": [
      "stalker",
      "stalker 2",
      "chornobyl"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1643320/library_600x900.jpg"
  },
  {
    "name": "The Witcher 3: Wild Hunt Remastered",
    "keywords": [
      "witcher",
      "witcher 3",
      "geralt"
    ],
    "cover": "https://static-cdn.jtvnw.net/ttv-boxart/The%20Witcher%203:%20Wild%20Hunt-285x380.jpg"
  },
  {
    "name": "Elden Ring",
    "keywords": [
      "elden ring",
      "er",
      "fromsoftware",
      "shadow of the erdtree"
    ],
    "cover": "https://static-cdn.jtvnw.net/ttv-boxart/Elden%20Ring-285x380.jpg"
  },
  {
    "name": "Black Myth: Wukong",
    "keywords": [
      "wukong",
      "black myth",
      "monkey"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2358720/library_600x900.jpg"
  },
  {
    "name": "Baldur's Gate 3",
    "keywords": [
      "baldurs gate",
      "bg3",
      "baldur's gate 3"
    ],
    "cover": "https://static-cdn.jtvnw.net/ttv-boxart/Baldur's%20Gate%203-285x380.jpg"
  },
  {
    "name": "Cyberpunk 2077",
    "keywords": [
      "cyberpunk",
      "cp2077",
      "phantom liberty"
    ],
    "cover": "https://static-cdn.jtvnw.net/ttv-boxart/Cyberpunk%202077-285x380.jpg"
  },
  {
    "name": "World of Warcraft",
    "keywords": [
      "wow",
      "world of warcraft",
      "warcraft",
      "the war within"
    ],
    "cover": "https://static-cdn.jtvnw.net/ttv-boxart/World%20of%20Warcraft-285x380.jpg"
  },
  {
    "name": "Diablo IV",
    "keywords": [
      "diablo",
      "diablo 4",
      "diablo iv",
      "vessel of hatred"
    ],
    "cover": "https://static-cdn.jtvnw.net/ttv-boxart/Diablo%20IV-285x380.jpg"
  },
  {
    "name": "Path of Exile 2",
    "keywords": [
      "poe 2",
      "path of exile 2"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2694490/library_600x900.jpg"
  },
  {
    "name": "Path of Exile",
    "keywords": [
      "poe",
      "path of exile"
    ],
    "cover": "https://static-cdn.jtvnw.net/ttv-boxart/Path%20of%20Exile-285x380.jpg"
  },
  {
    "name": "Dead by Daylight",
    "keywords": [
      "dbd",
      "dead by daylight"
    ],
    "cover": "https://static-cdn.jtvnw.net/ttv-boxart/Dead%20by%20Daylight-285x380.jpg"
  },
  {
    "name": "Phasmophobia",
    "keywords": [
      "phasmo",
      "phasmophobia",
      "geister"
    ],
    "cover": "https://static-cdn.jtvnw.net/ttv-boxart/Phasmophobia-285x380.jpg"
  },
  {
    "name": "Lethal Company",
    "keywords": [
      "lethal",
      "lethal company"
    ],
    "cover": "https://static-cdn.jtvnw.net/ttv-boxart/Lethal%20Company-285x380.jpg"
  },
  {
    "name": "Minecraft",
    "keywords": [
      "minecraft",
      "mc"
    ],
    "cover": "https://static-cdn.jtvnw.net/ttv-boxart/Minecraft-285x380.jpg"
  },
  {
    "name": "Palworld",
    "keywords": [
      "palworld",
      "pals"
    ],
    "cover": "https://static-cdn.jtvnw.net/ttv-boxart/Palworld-285x380.jpg"
  },
  {
    "name": "The Finals",
    "keywords": [
      "the finals",
      "finals"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2073850/library_600x900.jpg"
  },
  {
    "name": "F1 24",
    "keywords": [
      "f1",
      "f1 24",
      "formula 1",
      "racing"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2488620/library_600x900.jpg"
  },
  {
    "name": "Forza Horizon 5",
    "keywords": [
      "forza",
      "fh5",
      "forza horizon"
    ],
    "cover": "https://static-cdn.jtvnw.net/ttv-boxart/Forza%20Horizon%205-285x380.jpg"
  },
  {
    "name": "Assetto Corsa",
    "keywords": [
      "assetto",
      "assetto corsa",
      "sim racing"
    ],
    "cover": "https://static-cdn.jtvnw.net/ttv-boxart/Assetto%20Corsa-285x380.jpg"
  },
  {
    "name": "PDC World Championship Darts",
    "keywords": [
      "pdc",
      "darts pro",
      "darts turnier"
    ],
    "cover": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyODUiIGhlaWdodD0iMzgwIiB2aWV3Qm94PSIwIDAgMjg1IDM4MCI+CiAgPGRlZnM+CiAgICA8cmFkaWFsR3JhZGllbnQgaWQ9ImRhcnRCZyIgY3g9IjUwJSIgY3k9IjQyJSIgcj0iNTUlIj4KICAgICAgPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzE0MmUyMiIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjYwJSIgc3RvcC1jb2xvcj0iIzBiMWExMyIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiMwNDBiMDgiLz4KICAgIDwvcmFkaWFsR3JhZGllbnQ+CiAgICA8bGluZWFyR3JhZGllbnQgaWQ9ImdvbGRHcmFkIiB4MT0iMCUiIHkxPSIwJSIgeDI9IjEwMCUiIHkyPSIxMDAlIj4KICAgICAgPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2ZjZWRiZSIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjM1JSIgc3RvcC1jb2xvcj0iI2Q0YWYzNyIvPgogICAgICA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiM4YzZkMjMiLz4KICAgIDwvbGluZWFyR3JhZGllbnQ+CiAgPC9kZWZzPgogIDxyZWN0IHdpZHRoPSIyODUiIGhlaWdodD0iMzgwIiByeD0iMTIiIGZpbGw9InVybCgjZGFydEJnKSIgc3Ryb2tlPSJ1cmwoI2dvbGRHcmFkKSIgc3Ryb2tlLXdpZHRoPSIyLjUiLz4KICA8cmVjdCB4PSI4IiB5PSI4IiB3aWR0aD0iMjY5IiBoZWlnaHQ9IjM2NCIgcng9IjgiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyMTIsMTc1LDU1LDAuMykiIHN0cm9rZS13aWR0aD0iMSIvPgogIAogIDwhLS0gRGFydGJvYXJkIFJpbmdzIC0tPgogIDxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDE0MiwgMTYwKSI+CiAgICA8Y2lyY2xlIGN4PSIwIiBjeT0iMCIgcj0iOTUiIGZpbGw9Im5vbmUiIHN0cm9rZT0idXJsKCNnb2xkR3JhZCkiIHN0cm9rZS13aWR0aD0iMS41IiBvcGFjaXR5PSIwLjMiLz4KICAgIDxjaXJjbGUgY3g9IjAiIGN5PSIwIiByPSI4MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ1cmwoI2dvbGRHcmFkKSIgc3Ryb2tlLXdpZHRoPSI2IiBvcGFjaXR5PSIwLjYiLz4KICAgIDxjaXJjbGUgY3g9IjAiIGN5PSIwIiByPSI1OCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ1cmwoI2dvbGRHcmFkKSIgc3Ryb2tlLXdpZHRoPSIyIiBvcGFjaXR5PSIwLjQiLz4KICAgIDxjaXJjbGUgY3g9IjAiIGN5PSIwIiByPSIzNiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ1cmwoI2dvbGRHcmFkKSIgc3Ryb2tlLXdpZHRoPSI1IiBvcGFjaXR5PSIwLjc1Ii8+CiAgICA8Y2lyY2xlIGN4PSIwIiBjeT0iMCIgcj0iMTYiIGZpbGw9IiM5OTFiMWIiIHN0cm9rZT0idXJsKCNnb2xkR3JhZCkiIHN0cm9rZS13aWR0aD0iMiIvPgogICAgPGNpcmNsZSBjeD0iMCIgY3k9IjAiIHI9IjciIGZpbGw9IiNmY2VkYmUiLz4KICAgIDwhLS0gTGluZXMgLS0+CiAgICA8bGluZSB4MT0iLTk1IiB5MT0iMCIgeDI9Ijk1IiB5Mj0iMCIgc3Ryb2tlPSJ1cmwoI2dvbGRHcmFkKSIgc3Ryb2tlLXdpZHRoPSIxIiBvcGFjaXR5PSIwLjMiLz4KICAgIDxsaW5lIHgxPSIwIiB5MT0iLTk1IiB4Mj0iMCIgeTI9Ijk1IiBzdHJva2U9InVybCgjZ29sZEdyYWQpIiBzdHJva2Utd2lkdGg9IjEiIG9wYWNpdHk9IjAuMyIvPgogICAgPGxpbmUgeDE9Ii02NyIgeTE9Ii02NyIgeDI9IjY3IiB5Mj0iNjciIHN0cm9rZT0idXJsKCNnb2xkR3JhZCkiIHN0cm9rZS13aWR0aD0iMSIgb3BhY2l0eT0iMC4zIi8+CiAgICA8bGluZSB4MT0iLTY3IiB5MT0iNjciIHgyPSI2NyIgeTI9Ii02NyIgc3Ryb2tlPSJ1cmwoI2dvbGRHcmFkKSIgc3Ryb2tlLXdpZHRoPSIxIiBvcGFjaXR5PSIwLjMiLz4KICA8L2c+CgogIDwhLS0gSGVhZGVyICYgRm9vdGVyIFR5cG9ncmFwaHkgLS0+CiAgPHRleHQgeD0iMTQyIiB5PSI0OCIgZm9udC1mYW1pbHk9IidDaW56ZWwnLCBzZXJpZiwgR2VvcmdpYSIgZm9udC1zaXplPSIxMiIgZm9udC13ZWlnaHQ9IjkwMCIgZmlsbD0idXJsKCNnb2xkR3JhZCkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGxldHRlci1zcGFjaW5nPSI0Ij7impwgNTAxIERBUlRTIOKanDwvdGV4dD4KICA8bGluZSB4MT0iNjAiIHkxPSI1NiIgeDI9IjIyNSIgeTI9IjU2IiBzdHJva2U9InVybCgjZ29sZEdyYWQpIiBzdHJva2Utd2lkdGg9IjEiIG9wYWNpdHk9IjAuNCIvPgoKICA8dGV4dCB4PSIxNDIiIHk9IjMxNSIgZm9udC1mYW1pbHk9IidDaW56ZWwnLCBzZXJpZiwgR2VvcmdpYSIgZm9udC1zaXplPSIyMCIgZm9udC13ZWlnaHQ9IjkwMCIgZmlsbD0idXJsKCNnb2xkR3JhZCkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGxldHRlci1zcGFjaW5nPSIzIj5EQVJUUyBTQUxPTjwvdGV4dD4KICA8dGV4dCB4PSIxNDIiIHk9IjM0MCIgZm9udC1mYW1pbHk9IidQbGF5ZmFpciBEaXNwbGF5Jywgc2VyaWYiIGZvbnQtc2l6ZT0iMTMiIGZvbnQtc3R5bGU9Iml0YWxpYyIgZmlsbD0iI2NmYmVhYSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgbGV0dGVyLXNwYWNpbmc9IjEiPlBmZWlsZSBmbGllZ2VuIGFtIEJvYXJkPC90ZXh0Pgo8L3N2Zz4="
  },
  {
    "name": "League of Legends",
    "keywords": [
      "lol",
      "league of legends",
      "league",
      "riot"
    ],
    "cover": "https://static-cdn.jtvnw.net/ttv-boxart/League%20of%20Legends-285x380.jpg"
  },
  {
    "name": "Dota 2",
    "keywords": [
      "dota",
      "dota 2"
    ],
    "cover": "https://static-cdn.jtvnw.net/ttv-boxart/Dota%202-285x380.jpg"
  },
  {
    "name": "Just Chatting",
    "keywords": [
      "talk",
      "just chatting",
      "labern",
      "talkrunde",
      "irl"
    ],
    "cover": "https://static-cdn.jtvnw.net/ttv-boxart/Just%20Chatting-285x380.jpg"
  }
]

  // ==========================================
  // WOCHEN-, DATUMS- & SYNC-HILFSFUNKTIONEN
  // ==========================================
  const DAY_NAMES_WEEK = ['MONTAG', 'DIENSTAG', 'MITTWOCH', 'DONNERSTAG', 'FREITAG', 'SAMSTAG', 'SONNTAG'];
  const MONTH_NAMES = ['JAN', 'FEB', 'MÄR', 'APR', 'MAI', 'JUN', 'JUL', 'AUG', 'SEP', 'OKT', 'NOV', 'DEZ'];
  const MONTH_FULL_NAMES = ['JANUAR', 'FEBRUAR', 'MÄRZ', 'APRIL', 'MAI', 'JUNI', 'JULI', 'AUGUST', 'SEPTEMBER', 'OKTOBER', 'NOVEMBER', 'DEZEMBER'];

  const THEME_TO_CANONICAL = {
    'theme-green-gold': 'manor',
    'theme-bordeaux-gold': 'reserve',
    'theme-navy-silver': 'navy',
    'theme-amber-lounge': 'amber',
    'theme-black-gold': 'black',
  };
  const CANONICAL_TO_THEME = {
    manor: 'theme-green-gold',
    reserve: 'theme-bordeaux-gold',
    navy: 'theme-navy-silver',
    amber: 'theme-amber-lounge',
    black: 'theme-black-gold',
  };

  function toLocalIsoDate(d) {
    const dt = d instanceof Date ? d : new Date(d);
    if (isNaN(dt.getTime())) return toLocalIsoDate(getMondayOfCurrentWeek());
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, '0');
    const day = String(dt.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function parseLocalDate(raw) {
    if (!raw) return null;
    if (raw instanceof Date) {
      return isNaN(raw.getTime()) ? null : new Date(raw.getFullYear(), raw.getMonth(), raw.getDate());
    }
    const str = String(raw).trim();
    const ymd = str.match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (ymd) {
      return new Date(Number(ymd[1]), Number(ymd[2]) - 1, Number(ymd[3]));
    }
    const parsed = new Date(str);
    return isNaN(parsed.getTime()) ? null : new Date(parsed.getFullYear(), parsed.getMonth(), parsed.getDate());
  }

  function getMondayOfCurrentWeek(now = new Date()) {
    try {
      const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Berlin',
        year: 'numeric',
        month: 'numeric',
        day: 'numeric',
        weekday: 'short',
      }).formatToParts(now);
      const map = {};
      parts.forEach((p) => { map[p.type] = p.value; });
      const wd = { Mon: 0, Tue: 1, Wed: 2, Thu: 3, Fri: 4, Sat: 5, Sun: 6 }[map.weekday] ?? ((now.getDay() + 6) % 7);
      const monday = new Date(Number(map.year), Number(map.month) - 1, Number(map.day));
      monday.setDate(monday.getDate() - wd);
      monday.setHours(0, 0, 0, 0);
      return monday;
    } catch {
      const d = new Date(now);
      const wd = (d.getDay() + 6) % 7;
      d.setDate(d.getDate() - wd);
      d.setHours(0, 0, 0, 0);
      return d;
    }
  }

  function getWeekNumber(d) {
    const dt = parseLocalDate(d) || getMondayOfCurrentWeek();
    const target = new Date(dt.getFullYear(), dt.getMonth(), dt.getDate());
    const dayNr = (target.getDay() + 6) % 7;
    target.setDate(target.getDate() - dayNr + 3);
    const firstThursday = target.valueOf();
    target.setMonth(0, 1);
    if (target.getDay() !== 4) {
      target.setMonth(0, 1 + ((4 - target.getDay()) + 7) % 7);
    }
    return 1 + Math.ceil((firstThursday - target) / 604800000);
  }

  function formatDateForDayFromMonday(monday, dayIndex) {
    const base = parseLocalDate(monday) || getMondayOfCurrentWeek();
    const d = new Date(base.getFullYear(), base.getMonth(), base.getDate() + (Number(dayIndex) || 0));
    const dayNum = String(d.getDate()).padStart(2, '0');
    const monthStr = MONTH_NAMES[d.getMonth()];
    return `${dayNum}. ${monthStr}`;
  }

  function computeDateRangeFromMonday(monday) {
    const base = parseLocalDate(monday) || getMondayOfCurrentWeek();
    const sunday = new Date(base.getFullYear(), base.getMonth(), base.getDate() + 6);
    const startDay = String(base.getDate()).padStart(2, '0');
    const startMonth = MONTH_FULL_NAMES[base.getMonth()];
    const endDay = String(sunday.getDate()).padStart(2, '0');
    const endMonth = MONTH_FULL_NAMES[sunday.getMonth()];
    const endYear = sunday.getFullYear();
    return `${startDay}. ${startMonth} – ${endDay}. ${endMonth} ${endYear}`;
  }

  function resolveDayIndex(day, fallback = 0) {
    const rawName = String(day?.dayName || '').trim().toUpperCase();
    const found = DAY_NAMES_WEEK.findIndex((w) => rawName.startsWith(w.slice(0, 2)));
    if (found >= 0) return found;
    const idx = Number(day?.dayIndex);
    return (Number.isInteger(idx) && idx >= 0 && idx <= 6) ? idx : (fallback % 7);
  }

  function inferCoverPreset(day) {
    const cover = String(day?.coverUrl || '');
    const type = String(day?.dayType || '').toLowerCase();
    const tag = String(day?.tag || '').toUpperCase();
    if (cover === SALON_COVERS.DARTS_COVER_SVG || type === 'darts' || tag.includes('DART')) return 'darts';
    if (cover === SALON_COVERS.KITCHEN_COVER_SVG || type === 'kitchen' || tag.includes('KITCHEN') || tag.includes('KOCH')) return 'kitchen';
    if (cover === SALON_COVERS.REACTION_COVER_SVG || type === 'reaction' || tag.includes('REACT')) return 'reaction';
    if (cover === SALON_COVERS.PAUSE_COVER_SVG || type === 'off' || type === 'pause' || /^(RUHETAG|OFF|PAUSE|FREI)$/.test(tag)) return 'pause';
    if (cover === SALON_COVERS.GAMING_COVER_SVG) return 'gaming';
    return '';
  }

  function resolveCoverFromPreset(preset, fallbackGame, isStream, dayType) {
    if (preset === 'darts') return SALON_COVERS.DARTS_COVER_SVG;
    if (preset === 'kitchen') return SALON_COVERS.KITCHEN_COVER_SVG;
    if (preset === 'reaction') return SALON_COVERS.REACTION_COVER_SVG;
    if (preset === 'pause' || preset === 'off') return SALON_COVERS.PAUSE_COVER_SVG;
    if (preset === 'gaming') return SALON_COVERS.GAMING_COVER_SVG;
    if (isStream === false || dayType === 'off') return SALON_COVERS.PAUSE_COVER_SVG;
    return findCoverInCatalog(fallbackGame) || SALON_COVERS.GAMING_COVER_SVG;
  }

  function createDefaultState(now = new Date()) {
    const monday = getMondayOfCurrentWeek(now);
    const weekTag = `KW ${getWeekNumber(monday)}`;
    const dateRange = computeDateRangeFromMonday(monday);
    return {
      streamerName: 'DOPPEL XP',
      motto: 'Wochenprogramm des Salons',
      weekTag,
      startDate: monday,
      dateRange,
      activeFormat: 'story',
      activeTheme: 'theme-green-gold',
      editorialLayout: 'pure',
      editorialFont: 'playfair',
      editorialAccent: 'gold',
      showCovers: true,
      backdropDataUrl: '',
      backdropScrim: 74,
      vignette: true,
      cornerOrnaments: false,
      socials: {
        twitch: 'twitch.tv/d0ppelxp',
        youtube: 'DOPPEL XP',
        discord: 'discord.gg/8aWnbTwJTM',
        instagram: '@d0ppelxp'
      },
      days: [
        {
          id: 'day-1',
          dayIndex: 0,
          dayName: 'MONTAG',
          dateStr: formatDateForDayFromMonday(monday, 0),
          time: '19:00 UHR',
          isStream: true,
          dayType: 'darts',
          game: '501 Darts Salon',
          subtitle: 'Pfeile fliegen am Board',
          tag: '501 DARTS',
          guestName: '',
          coverUrl: SALON_COVERS.DARTS_COVER_SVG,
          isHighlight: false,
          highlightLabel: '👑 SPECIAL EVENT',
          highlightStyle: 'both'
        },
        {
          id: 'day-2',
          dayIndex: 1,
          dayName: 'DIENSTAG',
          dateStr: formatDateForDayFromMonday(monday, 1),
          time: '19:00 UHR',
          isStream: true,
          dayType: 'gaming',
          game: 'Salon Gaming Night',
          subtitle: 'Gaming & Community',
          tag: 'GAME NIGHT',
          guestName: '',
          coverUrl: SALON_COVERS.GAMING_COVER_SVG,
          isHighlight: false,
          highlightLabel: '👑 SPECIAL EVENT',
          highlightStyle: 'both'
        },
        {
          id: 'day-3',
          dayIndex: 2,
          dayName: 'MITTWOCH',
          dateStr: formatDateForDayFromMonday(monday, 2),
          time: '19:00 UHR',
          isStream: true,
          dayType: 'gaming',
          game: 'Salon Gaming Night',
          subtitle: 'Gaming & Community',
          tag: 'GAME NIGHT',
          guestName: '',
          coverUrl: SALON_COVERS.GAMING_COVER_SVG,
          isHighlight: false,
          highlightLabel: '👑 SPECIAL EVENT',
          highlightStyle: 'both'
        },
        {
          id: 'day-4',
          dayIndex: 3,
          dayName: 'DONNERSTAG',
          dateStr: formatDateForDayFromMonday(monday, 3),
          time: '19:00 UHR',
          isStream: true,
          dayType: 'darts',
          game: '501 Darts Salon',
          subtitle: 'Pfeile fliegen am Board',
          tag: '501 DARTS',
          guestName: '',
          coverUrl: SALON_COVERS.DARTS_COVER_SVG,
          isHighlight: true,
          highlightLabel: '🎯 501 TURNIER',
          highlightStyle: 'both'
        },
        {
          id: 'day-5',
          dayIndex: 4,
          dayName: 'FREITAG',
          dateStr: formatDateForDayFromMonday(monday, 4),
          time: '19:00 UHR',
          isStream: true,
          dayType: 'gaming',
          game: 'Salon Gaming Night',
          subtitle: 'Gaming & Community',
          tag: 'GAME NIGHT',
          guestName: '',
          coverUrl: SALON_COVERS.GAMING_COVER_SVG,
          isHighlight: false,
          highlightLabel: '👑 SPECIAL EVENT',
          highlightStyle: 'both'
        },
        {
          id: 'day-6',
          dayIndex: 5,
          dayName: 'SAMSTAG',
          dateStr: formatDateForDayFromMonday(monday, 5),
          time: '19:00 UHR',
          isStream: true,
          dayType: 'kitchen',
          game: 'The Estate Kitchen',
          subtitle: 'Kochen mit Max & Chris',
          tag: 'ESTATE KITCHEN',
          guestName: '',
          coverUrl: SALON_COVERS.KITCHEN_COVER_SVG,
          isHighlight: false,
          highlightLabel: '👑 SPECIAL EVENT',
          highlightStyle: 'both'
        },
        {
          id: 'day-7',
          dayIndex: 6,
          dayName: 'SONNTAG',
          dateStr: formatDateForDayFromMonday(monday, 6),
          time: '19:00 UHR',
          isStream: true,
          dayType: 'gaming',
          game: 'Salon Gaming Night',
          subtitle: 'Gaming & Community',
          tag: 'GAME NIGHT',
          guestName: '',
          coverUrl: SALON_COVERS.GAMING_COVER_SVG,
          isHighlight: false,
          highlightLabel: '👑 SPECIAL EVENT',
          highlightStyle: 'both'
        }
      ]
    };
  }

  const defaultState = createDefaultState();

  let expandedDayIds = new Set();
  let hasInitializedAccordion = false;
  let state = JSON.parse(JSON.stringify(defaultState));
  state.startDate = new Date(defaultState.startDate);

  // ==========================================
  // SALON TEMPLATES & PROFILES ENGINE
  // ==========================================
  const BUILTIN_TEMPLATES = [
    {
      id: 'builtin-mockup-salon',
      name: '🏛️ Der Salon (Original: Darts, Gaming & Kitchen)',
      isBuiltin: true,
      motto: 'Wochenprogramm des Salons',
      days: defaultState.days
    },
    {
      id: 'builtin-darts-focus',
      name: '🎯 501 Darts & Turnier-Woche',
      isBuiltin: true,
      motto: '501 Darts am Board & Turniere',
      days: [
        { dayIndex: 0, dayName: 'MONTAG', time: '19:00 UHR', isStream: true, dayType: 'darts', game: '501 Darts Salon', subtitle: 'Pfeile fliegen & Warmup', tag: '501 DARTS', guestName: '', coverUrl: SALON_COVERS.DARTS_COVER_SVG },
        { dayIndex: 2, dayName: 'MITTWOCH', time: '19:00 UHR', isStream: true, dayType: 'darts', game: '501 Darts Salon', subtitle: 'Turnier-Training & Community', tag: '501 DARTS', guestName: '', coverUrl: SALON_COVERS.DARTS_COVER_SVG },
        { dayIndex: 4, dayName: 'FREITAG', time: '19:00 UHR', isStream: true, dayType: 'darts', game: 'Großes Salon-Turnier', subtitle: 'PDC Rules & Community Match', tag: '501 DARTS', guestName: '', coverUrl: SALON_COVERS.DARTS_COVER_SVG },
        { dayIndex: 5, dayName: 'SAMSTAG', time: '18:00 UHR', isStream: true, dayType: 'kitchen', game: 'The Estate Kitchen', subtitle: 'Kochen & Darts-Aftershow', tag: 'ESTATE KITCHEN', guestName: '', coverUrl: SALON_COVERS.KITCHEN_COVER_SVG }
      ]
    },
    {
      id: 'builtin-gaming-week',
      name: '🎮 Volle 7-Tage Gaming Night Woche',
      isBuiltin: true,
      motto: 'Salon Gaming Nights non-stop',
      days: [
        { dayIndex: 0, dayName: 'MONTAG', time: '19:00 UHR', isStream: true, dayType: 'gaming', game: 'Salon Gaming Night', subtitle: 'Community Talk & Start', tag: 'GAME NIGHT', guestName: '', coverUrl: SALON_COVERS.GAMING_COVER_SVG },
        { dayIndex: 1, dayName: 'DIENSTAG', time: '19:00 UHR', isStream: true, dayType: 'gaming', game: 'Call of Duty: Warzone', subtitle: 'Squad-Action im Salon', tag: 'GAME NIGHT', guestName: '', coverUrl: 'https://static-cdn.jtvnw.net/ttv-boxart/512710-285x380.jpg' },
        { dayIndex: 2, dayName: 'MITTWOCH', time: '19:00 UHR', isStream: true, dayType: 'gaming', game: 'Counter-Strike 2', subtitle: 'Premier Matchmaking', tag: 'GAME NIGHT', guestName: '', coverUrl: 'https://static-cdn.jtvnw.net/ttv-boxart/32399_IGDB-285x380.jpg' },
        { dayIndex: 3, dayName: 'DONNERSTAG', time: '19:00 UHR', isStream: true, dayType: 'gaming', game: 'EA Sports FC 25', subtitle: 'Ultimate Team Weekend League', tag: 'GAME NIGHT', guestName: '', coverUrl: 'https://static-cdn.jtvnw.net/ttv-boxart/EA%20Sports%20FC%2025-285x380.jpg' },
        { dayIndex: 4, dayName: 'FREITAG', time: '20:00 UHR', isStream: true, dayType: 'gaming', game: 'Grand Theft Auto V', subtitle: 'Salon Crime Night', tag: 'GAME NIGHT', guestName: '', coverUrl: 'https://static-cdn.jtvnw.net/ttv-boxart/32982_IGDB-285x380.jpg' },
        { dayIndex: 5, dayName: 'SAMSTAG', time: '19:00 UHR', isStream: true, dayType: 'kitchen', game: 'The Estate Kitchen', subtitle: 'Kochen mit Max & Chris', tag: 'ESTATE KITCHEN', guestName: '', coverUrl: SALON_COVERS.KITCHEN_COVER_SVG },
        { dayIndex: 6, dayName: 'SONNTAG', time: '17:00 UHR', isStream: true, dayType: 'reaction', game: 'Reaction Salon', subtitle: 'Highlights & Wochenausklang', tag: 'REACTION', guestName: '', coverUrl: SALON_COVERS.REACTION_COVER_SVG }
      ]
    },
    {
      id: 'builtin-gourmet-community',
      name: '🍴 Gourmet & Community Weekend',
      isBuiltin: true,
      motto: 'Kochen, Genuss & Darts',
      days: [
        { dayIndex: 1, dayName: 'DIENSTAG', time: '19:00 UHR', isStream: true, dayType: 'reaction', game: 'Reaction Salon', subtitle: 'Food-Reactions & Cooking Talk', tag: 'REACTION', guestName: '', coverUrl: SALON_COVERS.REACTION_COVER_SVG },
        { dayIndex: 3, dayName: 'DONNERSTAG', time: '19:00 UHR', isStream: true, dayType: 'darts', game: '501 Darts Salon', subtitle: 'Pfeile fliegen am Board', tag: '501 DARTS', guestName: '', coverUrl: SALON_COVERS.DARTS_COVER_SVG },
        { dayIndex: 5, dayName: 'SAMSTAG', time: '17:30 UHR', isStream: true, dayType: 'kitchen', game: 'The Estate Kitchen', subtitle: '3-Gänge Menü mit Max & Chris', tag: 'ESTATE KITCHEN', guestName: '', coverUrl: SALON_COVERS.KITCHEN_COVER_SVG }
      ]
    }
  ];

  function loadCustomTemplates() {
    try {
      const raw = localStorage.getItem(TEMPLATES_STORAGE_KEY);
      if (raw) {
        const list = JSON.parse(raw);
        if (Array.isArray(list)) return list;
      }
    } catch (e) {
      console.warn('Template load error:', e);
    }
    return [];
  }

  function saveCustomTemplates(list) {
    try {
      localStorage.setItem(TEMPLATES_STORAGE_KEY, JSON.stringify(list));
    } catch (e) {
      console.warn('Template save error:', e);
    }
  }

  function getAllTemplates() {
    return [...BUILTIN_TEMPLATES, ...loadCustomTemplates()];
  }

  function renderTemplatesDropdown(selectedId = null) {
    const sel = document.getElementById('selTemplates');
    const btnDel = document.getElementById('btnDeleteTemplate');
    if (!sel) return;

    sel.innerHTML = '';

    const groupBuiltin = document.createElement('optgroup');
    groupBuiltin.label = '⚜️ Vordefinierte Salon-Vorlagen';
    BUILTIN_TEMPLATES.forEach(t => {
      const opt = document.createElement('option');
      opt.value = t.id;
      opt.textContent = t.name;
      groupBuiltin.appendChild(opt);
    });
    sel.appendChild(groupBuiltin);

    const customList = loadCustomTemplates();
    if (customList.length > 0) {
      const groupCustom = document.createElement('optgroup');
      groupCustom.label = '💾 Meine gespeicherten Vorlagen';
      customList.forEach(t => {
        const opt = document.createElement('option');
        opt.value = t.id;
        opt.textContent = '⭐ ' + t.name;
        groupCustom.appendChild(opt);
      });
      sel.appendChild(groupCustom);
    }

    if (selectedId) sel.value = selectedId;
    updateDeleteTemplateBtnVisibility();
  }

  function updateDeleteTemplateBtnVisibility() {
    const sel = document.getElementById('selTemplates');
    const btnDel = document.getElementById('btnDeleteTemplate');
    if (!sel || !btnDel) return;
    const currentId = sel.value;
    const isCustom = currentId && currentId.startsWith('custom-');
    btnDel.style.display = isCustom ? 'inline-flex' : 'none';
  }

  function applyTemplate(templateId) {
    const all = getAllTemplates();
    const t = all.find(item => item.id === templateId);
    if (!t) {
      showToast('Vorlage nicht gefunden!', 'error');
      return;
    }

    state.days = t.days.map((d, idx) => {
      const clone = Object.assign({}, d);
      clone.id = 'day-' + Date.now() + '-' + idx;
      clone.dateStr = formatDateForDay(clone.dayIndex || 0);
      clone.guestName = clone.guestName || '';
      return clone;
    });

    if (t.motto) {
      state.motto = t.motto;
      setInputValue('inpMotto', state.motto);
      const cardMotto = document.getElementById('cardMotto');
      if (cardMotto) cardMotto.textContent = state.motto;
    }

    renderDaysSidebar();
    renderCardDays();
    updateCounterBadge();
    saveState();

    showToast(`🏛️ Salon-Vorlage "${t.name}" angewendet!`, 'success');
  }

  function saveCurrentAsTemplate(name) {
    const cleanName = (name || '').trim();
    if (!cleanName) {
      showToast('Bitte einen Namen für die Vorlage eingeben!', 'error');
      return;
    }

    if (state.days.length === 0) {
      showToast('Keine Tage vorhanden!', 'info');
      return;
    }

    const customList = loadCustomTemplates();
    const newId = 'custom-' + Date.now();
    const clonedDays = state.days.map(d => Object.assign({}, d));

    const newTemplate = {
      id: newId,
      name: cleanName,
      isBuiltin: false,
      motto: state.motto,
      days: clonedDays
    };

    customList.push(newTemplate);
    saveCustomTemplates(customList);
    renderTemplatesDropdown(newId);

    showToast(`💾 Vorlage "${cleanName}" erfolgreich gespeichert!`, 'success');
  }

  function deleteSelectedTemplate() {
    const sel = document.getElementById('selTemplates');
    if (!sel) return;
    const templateId = sel.value;
    if (!templateId || !templateId.startsWith('custom-')) {
      showToast('Standard-Vorlagen können nicht gelöscht werden.', 'info');
      return;
    }

    const customList = loadCustomTemplates();
    const target = customList.find(t => t.id === templateId);
    const targetName = target ? target.name : 'Vorlage';

    if (!confirm(`Möchtest du die Vorlage "${targetName}" wirklich löschen?`)) return;

    const filtered = customList.filter(t => t.id !== templateId);
    saveCustomTemplates(filtered);
    renderTemplatesDropdown();

    showToast(`🗑️ Vorlage "${targetName}" gelöscht.`, 'info');
  }

  // ==========================================
  // STATE MANAGEMENT & ZWEI-WEGE CLOUD SYNC
  // ==========================================
  const CLIENT_ID = 'dxp-mob-' + Math.random().toString(36).slice(2, 8) + '-' + Date.now().toString(36);
  let lastLocalEditAt = 0;
  let lastCloudToastAt = 0;
  let pendingRemotePayload = null;
  let deferredRemoteTimer = null;
  let cloudEventSource = null;

  function setSyncPillStatus(mode, labelText) {
    const pill = document.getElementById('syncCloudPill');
    const lbl = document.getElementById('syncCloudLabel');
    if (pill) {
      pill.classList.remove('is-syncing', 'is-offline');
      if (mode === 'syncing') pill.classList.add('is-syncing');
      if (mode === 'offline') pill.classList.add('is-offline');
    }
    if (lbl) lbl.textContent = labelText;
  }

  function rollForwardStaleWeekIfPast(targetState, now = new Date()) {
    if (!targetState) return false;
    const currentMonday = getMondayOfCurrentWeek(now);
    const planMonday = parseLocalDate(targetState.startDate);
    const looksLikeLegacyOctDemo = targetState.weekTag === 'KW 44' && /OKTOBER/i.test(String(targetState.dateRange || ''));
    if (planMonday && planMonday.getTime() >= currentMonday.getTime() && !looksLikeLegacyOctDemo) {
      return false;
    }

    targetState.startDate = currentMonday;
    targetState.weekTag = `KW ${getWeekNumber(currentMonday)}`;
    targetState.dateRange = computeDateRangeFromMonday(currentMonday);
    if (Array.isArray(targetState.days)) {
      targetState.days.forEach((d, idx) => {
        const dayIdx = resolveDayIndex(d, idx);
        d.dayIndex = dayIdx;
        d.dateStr = formatDateForDayFromMonday(currentMonday, dayIdx);
      });
    }
    return true;
  }

  function normalizeDaysArray(rawDays, startMonday) {
    return (Array.isArray(rawDays) ? rawDays : []).map((d, idx) => {
      const merged = Object.assign({
        isHighlight: false,
        highlightLabel: '👑 SPECIAL EVENT',
        highlightStyle: 'both',
        guestName: ''
      }, d);
      const dayIdx = resolveDayIndex(merged, idx);
      merged.dayIndex = dayIdx;
      merged.dayName = merged.dayName || DAY_NAMES_WEEK[dayIdx];
      merged.id = merged.id || `day-${idx}-${dayIdx}-${Date.now()}`;
      merged.dateStr = merged.dateStr || formatDateForDayFromMonday(startMonday, dayIdx);
      const tagClean = String(merged.tag || '').trim().toUpperCase();
      const gameClean = String(merged.gameTitle || merged.game || '').trim().toUpperCase();
      if (merged.isStream === false || merged.dayType === 'off' || merged.dayType === 'pause' || /^(RUHETAG|OFF|PAUSE|FREI)$/.test(tagClean) || gameClean === 'SALON GESCHLOSSEN' || gameClean === 'RUHETAG') {
        merged.isStream = false;
        merged.dayType = 'off';
      } else {
        merged.isStream = true;
      }
      if (!merged.coverUrl || String(merged.coverUrl).length < 10) {
        merged.coverUrl = resolveCoverFromPreset(merged.coverPreset, merged.gameTitle || merged.game, merged.isStream, merged.dayType);
      } else if (merged.coverPreset && !String(merged.coverUrl).startsWith('http') && !String(merged.coverUrl).startsWith('data:image/')) {
        merged.coverUrl = resolveCoverFromPreset(merged.coverPreset, merged.gameTitle || merged.game, merged.isStream, merged.dayType);
      }
      return merged;
    });
  }

  function loadSavedState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const data = JSON.parse(raw);
        if (data && Array.isArray(data.days)) {
          state.streamerName = data.streamerName || state.streamerName;
          state.motto = data.motto || state.motto;
          state.weekTag = data.weekTag || state.weekTag;
          const savedStart = parseLocalDate(data.startDate);
          if (savedStart) state.startDate = savedStart;
          state.dateRange = data.dateRange || state.dateRange;
          state.activeFormat = data.activeFormat || state.activeFormat;
          state.activeTheme = data.activeTheme || 'theme-green-gold';
          state.vignette = (data.vignette !== undefined) ? data.vignette : true;
          state.cornerOrnaments = (data.cornerOrnaments !== undefined) ? data.cornerOrnaments : true;
          state.socials = Object.assign({}, defaultState.socials, data.socials || {});
          state.days = normalizeDaysArray(data.days, state.startDate);
          lastLoadedUpdatedAt = Number(data.updatedAt) || 0;
          rollForwardStaleWeekIfPast(state);
          return true;
        }
      }
    } catch (e) {
      console.warn('LocalStorage load notice:', e);
    }
    return false;
  }

  let cloudSyncTimer = null;
  let lastCloudPayload = null;
  let lastLoadedUpdatedAt = 0;

  function buildCloudStreamplanPayload(data) {
    const startMonday = parseLocalDate(data.startDate) || getMondayOfCurrentWeek();
    const mappedDays = (data.days || []).map((d, idx) => {
      const tagClean = String(d.tag || '').trim().toUpperCase();
      const isOff = d.isStream === false || d.dayType === 'off' || d.dayType === 'pause' || /^(RUHETAG|OFF|PAUSE|FREI)$/.test(tagClean);
      const dayIdx = resolveDayIndex(d, idx);
      const rawCover = String(d.coverUrl || '');
      const coverPreset = inferCoverPreset(d);
      const portableCover = rawCover.startsWith('http') || (!rawCover.startsWith('data:image/svg') && rawCover.length > 0 && rawCover.length <= 45000) ? rawCover : '';
      return {
        id: d.id || `day-${idx}`,
        dayIndex: dayIdx,
        dayName: d.dayName || DAY_NAMES_WEEK[dayIdx],
        dateStr: d.dateStr || '',
        time: d.time || '',
        isStream: !isOff,
        dayType: isOff ? 'off' : (d.dayType || 'stream'),
        isSpontan: !!(d.isSpontan || d.dayType === 'spontan' || /SPONTAN/i.test(tagClean)),
        isHighlight: !!d.isHighlight,
        highlightLabel: d.highlightLabel || '',
        highlightStyle: d.highlightStyle || 'both',
        game: d.game || '',
        gameTitle: d.gameTitle || '',
        subtitle: d.subtitle || '',
        tag: d.tag || '',
        guestName: d.guestName || '',
        coverPreset,
        coverUrl: portableCover,
      };
    });

    return {
      schemaVersion: 2,
      clientId: CLIENT_ID,
      source: 'doppelxp-streamplan',
      updatedAt: data.updatedAt || Date.now(),
      streamerName: data.streamerName || 'DOPPEL XP',
      motto: data.motto || 'Wochenprogramm des Salons',
      startDate: toLocalIsoDate(startMonday),
      weekTag: data.weekTag || '',
      dateRange: data.dateRange || '',
      activeFormat: data.activeFormat || state.activeFormat || 'story',
      themeKey: THEME_TO_CANONICAL[data.activeTheme || state.activeTheme] || 'manor',
      editorialLayout: data.editorialLayout || state.editorialLayout || 'pure',
      editorialFont: data.editorialFont || state.editorialFont || 'playfair',
      editorialAccent: data.editorialAccent || state.editorialAccent || 'gold',
      showCovers: (data.showCovers !== undefined) ? data.showCovers !== false : (state.showCovers !== false),
      vignette: data.vignette !== false,
      cornerOrnaments: data.cornerOrnaments !== false,
      socials: data.socials || state.socials,
      dayCount: mappedDays.length,
      days: mappedDays,
    };
  }

  function applyRemoteCloudState(cloud, { notifyToast = false } = {}) {
    if (!cloud || typeof cloud !== 'object') return false;
    const cloudTs = Number(cloud.updatedAt) || 0;
    if (cloudTs <= lastLoadedUpdatedAt) return false;
    if (cloud.clientId && cloud.clientId === CLIENT_ID) return false;

    const now = Date.now();
    const activeEl = document.activeElement;
    const isTypingInEditor = activeEl && /^(INPUT|TEXTAREA|SELECT)$/.test(activeEl.tagName) || activeEl?.isContentEditable;
    if (isTypingInEditor && (now - lastLocalEditAt < 1400)) {
      pendingRemotePayload = cloud;
      clearTimeout(deferredRemoteTimer);
      deferredRemoteTimer = setTimeout(() => {
        if (pendingRemotePayload) {
          const queued = pendingRemotePayload;
          pendingRemotePayload = null;
          applyRemoteCloudState(queued, { notifyToast: true });
        }
      }, 1500);
      return false;
    }

    const prevTs = lastLoadedUpdatedAt;
    lastLoadedUpdatedAt = cloudTs;
    if (cloud.streamerName) state.streamerName = cloud.streamerName;
    if (cloud.motto) state.motto = cloud.motto;
    if (cloud.startDate) {
      const parsedStart = parseLocalDate(cloud.startDate);
      if (parsedStart) state.startDate = parsedStart;
    }
    if (cloud.weekTag) state.weekTag = cloud.weekTag;
    if (cloud.dateRange) state.dateRange = cloud.dateRange;
    if (cloud.activeFormat && ['story', 'feed', 'banner', 'square'].includes(cloud.activeFormat)) {
      state.activeFormat = cloud.activeFormat;
    }
    if (cloud.themeKey && CANONICAL_TO_THEME[cloud.themeKey]) {
      state.activeTheme = CANONICAL_TO_THEME[cloud.themeKey];
    }
    if (cloud.editorialLayout && ['pure', 'hairline', 'cinema', 'galerie'].includes(cloud.editorialLayout)) {
      state.editorialLayout = cloud.editorialLayout;
    }
    if (cloud.editorialFont && ['playfair', 'cinzel', 'garamond', 'montserrat'].includes(cloud.editorialFont)) {
      state.editorialFont = cloud.editorialFont;
    }
    if (cloud.editorialAccent && ['gold', 'white'].includes(cloud.editorialAccent)) {
      state.editorialAccent = cloud.editorialAccent;
    }
    if (cloud.showCovers !== undefined) state.showCovers = cloud.showCovers !== false;
    if (cloud.vignette !== undefined) state.vignette = cloud.vignette !== false;
    if (cloud.cornerOrnaments !== undefined) state.cornerOrnaments = cloud.cornerOrnaments !== false;
    if (cloud.socials && typeof cloud.socials === 'object') {
      state.socials = Object.assign({}, defaultState.socials, cloud.socials);
    }

    const remoteDays = Array.isArray(cloud.days) ? cloud.days : [];
    state.days = normalizeDaysArray(remoteDays, state.startDate);
    rollForwardStaleWeekIfPast(state);

    // Bestehende geöffnete Karten bereinigen
    const validIds = new Set(state.days.map((d) => d.id));
    expandedDayIds = new Set([...expandedDayIds].filter((id) => validIds.has(id)));
    if (expandedDayIds.size === 0 && state.days.length > 0) {
      expandedDayIds.add(state.days[0].id);
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(buildCurrentSaveData(cloudTs)));
    } catch (e) {}

    syncUIFromState();
    renderDaysSidebar();
    renderCardDays();
    updateCounterBadge();
    setSyncPillStatus('online', 'Live-Sync');

    if (notifyToast && prevTs > 0 && (Date.now() - lastCloudToastAt > 4500)) {
      lastCloudToastAt = Date.now();
      showToast('☁️ Plan vom anderen Gerät synchronisiert!', 'success');
    }
    return true;
  }

  async function pushCloudStreamplan(payload) {
    if (!payload) return;
    lastCloudPayload = null;
    setSyncPillStatus('syncing', 'Speichert…');
    try {
      const resp = await fetch(STREAMPLAN_CLOUD_URL, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        keepalive: true
      });
      if (resp.ok) {
        setSyncPillStatus('online', 'Live-Sync');
      } else {
        setSyncPillStatus('offline', 'Sync-Fehler');
      }
    } catch (e) {
      setSyncPillStatus('offline', 'Offline');
    }
  }

  function scheduleCloudStreamplanSync(data) {
    lastCloudPayload = buildCloudStreamplanPayload(data);
    setSyncPillStatus('syncing', 'Synchr…');
    if (cloudSyncTimer) clearTimeout(cloudSyncTimer);
    cloudSyncTimer = setTimeout(() => {
      pushCloudStreamplan(lastCloudPayload);
    }, 220);
  }

  async function pullAndReconcileCloud({ hadSavedPlan = false, pushIfNewer = false, notify = false } = {}) {
    try {
      const resp = await fetch(`${STREAMPLAN_CLOUD_URL}?t=${Date.now()}&r=${Math.floor(Math.random() * 1e6)}`, { cache: 'no-store' });
      if (!resp.ok) {
        setSyncPillStatus('offline', 'Offline');
        return;
      }
      const cloud = await resp.json().catch(() => null);
      const isValidCloud = !!(cloud && typeof cloud === 'object' && (Array.isArray(cloud.days) || cloud.updatedAt || cloud.weekTag || cloud.dateRange || cloud.source));
      const cloudTs = isValidCloud ? (Number(cloud.updatedAt) || 0) : -1;

      if (isValidCloud && cloudTs > lastLoadedUpdatedAt) {
        const applied = applyRemoteCloudState(cloud, { notifyToast: notify || (lastLoadedUpdatedAt > 0) });
        if (applied && notify) showToast('☁️ Aktueller Wochenplan aus der Cloud geladen!', 'success');
        return;
      }

      setSyncPillStatus('online', 'Live-Sync');
      if (pushIfNewer && hadSavedPlan && lastLoadedUpdatedAt > cloudTs) {
        const data = buildCurrentSaveData(lastLoadedUpdatedAt);
        pushCloudStreamplan(buildCloudStreamplanPayload(data));
      } else if (notify) {
        showToast('☁️ Bereits auf dem aktuellsten Stand!', 'info');
      }
    } catch (e) {
      setSyncPillStatus('offline', 'Offline');
    }
  }

  function startCloudEventStream() {
    if (typeof EventSource === 'undefined') return;
    if (cloudEventSource) {
      try { cloudEventSource.close(); } catch (e) {}
    }
    try {
      cloudEventSource = new EventSource(STREAMPLAN_CLOUD_URL);
      cloudEventSource.addEventListener('put', (evt) => {
        try {
          const msg = JSON.parse(evt.data);
          if (!msg || !msg.data) return;
          if (msg.path === '/') {
            applyRemoteCloudState(msg.data, { notifyToast: true });
          } else {
            pullAndReconcileCloud({ notify: true });
          }
          setSyncPillStatus('online', 'Live-Sync');
        } catch (e) {}
      });
      cloudEventSource.addEventListener('patch', () => {
        pullAndReconcileCloud({ notify: true });
      });
      cloudEventSource.onopen = () => {
        setSyncPillStatus('online', 'Live-Sync');
      };
      cloudEventSource.onerror = () => {
        setSyncPillStatus('offline', 'Verbinde…');
      };
    } catch (e) {}
  }

  async function syncInitialSavedStateToCloud(hadSavedPlan) {
    await pullAndReconcileCloud({ hadSavedPlan, pushIfNewer: true, notify: false });
    startCloudEventStream();
  }

  function flushPendingCloudSync() {
    if (lastCloudPayload) {
      if (cloudSyncTimer) {
        clearTimeout(cloudSyncTimer);
        cloudSyncTimer = null;
      }
      pushCloudStreamplan(lastCloudPayload);
    }
  }

  window.addEventListener('pagehide', flushPendingCloudSync);
  window.addEventListener('focus', () => pullAndReconcileCloud({ notify: true }));
  window.addEventListener('online', () => {
    pullAndReconcileCloud({ pushIfNewer: true, notify: false });
    startCloudEventStream();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flushPendingCloudSync();
    else if (document.visibilityState === 'visible') pullAndReconcileCloud({ notify: true });
  });
  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEY && e.newValue) {
      try {
        const parsed = JSON.parse(e.newValue);
        applyRemoteCloudState(parsed, { notifyToast: false });
      } catch (err) {}
    }
  });

  // Fallback-Abgleich falls EventSource kurz getrennt ist
  setInterval(() => {
    if (document.visibilityState === 'visible' && (!cloudEventSource || cloudEventSource.readyState !== 1)) {
      pullAndReconcileCloud({ notify: false });
    }
  }, 15000);

  function buildCurrentSaveData(updatedAt) {
    const startMonday = parseLocalDate(state.startDate) || getMondayOfCurrentWeek();
    return {
      streamerName: state.streamerName,
      motto: state.motto,
      weekTag: state.weekTag,
      startDate: toLocalIsoDate(startMonday),
      dateRange: state.dateRange,
      activeFormat: state.activeFormat,
      activeTheme: state.activeTheme,
      editorialLayout: state.editorialLayout || 'pure',
      editorialFont: state.editorialFont || 'playfair',
      editorialAccent: state.editorialAccent || 'gold',
      showCovers: state.showCovers !== false,
      backdropDataUrl: state.backdropDataUrl || '',
      backdropScrim: Number(state.backdropScrim) || 74,
      vignette: state.vignette,
      cornerOrnaments: state.cornerOrnaments,
      socials: state.socials,
      days: state.days,
      updatedAt: updatedAt || Date.now()
    };
  }

  function saveState() {
    lastLocalEditAt = Date.now();
    const ts = Math.max(Date.now(), lastLoadedUpdatedAt + 1);
    lastLoadedUpdatedAt = ts;
    const data = buildCurrentSaveData(ts);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.warn('LocalStorage save notice:', e);
    }
    scheduleCloudStreamplanSync(data);
  }

  function updateThemeUI(themeId) {
    const activeDot = document.getElementById('activeThemeDot');
    const activeLabel = document.getElementById('activeThemeLabel');
    const THEME_DATA = {
      'theme-green-gold': { name: 'British Green & Gold', dot: 'dot-green-gold' },
      'theme-bordeaux-gold': { name: 'Bordeaux & Gold', dot: 'dot-bordeaux-gold' },
      'theme-navy-silver': { name: 'Midnight Navy & Silber', dot: 'dot-navy-silver' },
      'theme-amber-lounge': { name: 'Amber Lounge', dot: 'dot-amber-lounge' },
      'theme-black-gold': { name: 'Black Tie', dot: 'dot-black-gold' }
    };
    const info = THEME_DATA[themeId] || THEME_DATA['theme-green-gold'];
    if (activeLabel) activeLabel.textContent = info.name;
    if (activeDot) activeDot.className = `theme-swatch-dot ${info.dot}`;

    document.querySelectorAll('#themeSelector [data-theme]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.theme === themeId);
    });
  }

  function applyCardVisualClasses() {
    const card = document.getElementById('salonCard');
    const edLayout = state.editorialLayout || 'pure';
    const edFont = state.editorialFont || 'playfair';
    const edAccent = state.editorialAccent || 'gold';
    const showCovers = state.showCovers !== false;
    if (card) {
      const classes = [
        'salon-card',
        `format-${state.activeFormat}`,
        `count-${state.days.length}`,
        `editorial-${edLayout}`,
        `font-${edFont}`,
        `accent-${edAccent}`
      ];
      if (!showCovers) classes.push('hide-covers');
      if (state.vignette === false) classes.push('no-vignette');
      if (state.cornerOrnaments) classes.push('show-hairline-corners');
      else classes.push('no-corners');
      card.className = classes.join(' ');
    }

    document.querySelectorAll('#sidebarEditorialGrid [data-editorial], #stageEditorialBar [data-editorial]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.editorial === edLayout);
    });

    const backdropImg = document.getElementById('cardBackdropImg');
    const backdropScrim = document.getElementById('cardBackdropScrim');
    const scrimPct = Math.max(35, Math.min(92, Number(state.backdropScrim) || 74));
    if (backdropImg) {
      if (state.backdropDataUrl) {
        backdropImg.src = state.backdropDataUrl;
        backdropImg.style.display = 'block';
      } else {
        backdropImg.removeAttribute('src');
        backdropImg.style.display = 'none';
      }
    }
    if (backdropScrim) {
      backdropScrim.style.background = `rgba(5, 9, 6, ${(scrimPct / 100).toFixed(2)})`;
      backdropScrim.style.display = state.backdropDataUrl ? 'block' : 'none';
    }
  }

  function createBlurredBackdropDataUrl(srcImg) {
    const bw = 640;
    const bh = 960;
    const off = document.createElement('canvas');
    off.width = bw;
    off.height = bh;
    const octx = off.getContext('2d');
    const iw = srcImg.naturalWidth || srcImg.width || bw;
    const ih = srcImg.naturalHeight || srcImg.height || bh;
    const sc = Math.max(bw / iw, bh / ih) * 1.12;
    const dw = iw * sc;
    const dh = ih * sc;
    octx.filter = 'blur(16px) contrast(1.06) saturate(0.84) brightness(0.82)';
    octx.drawImage(srcImg, (bw - dw) / 2, (bh - dh) / 2, dw, dh);
    octx.filter = 'none';
    return off.toDataURL('image/jpeg', 0.84);
  }

  function syncUIFromState() {
    setInputValue('inpStreamerName', state.streamerName);
    setInputValue('inpMotto', state.motto);
    setInputValue('inpWeekTag', state.weekTag);
    setInputValue('inpDateRange', state.dateRange);

    const dateIso = toLocalIsoDate(state.startDate);
    setInputValue('inpStartDate', dateIso);

    if (state.socials) {
      setInputValue('inpTwitch', state.socials.twitch || '');
      setInputValue('inpYoutube', state.socials.youtube || '');
      setInputValue('inpDiscord', state.socials.discord || '');
      setInputValue('inpInsta', state.socials.instagram || '');
    }

    setTextContent('cardStreamerName', state.streamerName);
    setTextContent('cardMotto', state.motto);
    setTextContent('cardWeekTag', state.weekTag);
    setTextContent('cardDateRange', state.dateRange);

    if (state.socials) {
      setTextContent('cardTwitchHandle', (state.socials.twitch || '').toUpperCase());
      setTextContent('cardYoutubeHandle', (state.socials.youtube || '').toUpperCase());
      setTextContent('cardDiscordHandle', (state.socials.discord || '').toUpperCase());
    }

    const selFont = document.getElementById('selEditorialFont');
    if (selFont) selFont.value = state.editorialFont || 'playfair';
    const selAccent = document.getElementById('selEditorialAccent');
    if (selAccent) selAccent.value = state.editorialAccent || 'gold';
    const chkCovers = document.getElementById('chkShowCovers');
    if (chkCovers) chkCovers.checked = state.showCovers !== false;
    const rngScrim = document.getElementById('rngBackdropScrim');
    if (rngScrim) rngScrim.value = Number(state.backdropScrim) || 74;
    const lblScrim = document.getElementById('lblBackdropScrim');
    if (lblScrim) lblScrim.textContent = (Number(state.backdropScrim) || 74) + '%';

    const chkVig = document.getElementById('chkVignette');
    if (chkVig) chkVig.checked = state.vignette !== false;
    const chkCorners = document.getElementById('chkCornerOrnaments');
    if (chkCorners) chkCorners.checked = Boolean(state.cornerOrnaments);

    applyThemeClass(state.activeTheme);
    updateThemeUI(state.activeTheme);

    const card = document.getElementById('salonCard');
    if (card) {
      applyCardVisualClasses();
      document.querySelectorAll('#formatSelector .pill-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.format === state.activeFormat);
      });
      updateResLabel();
      requestAnimationFrame(updateCardViewportScale);
    }
  }

  // ==========================================
  // DATE CALCULATION & FORMATTING
  // ==========================================
  function formatDateForDay(dayIndex) {
    return formatDateForDayFromMonday(state.startDate, dayIndex);
  }

  function recalculateDateRange() {
    const monday = parseLocalDate(state.startDate) || getMondayOfCurrentWeek();
    state.startDate = monday;

    state.dateRange = computeDateRangeFromMonday(monday);
    setInputValue('inpDateRange', state.dateRange);
    setTextContent('cardDateRange', state.dateRange);
    setInputValue('inpStartDate', toLocalIsoDate(monday));

    // Auto-update KW
    const weekNum = getWeekNumber(monday);
    state.weekTag = `KW ${weekNum}`;
    setInputValue('inpWeekTag', state.weekTag);
    setTextContent('cardWeekTag', state.weekTag);

    // Update days dateStr
    state.days.forEach((day, idx) => {
      day.dateStr = formatDateForDayFromMonday(monday, resolveDayIndex(day, idx));
    });

    renderDaysSidebar();
    renderCardDays();
    saveState();
  }

  // ==========================================
  // BADGES & COVER LOOKUP
  // ==========================================
  function getBadgeClass(tag) {
    const t = (tag || '').toUpperCase();
    if (t.includes('DART') || t.includes('501')) return 'badge-darts';
    if (t.includes('GAME') || t.includes('GAMING') || t.includes('NIGHT')) return 'badge-gaming';
    if (t.includes('KITCHEN') || t.includes('COOK') || t.includes('ESSEN')) return 'badge-kitchen';
    if (t.includes('REACT')) return 'badge-reaction';
    if (t.includes('TALK') || t.includes('LOUNGE')) return 'badge-talk';
    if (t.includes('RUHETAG') || t.includes('PAUSE') || t.includes('OFF')) return 'badge-off';
    return 'badge-gaming';
  }

  function getBadgeIcon(tag) {
    const t = (tag || '').toUpperCase();
    if (t.includes('DART') || t.includes('501')) return '<i class="fa-solid fa-bullseye"></i>';
    if (t.includes('GAME') || t.includes('GAMING') || t.includes('NIGHT')) return '<i class="fa-solid fa-gamepad"></i>';
    if (t.includes('KITCHEN') || t.includes('COOK')) return '<i class="fa-solid fa-utensils"></i>';
    if (t.includes('REACT')) return '<i class="fa-solid fa-play"></i>';
    if (t.includes('TALK')) return '<i class="fa-solid fa-comments"></i>';
    if (t.includes('RUHETAG') || t.includes('PAUSE')) return '<i class="fa-solid fa-bed"></i>';
    return '<i class="fa-solid fa-sparkles"></i>';
  }

  function findCoverInCatalog(gameName) {
    if (!gameName) return null;
    const q = gameName.trim().toLowerCase();
    
    // Check salon presets
    if (q.includes('dart') || q.includes('501')) return SALON_COVERS.DARTS_COVER_SVG;
    if (q.includes('kitchen') || q.includes('kochen')) return SALON_COVERS.KITCHEN_COVER_SVG;
    if (q.includes('reaction') || q.includes('react')) return SALON_COVERS.REACTION_COVER_SVG;
    if (q === 'salon gaming night' || q === 'game night') return SALON_COVERS.GAMING_COVER_SVG;
    if (q.includes('ruhetag') || q.includes('pause')) return SALON_COVERS.PAUSE_COVER_SVG;

    // Search catalog exact and keyword
    for (const item of GAME_CATALOG) {
      if (item.name.toLowerCase() === q) return item.cover;
      if (item.keywords && item.keywords.some(k => q.includes(k) || k.includes(q))) {
        return item.cover;
      }
    }

    // Token-based matching (e.g. "red ded", "arc raiders")
    const tokens = q.split(/\s+/).filter(t => t.length >= 2);
    if (tokens.length > 0) {
      for (const item of GAME_CATALOG) {
        const iName = item.name.toLowerCase();
        const iKeys = (item.keywords || []).map(k => k.toLowerCase());
        if (tokens.every(tok => iName.includes(tok) || iKeys.some(k => k.includes(tok)))) {
          return item.cover;
        }
      }
    }

    // Fallback to Twitch Box Art CDN URL
    const enc = encodeURIComponent(gameName.trim());
    return `https://static-cdn.jtvnw.net/ttv-boxart/${enc}-285x380.jpg`;
  }

  // ==========================================
  // CARD DAYS RENDERER (LIVE STAGE)
  // ==========================================
  function renderCardDays() {
    const container = document.getElementById('cardDaysContainer');
    const card = document.getElementById('salonCard');
    if (card) {
      applyCardVisualClasses();
      requestAnimationFrame(updateCardViewportScale);
    }
    if (!container) return;

    container.innerHTML = '';

    if (state.days.length === 0) {
      const emptyBox = document.createElement('div');
      emptyBox.className = 'salon-empty-stage';
      emptyBox.innerHTML = `
        <strong>SALON-PAUSE DIESE WOCHE</strong>
        <span>Füge links über „+ Tag hinzufügen“ oder die Schnell-Slots neue Stream-Tage hinzu.</span>
      `;
      container.appendChild(emptyBox);
      return;
    }

    state.days.forEach(day => {
      const tagUp = String(day.tag || '').trim().toUpperCase();
      const isOffDay = day.isStream === false || day.dayType === 'off' || /^(RUHETAG|OFF|PAUSE|FREI)$/.test(tagUp);
      const row = document.createElement('div');
      row.className = 'salon-card-row' + (day.isHighlight ? ' is-highlight-row' : '') + (isOffDay ? ' is-off-row' : '');
      row.dataset.id = day.id;

      const badgeClass = getBadgeClass(day.tag);
      const badgeIcon = getBadgeIcon(day.tag);
      const coverSrc = day.coverUrl || SALON_COVERS.GAMING_COVER_SVG;

      // Wax Seal HTML
      const showWax = day.isHighlight && (day.highlightStyle === 'wax_seal' || day.highlightStyle === 'both' || !day.highlightStyle);
      const waxSealHtml = showWax ? `
        <div class="wax-seal-badge" title="${escapeHtml(day.highlightLabel || 'Salon Highlight')}">
          <svg viewBox="0 0 100 100" class="wax-seal-svg">
            <defs>
              <radialGradient id="waxGrad_${day.id}" cx="38%" cy="32%" r="65%">
                <stop offset="0%" stop-color="#dc2626"/>
                <stop offset="35%" stop-color="#991b1b"/>
                <stop offset="70%" stop-color="#580d0d"/>
                <stop offset="100%" stop-color="#240303"/>
              </radialGradient>
              <linearGradient id="waxGold_${day.id}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#fff1c2"/>
                <stop offset="50%" stop-color="#d4af37"/>
                <stop offset="100%" stop-color="#8c6d23"/>
              </linearGradient>
            </defs>
            <circle cx="50" cy="50" r="46" fill="url(#waxGrad_${day.id})" stroke="#3b0505" stroke-width="1.5"/>
            <circle cx="50" cy="50" r="37" fill="none" stroke="rgba(252, 237, 190, 0.35)" stroke-width="1.5" stroke-dasharray="2 1"/>
            <circle cx="50" cy="50" r="34" fill="none" stroke="#220202" stroke-width="1"/>
            <text x="50" y="44" font-family="'Cinzel', serif" font-size="12" font-weight="900" fill="url(#waxGold_${day.id})" text-anchor="middle" letter-spacing="2">DOPPEL</text>
            <text x="50" y="66" font-family="'Cinzel', serif" font-size="20" font-weight="900" fill="url(#waxGold_${day.id})" text-anchor="middle" letter-spacing="3">XP</text>
            <text x="50" y="78" font-family="'Playfair Display', serif" font-size="7.5" font-style="italic" fill="rgba(252, 237, 190, 0.85)" text-anchor="middle">SALON</text>
          </svg>
        </div>
      ` : '';

      const highlightRibbonHtml = day.isHighlight ? `
        <span class="day-highlight-ribbon"><i class="fa-solid fa-crown"></i> ${escapeHtml(day.highlightLabel || 'SPECIAL EVENT')}</span>
      ` : '';

      row.innerHTML = `
        ${waxSealHtml}
        <div class="day-cover-wrapper">
          <img class="day-cover-img" src="${coverSrc}" alt="Cover" onerror="this.onerror=null;this.src='${SALON_COVERS.GAMING_COVER_SVG}'">
        </div>

        <div class="day-center-meta">
          <div class="day-header-line">
            <span class="day-name-tag editable" contenteditable="true" data-field="dayName" data-id="${day.id}">${escapeHtml(day.dayName)}</span>
            <span class="day-date-tag editable" contenteditable="true" data-field="dateStr" data-id="${day.id}">• ${escapeHtml(day.dateStr)}</span>
            ${highlightRibbonHtml}
          </div>
          <div class="day-game-name editable" contenteditable="true" data-field="gameTitle" data-id="${day.id}">
            ${escapeHtml(day.gameTitle || day.game)}
          </div>
          <div class="day-topic-sub editable" contenteditable="true" data-field="subtitle" data-id="${day.id}">
            ${escapeHtml(day.subtitle)}
          </div>
        </div>

        <div class="day-right-meta">
          <div class="time-capsule editable" contenteditable="true" data-field="time" data-id="${day.id}">
            <i class="fa-regular fa-clock"></i> <span>${escapeHtml(day.time)}</span>
          </div>
          <div class="category-badge ${badgeClass} editable" contenteditable="true" data-field="tag" data-id="${day.id}">
            ${badgeIcon} <span>${escapeHtml(day.tag)}</span>
          </div>
        </div>
      `;

      container.appendChild(row);
    });

    // Wire up blur listeners for inline edits on card
    container.querySelectorAll('.editable').forEach(el => {
      el.addEventListener('blur', (e) => {
        const id = el.dataset.id;
        const field = el.dataset.field;
        const val = el.textContent.replace(/^•s*/, '').trim();
        const targetDay = state.days.find(d => d.id === id);
        if (targetDay && field) {
          targetDay[field] = val;
          renderDaysSidebar();
          saveState();
        }
      });
    });
  }

  // ==========================================
  // SIDEBAR DAYS BUILDER (STREAMLINED ACCORDION)
  // ==========================================
  function renderDaysSidebar() {
    const container = document.getElementById('daysListContainer');
    if (!container) return;

    if (!hasInitializedAccordion && state.days.length > 0) {
      expandedDayIds.add(state.days[0].id);
      hasInitializedAccordion = true;
    }

    const lblToggleAll = document.getElementById('toggleAllAccordionLabel');
    if (lblToggleAll) {
      lblToggleAll.textContent = expandedDayIds.size > 0 ? 'Alle zuklappen' : 'Alle aufklappen';
    }

    container.innerHTML = '';

    if (state.days.length === 0) {
      const emptyCard = document.createElement('div');
      emptyCard.className = 'empty-days-card';
      emptyCard.innerHTML = `
        <strong>Keine Stream-Tage angelegt</strong>
        <span>Tippe oben auf „+ Tag hinzufügen“ oder auf einen der Schnell-Slots (Darts, Gaming, Kitchen, Reaction).</span>
      `;
      container.appendChild(emptyCard);
      return;
    }

    state.days.forEach((day, idx) => {
      const isExpanded = expandedDayIds.has(day.id);
      const badgeClass = getBadgeClass(day.tag);
      const coverSrc = day.coverUrl || SALON_COVERS.GAMING_COVER_SVG;

      const card = document.createElement('div');
      card.className = 'editor-day-card' + (isExpanded ? ' expanded' : '');
      card.dataset.id = day.id;

      card.innerHTML = `
        <!-- COMPACT SUMMARY HEADER (ALWAYS VISIBLE) -->
        <div class="day-summary-bar" data-id="${day.id}" title="Klicken zum Aufklappen / Zuklappen">
          <div class="summary-left">
            <div class="summary-thumb-box" title="Cover im Katalog &amp; Twitch durchsuchen">
              <img class="summary-thumb" src="${coverSrc}" alt="Thumb" onerror="this.onerror=null;this.src='${SALON_COVERS.GAMING_COVER_SVG}'">
              <span class="thumb-search-overlay"><i class="fa-solid fa-magnifying-glass"></i></span>
            </div>
            <div class="summary-text-block">
              <div class="summary-line-1">
                <span class="summary-day-badge">${escapeHtml(day.dayName)}</span>
                <span class="summary-date">• ${escapeHtml(day.dateStr)}</span>
                ${day.isHighlight ? `<i class="fa-solid fa-crown summary-highlight-icon" title="${escapeHtml(day.highlightLabel || 'Highlight')}"></i>` : ''}
              </div>
              <div class="summary-title">${escapeHtml(day.gameTitle || day.game || 'Kein Spiel eingetragen')}</div>
            </div>
          </div>
          <div class="summary-right">
            <span class="summary-time"><i class="fa-regular fa-clock"></i> ${escapeHtml(day.time)}</span>
            <span class="summary-tag ${badgeClass}">${escapeHtml(day.tag)}</span>
            <button type="button" class="btn-toggle-chevron" data-id="${day.id}" title="${isExpanded ? 'Zuklappen' : 'Aufklappen'}">
              <i class="fa-solid fa-chevron-down"></i>
            </button>
            <button type="button" class="btn-xs btn-outline btn-danger-ghost btn-remove-day" data-id="${day.id}" title="Tag löschen">
              <i class="fa-solid fa-trash-can"></i>
            </button>
          </div>
        </div>

        <!-- EXPANDABLE EDIT FORM (STREAMLINED & TIDY) -->
        <div class="day-edit-body" style="display: ${isExpanded ? 'flex' : 'none'};">
          
          <!-- ZEIT & DATUM (3 SPALTEN) -->
          <div class="form-row-compact">
            <div class="form-group flex-1">
              <label class="form-label-micro"><i class="fa-regular fa-calendar"></i> Wochentag</label>
              <input type="text" class="inp-day-name form-input-micro" data-id="${day.id}" value="${escapeHtml(day.dayName)}">
            </div>
            <div class="form-group flex-1">
              <label class="form-label-micro"><i class="fa-regular fa-calendar-days"></i> Datum</label>
              <input type="text" class="inp-day-date form-input-micro" data-id="${day.id}" value="${escapeHtml(day.dateStr)}">
            </div>
            <div class="form-group flex-1">
              <label class="form-label-micro"><i class="fa-regular fa-clock"></i> Uhrzeit</label>
              <input type="text" class="inp-day-time form-input-micro" data-id="${day.id}" value="${escapeHtml(day.time)}">
            </div>
          </div>

          <!-- HAUPTFELD: SPIEL & COVER SUCHE -->
          <div class="form-group-compact">
            <div class="label-with-action">
              <label class="form-label-micro"><i class="fa-solid fa-gamepad" style="color:var(--gold-accent);"></i> Spielname &amp; Thema</label>
              <button type="button" class="btn-twitch-search-inline" data-id="${day.id}" title="Cover-Katalog &amp; Twitch Live-Suche öffnen">
                <i class="fa-brands fa-twitch"></i> <span>Katalog &amp; Twitch</span>
              </button>
            </div>
            <div class="game-input-combo">
              <input type="text" class="inp-day-game form-input-micro flex-1" data-id="${day.id}" value="${escapeHtml(day.game)}" placeholder="Spiel suchen (z. B. The Witcher 3, Darts, GTA V...)" autocomplete="off">
            </div>
          </div>

          <!-- SCHNELLE PRESETS & COVER WAHL (EINZEILIGES CHIP-BAND) -->
          <div class="cover-preset-scroll-bar">
            <button type="button" class="preset-chip chip-darts btn-set-cover" data-id="${day.id}" data-type="darts" title="501 Darts Salon">🎯 Darts</button>
            <button type="button" class="preset-chip chip-gaming btn-set-cover" data-id="${day.id}" data-type="gaming" title="Salon Gaming Night">🎮 Gaming</button>
            <button type="button" class="preset-chip chip-kitchen btn-set-cover" data-id="${day.id}" data-type="kitchen" title="The Estate Kitchen">🍴 Kitchen</button>
            <button type="button" class="preset-chip chip-reaction btn-set-cover" data-id="${day.id}" data-type="reaction" title="Reaction Salon">💬 Reaction</button>
            <button type="button" class="preset-chip chip-pause btn-set-cover" data-id="${day.id}" data-type="pause" title="Ruhetag">⚪ Pause</button>
            <label class="preset-chip chip-upload" title="Eigenes Bild hochladen">
              <i class="fa-solid fa-upload"></i> Upload
              <input type="file" class="file-upload-cover" data-id="${day.id}" accept="image/*" style="display:none;">
            </label>
            <button type="button" class="preset-chip chip-url btn-custom-url" data-id="${day.id}" title="Bild-URL einfügen">
              <i class="fa-solid fa-link"></i> URL
            </button>
          </div>

          <!-- UNTERTITEL & BADGE -->
          <div class="form-row-compact">
            <div class="form-group flex-1">
              <label class="form-label-micro"><i class="fa-solid fa-feather"></i> Untertitel / Notiz</label>
              <input type="text" class="inp-day-sub form-input-micro" data-id="${day.id}" value="${escapeHtml(day.subtitle)}" placeholder="z. B. Gaming &amp; Community">
            </div>
            <div class="form-group flex-1">
              <label class="form-label-micro"><i class="fa-solid fa-tag"></i> Kategorie-Badge</label>
              <input type="text" class="inp-day-tag form-input-micro" data-id="${day.id}" value="${escapeHtml(day.tag)}" placeholder="GAME NIGHT, 501 DARTS...">
            </div>
          </div>

          <!-- SPECIAL EVENT / HIGHLIGHT TOGGLE -->
          <div class="highlight-config-card ${day.isHighlight ? 'active' : ''}">
            <label class="highlight-switch-label">
              <input type="checkbox" class="chk-day-highlight" data-id="${day.id}" ${day.isHighlight ? 'checked' : ''}>
              <span class="highlight-switch-text"><i class="fa-solid fa-crown" style="color:var(--gold-bright);"></i> <strong>Special-Event / Highlight</strong> (Wachssiegel &amp; Gold)</span>
            </label>
            <div class="highlight-sub-options" style="display: ${day.isHighlight ? 'flex' : 'none'};">
              <div class="form-group flex-1">
                <label class="form-label-micro">Badge-Text</label>
                <div style="display:flex; gap:4px;">
                  <input type="text" class="inp-highlight-label form-input-micro flex-1" data-id="${day.id}" value="${escapeHtml(day.highlightLabel || '👑 SPECIAL EVENT')}" placeholder="👑 SPECIAL EVENT">
                  <select class="sel-highlight-preset form-input-micro" data-id="${day.id}" style="width: auto;">
                    <option value="">Presets...</option>
                    <option value="👑 SALON HIGHLIGHT">👑 Highlight</option>
                    <option value="🔥 12H-STREAM">🔥 12h-Stream</option>
                    <option value="🎯 TURNIER">🎯 Turnier</option>
                    <option value="🩸 MARATHON">🩸 Marathon</option>
                    <option value="👥 COMMUNITY">👥 Community</option>
                    <option value="⭐ SPECIAL GUEST">⭐ Guest</option>
                  </select>
                </div>
              </div>
              <div class="form-group flex-1">
                <label class="form-label-micro">Siegel-Stil</label>
                <select class="sel-highlight-style form-input-micro" data-id="${day.id}">
                  <option value="both" ${day.highlightStyle === 'both' || !day.highlightStyle ? 'selected' : ''}>👑 Wachssiegel + Gold</option>
                  <option value="wax_seal" ${day.highlightStyle === 'wax_seal' ? 'selected' : ''}>🔴 Nur Wachssiegel</option>
                  <option value="gold_laurel" ${day.highlightStyle === 'gold_laurel' ? 'selected' : ''}>✨ Nur Gold-Bordüre</option>
                </select>
              </div>
            </div>
          </div>

          <!-- OPTIONAL: DETAIL TITLE OVERRIDE (COLLAPSED BY DEFAULT) -->
          <div class="title-override-toggle-row">
            <span class="btn-toggle-title-override" data-id="${day.id}">
              <i class="fa-solid fa-pen-nib"></i> <span class="override-text-label">${(day.gameTitle && day.gameTitle !== day.game) ? 'Abweichender Titel aktiv' : 'Titel auf Karte abweichend anpassen'}</span>
            </span>
          </div>
          <div class="title-override-wrapper" id="overrideWrapper_${day.id}" style="display:${(day.gameTitle && day.gameTitle !== day.game) ? 'block' : 'none'};">
            <label class="form-label-micro">Abweichender Titel auf der Karte</label>
            <input type="text" class="inp-day-title form-input-micro" data-id="${day.id}" value="${escapeHtml(day.gameTitle || day.game)}" placeholder="Titel auf Karte...">
          </div>

        </div>
      `;

      container.appendChild(card);
    });

    wireSidebarListeners();
  }

  function wireSidebarListeners() {
    const container = document.getElementById('daysListContainer');
    if (!container) return;

    // Accordion Toggle on Summary Click (Smooth, in-place, without re-rendering)
    container.querySelectorAll('.day-summary-bar').forEach(bar => {
      bar.addEventListener('click', (e) => {
        if (e.target.closest('.btn-remove-day') || e.target.closest('.summary-thumb-box')) return;
        const id = bar.dataset.id;
        const card = bar.closest('.editor-day-card');
        const body = card ? card.querySelector('.day-edit-body') : null;
        const isExp = expandedDayIds.has(id);

        if (isExp) {
          expandedDayIds.delete(id);
          if (card) card.classList.remove('expanded');
          if (body) body.style.display = 'none';
        } else {
          expandedDayIds.add(id);
          if (card) card.classList.add('expanded');
          if (body) body.style.display = 'flex';
        }

        const lbl = document.getElementById('toggleAllAccordionLabel');
        if (lbl) lbl.textContent = expandedDayIds.size > 0 ? 'Alle zuklappen' : 'Alle aufklappen';
      });
    });

    // Clicking the thumbnail opens the Cover & Twitch Browser
    container.querySelectorAll('.summary-thumb-box').forEach(box => {
      box.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = box.closest('.editor-day-card')?.dataset.id;
        if (id) openGameSearchModal(id);
      });
    });

    // Toggle for Detail Title Override
    container.querySelectorAll('.btn-toggle-title-override').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.dataset.id;
        const wrapper = document.getElementById(`overrideWrapper_${id}`);
        if (wrapper) {
          const isShown = wrapper.style.display === 'block';
          wrapper.style.display = isShown ? 'none' : 'block';
          if (!isShown) {
            const inp = wrapper.querySelector('.inp-day-title');
            if (inp) inp.focus();
          }
        }
      });
    });

    // Input changes
    container.querySelectorAll('input').forEach(inp => {
      inp.addEventListener('focus', (e) => {
        if (inp.classList.contains('inp-day-game') && inp.value.length >= 2) {
          showGameSuggestions(inp, inp.dataset.id);
        }
      });
      inp.addEventListener('input', (e) => {
        const id = inp.dataset.id;
        const targetDay = state.days.find(d => d.id === id);
        const card = inp.closest('.editor-day-card');
        if (!targetDay || !card) return;

        if (inp.classList.contains('inp-day-name')) {
          targetDay.dayName = inp.value;
          const b = card.querySelector('.summary-day-badge');
          if (b) b.textContent = inp.value;
        }
        if (inp.classList.contains('inp-day-date')) {
          targetDay.dateStr = inp.value;
          const d = card.querySelector('.summary-date');
          if (d) d.textContent = `• ${inp.value}`;
        }
        if (inp.classList.contains('inp-day-time')) {
          targetDay.time = inp.value;
          const t = card.querySelector('.summary-time');
          if (t) t.innerHTML = `<i class="fa-regular fa-clock"></i> ${escapeHtml(inp.value)}`;
        }
        if (inp.classList.contains('inp-day-sub')) targetDay.subtitle = inp.value;
        if (inp.classList.contains('inp-day-tag')) {
          targetDay.tag = inp.value;
          const cleanTag = inp.value.trim().toUpperCase();
          if (/^(RUHETAG|OFF|PAUSE|FREI)$/.test(cleanTag)) {
            targetDay.isStream = false;
            targetDay.dayType = 'off';
          } else {
            targetDay.isStream = true;
            if (targetDay.dayType === 'off' || targetDay.dayType === 'pause') targetDay.dayType = 'gaming';
          }
          const tg = card.querySelector('.summary-tag');
          if (tg) {
            tg.textContent = inp.value;
            tg.className = `summary-tag ${getBadgeClass(inp.value)}`;
          }
        }

        if (inp.classList.contains('inp-day-title')) {
          targetDay.gameTitle = inp.value;
          const sumTitle = card.querySelector('.summary-title');
          if (sumTitle) sumTitle.textContent = inp.value || targetDay.game || 'Kein Spiel eingetragen';
        }

        if (inp.classList.contains('inp-day-game')) {
          targetDay.game = inp.value;
          const cleanGame = inp.value.trim().toUpperCase();
          const curTag = String(targetDay.tag || '').trim().toUpperCase();
          if (/^(RUHETAG|SALON GESCHLOSSEN|OFFLINE|KEIN STREAM)$/.test(cleanGame)) {
            targetDay.isStream = false;
            targetDay.dayType = 'off';
          } else if (!/^(RUHETAG|OFF|PAUSE|FREI)$/.test(curTag)) {
            targetDay.isStream = true;
            if (targetDay.dayType === 'off' || targetDay.dayType === 'pause') targetDay.dayType = 'gaming';
          }
          const overrideWrapper = document.getElementById(`overrideWrapper_${id}`);
          const isOverridden = overrideWrapper && overrideWrapper.style.display === 'block';
          if (!isOverridden) {
            targetDay.gameTitle = inp.value;
            const titleInput = card.querySelector('.inp-day-title');
            if (titleInput) titleInput.value = inp.value;
          }
          const sumTitle = card.querySelector('.summary-title');
          if (sumTitle) sumTitle.textContent = targetDay.gameTitle || targetDay.game || 'Kein Spiel eingetragen';

          const found = findCoverInCatalog(inp.value);
          if (found) {
            targetDay.coverUrl = found;
            const thumbImg = card.querySelector('.summary-thumb');
            if (thumbImg) thumbImg.src = found;
          }
          showGameSuggestions(inp, id);
        }

        renderCardDays();
        saveState();
      });
    });

    // Remove Day
    container.querySelectorAll('.btn-remove-day').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.dataset.id;
        state.days = state.days.filter(d => d.id !== id);
        expandedDayIds.delete(id);
        renderDaysSidebar();
        renderCardDays();
        updateCounterBadge();
        saveState();
        showToast('Tag entfernt.', 'info');
      });
    });

    // Preset Cover Buttons
    container.querySelectorAll('.btn-set-cover').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        const type = btn.dataset.type;
        const targetDay = state.days.find(d => d.id === id);
        if (!targetDay) return;

        if (type === 'darts') {
          targetDay.coverUrl = SALON_COVERS.DARTS_COVER_SVG;
          targetDay.tag = '501 DARTS';
          targetDay.dayType = 'darts';
          targetDay.isStream = true;
          if (!targetDay.game || targetDay.game === 'Salon Gaming Night' || targetDay.game === 'Salon geschlossen') targetDay.game = '501 Darts Salon';
        } else if (type === 'gaming') {
          targetDay.coverUrl = SALON_COVERS.GAMING_COVER_SVG;
          targetDay.tag = 'GAME NIGHT';
          targetDay.dayType = 'gaming';
          targetDay.isStream = true;
          if (!targetDay.game || targetDay.game === '501 Darts Salon' || targetDay.game === 'Salon geschlossen') targetDay.game = 'Salon Gaming Night';
        } else if (type === 'kitchen') {
          targetDay.coverUrl = SALON_COVERS.KITCHEN_COVER_SVG;
          targetDay.tag = 'ESTATE KITCHEN';
          targetDay.dayType = 'kitchen';
          targetDay.isStream = true;
          if (!targetDay.game || targetDay.game === 'Salon geschlossen') targetDay.game = 'The Estate Kitchen';
        } else if (type === 'reaction') {
          targetDay.coverUrl = SALON_COVERS.REACTION_COVER_SVG;
          targetDay.tag = 'REACTION';
          targetDay.dayType = 'reaction';
          targetDay.isStream = true;
          if (!targetDay.game || targetDay.game === 'Salon geschlossen') targetDay.game = 'Reaction Salon';
        } else if (type === 'pause') {
          targetDay.coverUrl = SALON_COVERS.PAUSE_COVER_SVG;
          targetDay.tag = 'RUHETAG';
          targetDay.dayType = 'off';
          targetDay.isStream = false;
          targetDay.game = 'Salon geschlossen';
          targetDay.gameTitle = '';
          targetDay.subtitle = 'Ruhetag & Pause';
        }

        renderDaysSidebar();
        renderCardDays();
        saveState();
      });
    });

    // Custom URL Input
    container.querySelectorAll('.btn-custom-url').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        const targetDay = state.days.find(d => d.id === id);
        if (!targetDay) return;
        const currentUrl = (targetDay.coverUrl && targetDay.coverUrl.startsWith('http')) ? targetDay.coverUrl : '';
        const url = window.prompt('Gib eine Bild-URL ein (z. B. von Steam, Twitch, IGDB oder Google Bilder):', currentUrl);
        if (url !== null && url.trim().length > 0) {
          targetDay.coverUrl = url.trim();
          renderDaysSidebar();
          renderCardDays();
          saveState();
          showToast('Cover-URL erfolgreich übernommen!', 'success');
        }
      });
    });

    // Custom File Upload
    container.querySelectorAll('.file-upload-cover').forEach(inp => {
      inp.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const id = inp.dataset.id;
        const targetDay = state.days.find(d => d.id === id);
        if (!targetDay) return;

        const reader = new FileReader();
        reader.onload = (evt) => {
          targetDay.coverUrl = evt.target.result;
          renderDaysSidebar();
          renderCardDays();
          saveState();
          showToast('Eigenes Cover geladen!', 'success');
        };
        reader.readAsDataURL(file);
      });
    });

    // Highlight / Special Event Checkbox
    container.querySelectorAll('.chk-day-highlight').forEach(chk => {
      chk.addEventListener('change', () => {
        const id = chk.dataset.id;
        const targetDay = state.days.find(d => d.id === id);
        if (!targetDay) return;
        targetDay.isHighlight = chk.checked;
        const cfgBox = chk.closest('.highlight-config-card, .highlight-config-box');
        const subBox = cfgBox ? cfgBox.querySelector('.highlight-sub-options') : null;
        if (subBox) subBox.style.display = chk.checked ? 'flex' : 'none';
        renderCardDays();
        
        // Update summary bar crown icon
        const summaryCard = chk.closest('.editor-day-card');
        const summaryLine1 = summaryCard ? summaryCard.querySelector('.summary-line-1') : null;
        if (summaryLine1) {
          const existingIcon = summaryLine1.querySelector('.summary-highlight-icon');
          if (chk.checked && !existingIcon) {
            const icon = document.createElement('i');
            icon.className = 'fa-solid fa-crown summary-highlight-icon';
            icon.title = targetDay.highlightLabel || 'Highlight';
            summaryLine1.appendChild(icon);
          } else if (!chk.checked && existingIcon) {
            existingIcon.remove();
          }
        }
        saveState();
      });
    });

    // Highlight Label Input
    container.querySelectorAll('.inp-highlight-label').forEach(inp => {
      inp.addEventListener('input', () => {
        const id = inp.dataset.id;
        const targetDay = state.days.find(d => d.id === id);
        if (!targetDay) return;
        targetDay.highlightLabel = inp.value;
        renderCardDays();
        saveState();
      });
    });

    // Highlight Preset Select
    container.querySelectorAll('.sel-highlight-preset').forEach(sel => {
      sel.addEventListener('change', () => {
        if (!sel.value) return;
        const id = sel.dataset.id;
        const targetDay = state.days.find(d => d.id === id);
        if (!targetDay) return;
        targetDay.highlightLabel = sel.value;
        const textInp = sel.closest('.form-group').querySelector('.inp-highlight-label');
        if (textInp) textInp.value = sel.value;
        renderCardDays();
        saveState();
      });
    });

    // Highlight Style Select
    container.querySelectorAll('.sel-highlight-style').forEach(sel => {
      sel.addEventListener('change', () => {
        const id = sel.dataset.id;
        const targetDay = state.days.find(d => d.id === id);
        if (!targetDay) return;
        targetDay.highlightStyle = sel.value;
        renderCardDays();
        saveState();
      });
    });

    // Inline Twitch / Cover-Katalog Button
    container.querySelectorAll('.btn-twitch-search-inline').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        openGameSearchModal(id);
      });
    });
  }

  function pickNextAvailableDayIndex() {
    if (!state.days || state.days.length === 0) return 0;
    const used = new Set(state.days.map((d, idx) => resolveDayIndex(d, idx)));
    for (let i = 0; i < 7; i++) {
      if (!used.has(i)) return i;
    }
    return state.days.length % 7;
  }

  function addDay(slotType = 'standard') {
    if (state.days.length >= 7) {
      showToast('Maximal 7 Tage pro Wochenplan möglich.', 'info');
      return;
    }

    const dayIdx = pickNextAvailableDayIndex();
    const dayName = DAY_NAMES_WEEK[dayIdx];
    const newId = 'day-' + Date.now() + '-' + Math.floor(Math.random() * 1000);

    let newDay = {
      id: newId,
      dayIndex: dayIdx,
      dayName: dayName,
      dateStr: formatDateForDayFromMonday(state.startDate, dayIdx),
      time: '19:00 UHR',
      isStream: true,
      dayType: 'gaming',
      game: 'Salon Gaming Night',
      subtitle: 'Gaming & Community',
      tag: 'GAME NIGHT',
      guestName: '',
      coverUrl: SALON_COVERS.GAMING_COVER_SVG,
      isHighlight: false,
      highlightLabel: '👑 SPECIAL EVENT',
      highlightStyle: 'both'
    };

    if (slotType === 'darts') {
      newDay.dayType = 'darts';
      newDay.game = '501 Darts Salon';
      newDay.subtitle = 'Pfeile fliegen am Board';
      newDay.tag = '501 DARTS';
      newDay.coverUrl = SALON_COVERS.DARTS_COVER_SVG;
    } else if (slotType === 'kitchen') {
      newDay.dayType = 'kitchen';
      newDay.game = 'The Estate Kitchen';
      newDay.subtitle = 'Kochen mit Max & Chris';
      newDay.tag = 'ESTATE KITCHEN';
      newDay.coverUrl = SALON_COVERS.KITCHEN_COVER_SVG;
    } else if (slotType === 'reaction') {
      newDay.dayType = 'reaction';
      newDay.game = 'Reaction Salon';
      newDay.subtitle = 'Gaming & Community';
      newDay.tag = 'REACTION';
      newDay.coverUrl = SALON_COVERS.REACTION_COVER_SVG;
    }

    state.days.push(newDay);
    state.days.sort((a, b) => resolveDayIndex(a) - resolveDayIndex(b));
    expandedDayIds.clear();
    expandedDayIds.add(newId);
    hasInitializedAccordion = true;

    renderDaysSidebar();
    renderCardDays();
    updateCounterBadge();
    saveState();

    const addedCard = document.querySelector(`.editor-day-card[data-id="${CSS.escape(newId)}"]`);
    if (addedCard) addedCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    showToast(`Slot für ${dayName} hinzugefügt!`, 'success');
  }

  function clearAllDays() {
    if (state.days.length === 0) {
      showToast('Die Liste ist bereits leer.', 'info');
      return;
    }
    state.days = [];
    expandedDayIds.clear();
    renderDaysSidebar();
    renderCardDays();
    updateCounterBadge();
    saveState();
    showToast('Alle Tage entfernt. Du kannst jederzeit neue Tage hinzufügen!', 'info');
  }

  function snapToCurrentWeek({ silent = false } = {}) {
    const monday = getMondayOfCurrentWeek();
    state.startDate = monday;
    recalculateDateRange();
    if (!silent) {
      showToast(`📅 Aktuelle Woche aktiviert (${state.weekTag})!`, 'success');
    }
  }

  function updateCounterBadge() {
    const badge = document.getElementById('dayCountBadge');
    if (badge) badge.textContent = state.days.length;
  }

  // ==========================================
  
  // ==========================================
  // TWITCH HELIX & IGDB INTEGRATION ENGINE
  // ==========================================
  const TWITCH_STORAGE_KEY = 'doppelxp_twitch_config_v1';
  const DEFAULT_TWITCH_CLIENT_ID = '1t17p4t715fhm7x11n183zdc7q8dz7';

  function getTwitchConfig() {
    try {
      const saved = localStorage.getItem(TWITCH_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (!parsed.clientId) parsed.clientId = DEFAULT_TWITCH_CLIENT_ID;
        return parsed;
      }
      return { clientId: DEFAULT_TWITCH_CLIENT_ID, token: '' };
    } catch (e) {
      return { clientId: DEFAULT_TWITCH_CLIENT_ID, token: '' };
    }
  }

  function saveTwitchConfig(cfg) {
    try {
      localStorage.setItem(TWITCH_STORAGE_KEY, JSON.stringify(cfg));
    } catch (e) {
      console.warn('Could not save twitch config', e);
    }
  }

  async function testTwitchConnection(clientId, token) {
    const cleanToken = (token || '').replace(/^oauth:/i, '').trim();
    const cleanId = (clientId || '').trim();
    if (!cleanId || !cleanToken) {
      return { ok: false, message: 'Bitte Client-ID und Access-Token eingeben.' };
    }

    try {
      const res = await fetch('https://api.twitch.tv/helix/search/categories?query=fifa&first=1', {
        headers: {
          'Client-Id': cleanId,
          'Authorization': `Bearer ${cleanToken}`
        }
      });

      if (!res.ok) {
        const errJson = await res.json().catch(() => ({}));
        return { ok: false, message: `Twitch-Fehler (${res.status}): ${errJson.message || 'Ungültige Anmeldedaten.'}` };
      }

      return { ok: true, message: 'Verbindung erfolgreich! Twitch Helix & IGDB Live-Suche ist aktiv.' };
    } catch (err) {
      return { ok: false, message: `Netzwerkfehler: ${err.message || 'Verbindung fehlgeschlagen.'}` };
    }
  }

  async function searchTwitchHelixCategories(query) {
    const cfg = getTwitchConfig();
    const cleanToken = (cfg.token || '').replace(/^oauth:/i, '').trim();
    const cleanId = (cfg.clientId || '').trim();
    if (!cleanId || !cleanToken || !query || query.trim().length < 2) return [];

    try {
      const res = await fetch(`https://api.twitch.tv/helix/search/categories?query=${encodeURIComponent(query.trim())}&first=12`, {
        headers: {
          'Client-Id': cleanId,
          'Authorization': `Bearer ${cleanToken}`
        }
      });
      if (!res.ok) return [];
      const data = await res.json();
      if (!data || !Array.isArray(data.data)) return [];

      return data.data.map(item => ({
        name: item.name,
        cover: item.box_art_url ? item.box_art_url.replace('{width}', '600').replace('{height}', '800') : '',
        thumb: item.box_art_url ? item.box_art_url.replace('{width}', '140').replace('{height}', '190') : '',
        id: item.id,
        source: 'twitch'
      }));
    } catch (e) {
      console.warn('Twitch Helix search error:', e);
      return [];
    }
  }

  // ==========================================
  // GAME SUGGESTIONS & AUTO-COVER POPUP
  // ==========================================
  let gameSuggestDebounceTimer = null;
  function showGameSuggestions(inputEl, dayId) {
    const popup = document.getElementById('gameSuggestionsPopup');
    if (!popup) return;

    const val = inputEl.value.trim().toLowerCase();
    if (val.length < 2) {
      popup.style.display = 'none';
      return;
    }

    const tokens = val.split(/\s+/).filter(t => t.length >= 2);
    const localMatches = GAME_CATALOG.filter(g => {
      const gName = g.name.toLowerCase();
      const gKeys = (g.keywords || []).map(k => k.toLowerCase());
      if (gName.includes(val)) return true;
      if (gKeys.some(k => k.includes(val) || val.includes(k))) return true;
      if (tokens.length > 0 && tokens.every(tok => gName.includes(tok) || gKeys.some(k => k.includes(tok)))) return true;
      return false;
    });

    const rect = inputEl.getBoundingClientRect();
    const popupW = Math.min(Math.max(rect.width, 280), Math.max(220, window.innerWidth - 16));
    const maxLeft = Math.max(8, window.innerWidth - popupW - 8);
    const clampedLeft = Math.max(8, Math.min(rect.left + window.scrollX, maxLeft));
    popup.style.top = `${rect.bottom + window.scrollY + 4}px`;
    popup.style.left = `${clampedLeft}px`;
    popup.style.width = `${popupW}px`;
    popup.style.display = 'block';

    function renderPopupItems(matches) {
      popup.innerHTML = '';
      if (matches.length === 0) {
        popup.innerHTML = `<div style="padding:10px 12px; font-size:11.5px; color:#cbd5e1;">Kein Treffer im lokalen Katalog.</div>`;
      }

      matches.slice(0, 8).forEach(g => {
        const item = document.createElement('div');
        item.className = 'game-suggestion-item';
        item.innerHTML = `
          <img class="suggestion-thumb" src="${g.cover || g.thumb}" alt="Thumb" onerror="this.style.display='none'">
          <span class="suggestion-title">${escapeHtml(g.name)}</span>
          ${g.source === 'twitch' ? '<span class="suggestion-twitch-pill"><i class="fa-brands fa-twitch"></i> Twitch</span>' : ''}
        `;
        item.addEventListener('click', () => {
          const day = state.days.find(d => d.id === dayId);
          if (day) {
            day.game = g.name;
            day.gameTitle = g.name;
            day.coverUrl = g.cover;
            renderDaysSidebar();
            renderCardDays();
            saveState();
            showToast(`Cover für „${g.name}“ übernommen!`, 'success');
          }
          popup.style.display = 'none';
        });
        popup.appendChild(item);
      });

      // Bottom hint
      const cfg = getTwitchConfig();
      const hasTwitch = Boolean(cfg.clientId && cfg.token);
      const footerHint = document.createElement('div');
      footerHint.className = 'suggestion-footer-hint';
      if (hasTwitch) {
        footerHint.innerHTML = `<span><i class="fa-solid fa-table-cells"></i> Spiele-Katalog &amp; Twitch durchsuchen</span><i class="fa-solid fa-chevron-right"></i>`;
        footerHint.addEventListener('click', (e) => {
          e.stopPropagation();
          popup.style.display = 'none';
          openGameSearchModal(dayId);
        });
      } else {
        footerHint.innerHTML = `<span><i class="fa-brands fa-twitch"></i> Jedes Twitch-Spiel live durchsuchen?</span><span style="color:var(--gold-bright); text-decoration:underline;">Aktivieren</span>`;
        footerHint.addEventListener('click', (e) => {
          e.stopPropagation();
          popup.style.display = 'none';
          openTwitchConfigModal();
        });
      }
      popup.appendChild(footerHint);
    }

    renderPopupItems(localMatches);

    // If Twitch is configured, query Helix with debounce
    const cfg = getTwitchConfig();
    if (cfg.clientId && cfg.token) {
      clearTimeout(gameSuggestDebounceTimer);
      gameSuggestDebounceTimer = setTimeout(async () => {
        const twitchResults = await searchTwitchHelixCategories(val);
        if (twitchResults.length > 0) {
          const combined = [...localMatches];
          twitchResults.forEach(tr => {
            if (!combined.some(c => c.name.toLowerCase() === tr.name.toLowerCase())) {
              combined.push(tr);
            }
          });
          renderPopupItems(combined);
        }
      }, 300);
    }
  }

  // ==========================================
  // GAME SEARCH & COVER BROWSER MODAL
  // ==========================================
  let activeGameSearchDayId = null;
  let activeGameSearchFilter = 'all';

  function openGameSearchModal(dayId) {
    activeGameSearchDayId = dayId;
    const modal = document.getElementById('gameSearchModal');
    if (!modal) return;
    const day = state.days.find(d => d.id === dayId);
    const heading = document.getElementById('gameSearchModalHeading');
    const sub = document.getElementById('gameSearchModalSub');
    if (heading && day) heading.textContent = `Cover für ${day.dayName} (${day.dateStr}) auswählen`;
    if (sub && day) sub.textContent = `Aktuell gewählt: ${day.gameTitle || day.game || 'Kein Spiel'}`;

    const input = document.getElementById('inpModalGameSearch');
    if (input) {
      input.value = (day && day.game && day.game !== 'Salon Gaming Night' && !day.game.includes('Salon')) ? day.game : '';
    }

    modal.classList.add('active');
    document.body.classList.add('hig-modal-open');
    renderGameSearchResults(input ? input.value : '', activeGameSearchFilter);
    if (input) setTimeout(() => input.focus(), 100);
  }

  function closeGameSearchModal() {
    const modal = document.getElementById('gameSearchModal');
    if (modal) modal.classList.remove('active');
    syncHigModalBodyClass();
  }

  async function renderGameSearchResults(query = '', filter = 'all') {
    const grid = document.getElementById('gameResultsGrid');
    const countLabel = document.getElementById('gameResultsCount');
    if (!grid) return;

    grid.innerHTML = '<div style="grid-column: 1/-1; padding: 25px; text-align: center; color: #cbd5e1;"><i class="fa-solid fa-spinner fa-spin"></i> Lade Cover...</div>';

    let items = [];

    const salonPresets = [
      { name: '501 Darts Salon', cover: SALON_COVERS.DARTS_COVER_SVG, category: '501 DARTS' },
      { name: 'Salon Gaming Night', cover: SALON_COVERS.GAMING_COVER_SVG, category: 'GAME NIGHT' },
      { name: 'The Estate Kitchen', cover: SALON_COVERS.KITCHEN_COVER_SVG, category: 'ESTATE KITCHEN' },
      { name: 'Reaction Salon', cover: SALON_COVERS.REACTION_COVER_SVG, category: 'REACTION' },
      { name: 'Salon geschlossen (Ruhetag)', cover: SALON_COVERS.PAUSE_COVER_SVG, category: 'RUHETAG' }
    ];

    if (filter === 'salon') {
      items = salonPresets;
    } else {
      if (!query || query.trim().length === 0) {
        items.push(...salonPresets);
      }
      items.push(...GAME_CATALOG.map(g => ({ ...g })));
    }

    if (query.trim().length > 0) {
      const q = query.trim().toLowerCase();
      items = items.filter(it => {
        const n = it.name.toLowerCase();
        const keys = (it.keywords || []).map(k => k.toLowerCase());
        return n.includes(q) || keys.some(k => k.includes(q));
      });
    }

    const cfg = getTwitchConfig();
    const hasTwitch = Boolean(cfg.clientId && cfg.token);

    if (hasTwitch && (filter === 'twitch' || query.trim().length >= 2)) {
      if (query.trim().length >= 2) {
        const twitchHits = await searchTwitchHelixCategories(query.trim());
        twitchHits.forEach(th => {
          if (!items.some(it => it.name.toLowerCase() === th.name.toLowerCase())) {
            items.push(th);
          }
        });
      }
    }

    grid.innerHTML = '';
    if (items.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1/-1; padding: 40px 20px; text-align: center; color: #94a3b8;">
          <i class="fa-solid fa-gamepad" style="font-size: 32px; color: var(--gold-accent); margin-bottom: 12px; display: block;"></i>
          Keine passenden Cover im Offline-Katalog gefunden.<br>
          ${!hasTwitch ? '<div style="margin-top:12px;"><button type="button" class="btn btn-xs btn-twitch-search-inline" id="btnEmptyStateTwitchConfig"><i class="fa-brands fa-twitch"></i> Jedes Twitch-Spiel live durchsuchen (Aktivieren)</button></div>' : ''}
        </div>
      `;
      const btnEmpty = grid.querySelector('#btnEmptyStateTwitchConfig');
      if (btnEmpty) {
        btnEmpty.addEventListener('click', () => {
          closeGameSearchModal();
          openTwitchConfigModal();
        });
      }
      if (countLabel) countLabel.textContent = '0 Ergebnisse';
      return;
    }

    if (countLabel) countLabel.textContent = `${items.length} Cover verfügbar`;

    items.forEach(it => {
      const card = document.createElement('div');
      card.className = 'game-grid-card';
      const coverUrl = it.cover || it.thumb;
      const isTwitch = it.source === 'twitch';

      card.innerHTML = `
        <div class="game-grid-thumb-box">
          <img class="game-grid-thumb" src="${coverUrl}" alt="${escapeHtml(it.name)}" onerror="this.onerror=null;this.src='${SALON_COVERS.GAMING_COVER_SVG}'">
        </div>
        <div class="game-grid-meta">
          <div class="game-grid-title" title="${escapeHtml(it.name)}">${escapeHtml(it.name)}</div>
          <div class="game-grid-badge">
            ${isTwitch ? '<span class="twitch-source-tag"><i class="fa-brands fa-twitch"></i> Twitch / IGDB</span>' : (it.category || 'Game')}
          </div>
        </div>
      `;

      card.addEventListener('click', () => {
        if (!activeGameSearchDayId) return;
        const targetDay = state.days.find(d => d.id === activeGameSearchDayId);
        if (targetDay) {
          targetDay.game = it.name;
          targetDay.gameTitle = it.name;
          targetDay.coverUrl = it.cover || coverUrl;
          if (it.category) targetDay.tag = it.category;
          renderDaysSidebar();
          renderCardDays();
          saveState();
          showToast(`Cover für „${it.name}“ übernommen!`, 'success');
        }
        closeGameSearchModal();
      });

      grid.appendChild(card);
    });
  }

  // ==========================================
  // TWITCH CONFIG MODAL LOGIC
  // ==========================================
  function openTwitchConfigModal() {
    const modal = document.getElementById('twitchConfigModal');
    if (!modal) return;
    const cfg = getTwitchConfig();
    const inpId = document.getElementById('inpTwitchClientId');
    const inpToken = document.getElementById('inpTwitchToken');
    if (inpId) inpId.value = cfg.clientId || '';
    if (inpToken) inpToken.value = cfg.token || '';

    updateTwitchStatusUI(Boolean(cfg.clientId && cfg.token));
    modal.classList.add('active');
    document.body.classList.add('hig-modal-open');
  }

  function closeTwitchConfigModal() {
    const modal = document.getElementById('twitchConfigModal');
    if (modal) modal.classList.remove('active');
    syncHigModalBodyClass();
  }

  function updateTwitchStatusUI(isConnected, customMsg) {
    const dot = document.getElementById('twitchStatusDot');
    const text = document.getElementById('twitchStatusText');
    const headerIndicator = document.getElementById('headerTwitchIndicator');
    if (headerIndicator) {
      headerIndicator.className = 'twitch-live-indicator' + (isConnected ? ' connected' : '');
    }
    if (!dot || !text) return;
    if (isConnected) {
      dot.className = 'twitch-status-dot connected';
      text.textContent = customMsg || 'Verbunden mit Twitch Helix & IGDB (Live-Suche aktiv)';
    } else {
      dot.className = 'twitch-status-dot';
      text.textContent = customMsg || 'Nicht konfiguriert (Offline-Katalog & Twitch-BoxArt CDN aktiv)';
    }
  }

  document.addEventListener('click', (e) => {
    const popup = document.getElementById('gameSuggestionsPopup');
    if (popup && !e.target.closest('.inp-day-game') && !e.target.closest('#gameSuggestionsPopup')) {
      popup.style.display = 'none';
    }
  });

  // FLOATING GOLD DUST PARTICLES ENGINE
  // ==========================================
  let goldDustList = [];
  function initGoldDust() {
    const canvas = document.getElementById('previewParticlesCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    function resizeCanvas() {
      canvas.width = canvas.parentElement.clientWidth || 576;
      canvas.height = canvas.parentElement.clientHeight || 1024;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    goldDustList = [];
    for (let i = 0; i < 60; i++) {
      goldDustList.push({
        x: Math.random() * (canvas.width || 576),
        y: Math.random() * (canvas.height || 1024),
        radius: Math.random() * 2.2 + 0.6,
        speedY: -(Math.random() * 0.4 + 0.15),
        speedX: (Math.random() - 0.5) * 0.25,
        alpha: Math.random() * 0.6 + 0.2,
        pulseSpeed: Math.random() * 0.02 + 0.01,
        phase: Math.random() * Math.PI * 2
      });
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      goldDustList.forEach(p => {
        p.phase += p.pulseSpeed;
        const currentAlpha = p.alpha + Math.sin(p.phase) * 0.25;
        const boundedAlpha = Math.max(0.1, Math.min(0.9, currentAlpha));

        p.y += p.speedY;
        p.x += p.speedX;

        if (p.y < -10) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
        }
        if (p.x < -10) p.x = canvas.width + 10;
        if (p.x > canvas.width + 10) p.x = -10;

        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 215, 127, ${boundedAlpha})`;
        ctx.shadowColor = '#d4af37';
        ctx.shadowBlur = p.radius * 3.5;
        ctx.fill();
        ctx.restore();
      });

      requestAnimationFrame(animate);
    }
    animate();
  }

  // ==========================================
  // MULTI-PLATFORM SOCIAL TEXT GENERATOR
  // ==========================================
  let currentSocialPlatform = 'discord';

  function getSocialWeekRange() {
    if (!state.days || state.days.length === 0) return 'Diese Woche';
    const first = state.days[0].dateStr || '';
    const last = state.days[state.days.length - 1].dateStr || '';
    if (first && last) return `${first} – ${last}`;
    return 'Diese Woche';
  }

  function getSocialTagEmoji(tag, game = '') {
    const t = (tag || '').toUpperCase();
    const g = (game || '').toLowerCase();
    if (t.includes('DART') || g.includes('dart') || t.includes('501')) return '🎯';
    if (t.includes('GAME') || t.includes('NIGHT') || g.includes('warzone') || g.includes('fifa')) return '🎮';
    if (t.includes('KITCHEN') || t.includes('COOK') || g.includes('kitchen')) return '🍴';
    if (t.includes('REACT') || g.includes('reaction')) return '💬';
    if (t.includes('TALK')) return '🎙️';
    if (t.includes('RUHETAG') || t.includes('PAUSE')) return '🛌';
    return '⚜️';
  }

  function generateDiscordText() {
    const selPing = document.getElementById('selDiscordPing');
    const pingRole = selPing ? selPing.value : 'pings';
    const chkLink = document.getElementById('chkDiscordLink');
    const includeLink = chkLink ? chkLink.checked : true;
    const chkOffDays = document.getElementById('chkDiscordOffDays');
    const includeOffDays = chkOffDays ? chkOffDays.checked : true;

    const range = getSocialWeekRange();
    const streamDays = state.days.filter(d => !d.tag.toUpperCase().includes('RUHETAG'));
    const offDays = state.days.filter(d => d.tag.toUpperCase().includes('RUHETAG'));

    let out = `⚜️ **DOPPEL XP • WOCHENPROGRAMM DES SALONS (${range})** ⚜️\n`;
    if (state.motto && state.motto.trim()) {
      out += `*${state.motto.trim()}* 🍸\n`;
    }
    out += `\n`;

    if (pingRole === 'pings') {
      out += `@XP-Pings\n\n`;
    } else if (pingRole === 'everyone') {
      out += `@everyone\n\n`;
    } else if (pingRole === 'here') {
      out += `@here\n\n`;
    }

    if (streamDays.length === 0) {
      out += `Der Salon bleibt diese Woche geschlossen. Wir sehen uns bald wieder! 🍸\n\n`;
    } else {
      streamDays.forEach(day => {
        const emoji = getSocialTagEmoji(day.tag, day.game);
        const datePart = day.dateStr ? ` (${day.dateStr})` : '';
        const timePart = day.time ? ` • ${day.time}` : '';

        const highlightPrefix = day.isHighlight ? `👑 **${(day.highlightLabel || 'SPECIAL EVENT').toUpperCase()}** • ` : '';
        out += `📅 **${day.dayName}${datePart}**${timePart}\n`;
        let detail = `> ${emoji} ${highlightPrefix}**${day.game || 'Salon Stream'}**`;
        if (day.subtitle) detail += ` — *${day.subtitle}*`;
        detail += ` [${day.tag}]`;
        out += `${detail}\n\n`;
      });
    }

    if (includeOffDays && offDays.length > 0) {
      const names = offDays.map(d => `${d.dayName}${d.dateStr ? ` (${d.dateStr})` : ''}`).join(', ');
      out += `🛌 **Ruhetage des Salons:** ${names}\n\n`;
    }

    if (includeLink) {
      const tw = (state.socials && state.socials.twitch) ? state.socials.twitch.replace(/^https?:\/\//, '').trim() : 'twitch.tv/d0ppelxp';
      out += `👉 **Nehmt Platz im Salon:** https://${tw}\n`;
    }

    return out.trim();
  }

  function generateTwitterText() {
    const chkHashtags = document.getElementById('chkTwitterHashtags');
    const includeHashtags = chkHashtags ? chkHashtags.checked : true;
    const streamDays = state.days.filter(d => !d.tag.toUpperCase().includes('RUHETAG'));

    let out = `Der Salon öffnet wieder seine Pforten! ⚜️🍸\nNeuer Streamplan für die Woche:\n\n`;

    if (streamDays.length === 0) {
      out += `Diese Woche Ruhetag im Salon! ✨\n\n`;
    } else {
      streamDays.forEach(day => {
        const emoji = getSocialTagEmoji(day.tag, day.game);
        const shortDay = day.dayName ? day.dayName.substring(0, 2) : '';
        const time = (day.time || '').replace(/ UHR/i, '');
        let title = day.game || 'Salon';
        if (title.length > 20) title = title.substring(0, 18) + '…';
        out += `${emoji} ${shortDay} (${time}): ${title}\n`;
      });
    }

    const tw = (state.socials && state.socials.twitch) ? state.socials.twitch.replace(/^https?:\/\//, '') : 'twitch.tv/d0ppelxp';
    out += `\n📺 https://${tw}\n`;

    if (includeHashtags) {
      out += `#DoppelXP #Darts #Gaming #TwitchDE`;
    }

    return out.trim();
  }

  function generateInstagramText() {
    const chkCta = document.getElementById('chkInstaCta');
    const includeCta = chkCta ? chkCta.checked : true;
    const chkHashtags = document.getElementById('chkInstaHashtags');
    const includeHashtags = chkHashtags ? chkHashtags.checked : true;

    const streamDays = state.days.filter(d => !d.tag.toUpperCase().includes('RUHETAG'));

    let out = `Das Wochenprogramm des Salons ist da! ⚜️🍸\n\n`;

    if (includeCta) {
      out += `Auf welches Salon-Event freut ihr euch diese Woche am meisten? Darts, Gaming oder die Kitchen? Schreibt es in die Kommentare! 👇\n\n`;
    }

    out += `🗓️ Das Salon-Programm dieser Woche:\n`;
    streamDays.forEach(day => {
      const emoji = getSocialTagEmoji(day.tag, day.game);
      const shortDay = day.dayName ? day.dayName.substring(0, 2) : '';
      out += `${emoji} ${shortDay}: ${day.game || 'Salon'} (${day.time}) — ${day.subtitle || ''}\n`;
    });

    out += `\nDen Link zum Stream findet ihr wie immer direkt in der Bio! 🔗\n`;

    if (includeHashtags) {
      out += `\n.\n.\n#doppelxp #streamplan #darts #501darts #gamingnight #estatekitchen #twitchgermany #twitchstreamer`;
    }

    return out.trim();
  }

  function updateSocialModalContent() {
    const textarea = document.getElementById('captionTextarea');
    if (!textarea) return;

    const optsDiscord = document.getElementById('optsDiscord');
    const optsTwitter = document.getElementById('optsTwitter');
    const optsInstagram = document.getElementById('optsInstagram');

    if (optsDiscord) optsDiscord.style.display = currentSocialPlatform === 'discord' ? 'flex' : 'none';
    if (optsTwitter) optsTwitter.style.display = currentSocialPlatform === 'twitter' ? 'flex' : 'none';
    if (optsInstagram) optsInstagram.style.display = currentSocialPlatform === 'instagram' ? 'flex' : 'none';

    const tabBtns = document.querySelectorAll('.social-tab-btn');
    tabBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.platform === currentSocialPlatform);
    });

    let generated = '';
    if (currentSocialPlatform === 'discord') generated = generateDiscordText();
    else if (currentSocialPlatform === 'twitter') generated = generateTwitterText();
    else if (currentSocialPlatform === 'instagram') generated = generateInstagramText();

    textarea.value = generated;
    updateTwitterCharCounter();
  }

  function updateTwitterCharCounter() {
    const textarea = document.getElementById('captionTextarea');
    const pill = document.getElementById('twitterCharCounter');
    const btnShare = document.getElementById('btnShareOnTwitter');
    if (!textarea || !pill) return;

    const len = textarea.value.length;
    pill.textContent = `${len} / 280 Zeichen`;
    pill.classList.remove('warn', 'danger');
    if (len > 280) {
      pill.classList.add('danger');
      pill.textContent = `${len} / 280 (${len - 280} zu viel)`;
    } else if (len > 260) {
      pill.classList.add('warn');
    }

    if (btnShare) {
      btnShare.href = `https://twitter.com/intent/tweet?text=${encodeURIComponent(textarea.value)}`;
    }
  }

  function openCaptionModal() {
    const modal = document.getElementById('captionModal');
    if (!modal) return;
    updateSocialModalContent();
    modal.classList.add('active');
    document.body.classList.add('hig-modal-open');
  }

  function syncHigModalBodyClass() {
    const anyOpen = Boolean(document.querySelector('.caption-modal-overlay.active, .video-modal-overlay.active'));
    document.body.classList.toggle('hig-modal-open', anyOpen);
  }

  function triggerHaptic(ms = 8) {
    try {
      if (navigator.vibrate) navigator.vibrate(ms);
    } catch (e) {}
  }

  function syncSlidingThumb(containerSelector, thumbId, activeSelector) {
    const container = document.querySelector(containerSelector);
    const thumb = document.getElementById(thumbId);
    if (!container || !thumb) return;
    const activeBtn = container.querySelector(activeSelector);
    if (!activeBtn) {
      thumb.classList.remove('visible');
      return;
    }
    const cRect = container.getBoundingClientRect();
    const bRect = activeBtn.getBoundingClientRect();
    if (bRect.width <= 0) {
      thumb.classList.remove('visible');
      return;
    }
    thumb.style.width = `${bRect.width}px`;
    thumb.style.transform = `translateX(${bRect.left - cRect.left}px)`;
    thumb.classList.add('visible');
  }

  function syncAllHigThumbs() {
    requestAnimationFrame(() => {
      syncSlidingThumb('#formatSelector', 'formatSegThumb', '.pill-btn.active');
      syncSlidingThumb('#sidebarTabBar', 'sidebarTabThumb', '.sidebar-tab-btn.active');
      syncSlidingThumb('#mobileSegTrack', 'mobileTabThumb', '.mobile-tab-btn.active');
    });
  }

  // ==========================================
  // IMAGE & 15s MP4 VIDEO EXPORT
  // ==========================================
  let isRecordingVideo = false;
  let videoCancelled = false;
  let activeRecorder = null;

  function getThemeBackgroundColors() {
    const cs = getComputedStyle(document.body);
    return {
      bgMain: cs.getPropertyValue('--salon-bg-main').trim() || '#06120c',
      bgLight: cs.getPropertyValue('--salon-bg-card-light').trim() || '#113020'
    };
  }

  function getExportTargetDimensions(card) {
    const map = {
      banner: { width: 1920, height: 1080 },
      square: { width: 1080, height: 1080 },
      feed: { width: 1080, height: 1350 },
      story: { width: 1080, height: 1920 }
    };
    if (map[state.activeFormat]) return map[state.activeFormat];
    const cw = card.clientWidth || card.offsetWidth || 576;
    const ch = card.clientHeight || card.offsetHeight || 1024;
    const ratio = cw / ch;
    if (ratio > 1.3) return { width: 1920, height: 1080 };
    if (Math.abs(ratio - 1) < 0.08) return { width: 1080, height: 1080 };
    if (ratio > 0.7) return { width: 1080, height: 1350 };
    return { width: 1080, height: 1920 };
  }

  async function withRenderableCardStage(fn) {
    const stage = document.querySelector('.stage-viewport');
    if (!stage) return fn();

    const stageHidden = getComputedStyle(stage).display === 'none';
    const saved = {
      display: stage.style.display,
      position: stage.style.position,
      left: stage.style.left,
      top: stage.style.top,
      width: stage.style.width,
      opacity: stage.style.opacity,
      pointerEvents: stage.style.pointerEvents
    };

    if (stageHidden) {
      stage.style.setProperty('display', 'flex', 'important');
      stage.style.position = 'fixed';
      stage.style.left = '-12000px';
      stage.style.top = '0';
      stage.style.width = '1100px';
      stage.style.opacity = '0';
      stage.style.pointerEvents = 'none';
    }

    try {
      return await fn();
    } finally {
      if (stageHidden) {
        stage.style.display = saved.display;
        stage.style.position = saved.position;
        stage.style.left = saved.left;
        stage.style.top = saved.top;
        stage.style.width = saved.width;
        stage.style.opacity = saved.opacity;
        stage.style.pointerEvents = saved.pointerEvents;
      }
    }
  }

  function getSupportedVideoMime() {
    const candidates = [
      { mimeType: 'video/mp4;codecs=avc1.42E01E,mp4a.40.2', ext: 'mp4', label: 'MP4' },
      { mimeType: 'video/mp4;codecs=avc1.42E01E', ext: 'mp4', label: 'MP4' },
      { mimeType: 'video/mp4', ext: 'mp4', label: 'MP4' },
      { mimeType: 'video/webm;codecs=vp9', ext: 'webm', label: 'WEBM' },
      { mimeType: 'video/webm;codecs=vp8', ext: 'webm', label: 'WEBM' },
      { mimeType: 'video/webm', ext: 'webm', label: 'WEBM' }
    ];
    for (const candidate of candidates) {
      if (typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported(candidate.mimeType)) {
        return candidate;
      }
    }
    return { mimeType: 'video/webm', ext: 'webm', label: 'WEBM' };
  }

  async function captureCardCanvas(card, scale, { hideParticles = false } = {}) {
    const { bgMain, bgLight } = getThemeBackgroundColors();

    return withRenderableCardStage(() => html2canvas(card, {
      scale,
      useCORS: true,
      allowTaint: false,
      backgroundColor: bgMain,
      scrollX: 0,
      scrollY: 0,
      onclone: (clonedDoc) => {
        const clonedCard = clonedDoc.getElementById('salonCard');
        if (!clonedCard) return;
        clonedCard.style.backgroundColor = bgMain;
        clonedCard.style.backgroundImage = `radial-gradient(circle at 50% 25%, ${bgLight} 0%, ${bgMain} 85%)`;
        clonedCard.style.boxShadow = 'none';
        clonedCard.style.transform = 'none';
        clonedCard.style.transformOrigin = 'top left';
        clonedCard.style.margin = '0px';
        if (hideParticles) {
          const clonedParticles = clonedDoc.getElementById('previewParticlesCanvas');
          if (clonedParticles) clonedParticles.style.display = 'none';
        }
      }
    }));
  }

  async function exportCardAsImage(toClipboard = false) {
    const card = document.getElementById('salonCard');
    if (!card) return;

    showToast(toClipboard ? 'Kopiere Bild in Zwischenablage...' : 'Rendere hochauflösendes Bild...', 'info');

    try {
      const scale = 2.0;
      const canvas = await captureCardCanvas(card, scale);

      if (toClipboard) {
        canvas.toBlob(async (blob) => {
          if (!blob) {
            showToast('Konnte Bild nicht erzeugen.', 'error');
            return;
          }
          const filename = `doppelxp-streamplan-${state.weekTag.toLowerCase().replace(/\s+/g, '-')}.png`;
          try {
            if (navigator.clipboard && navigator.clipboard.write && typeof ClipboardItem !== 'undefined') {
              await navigator.clipboard.write([
                new ClipboardItem({ 'image/png': blob })
              ]);
              showToast('✅ Bild in Zwischenablage kopiert! (Strg + V)', 'success');
              return;
            }
          } catch (e) {}

          try {
            const file = new File([blob], filename, { type: 'image/png' });
            if (navigator.canShare && navigator.canShare({ files: [file] })) {
              await navigator.share({
                files: [file],
                title: 'DOPPEL XP Streamplan'
              });
              showToast('✅ Teilen-Menü geöffnet!', 'success');
              return;
            }
          } catch (shareErr) {
            if (shareErr && shareErr.name === 'AbortError') return;
          }

          const link = document.createElement('a');
          link.download = filename;
          link.href = canvas.toDataURL('image/png');
          link.click();
          showToast('Zwischenablage blockiert – Bild direkt gespeichert!', 'info');
        }, 'image/png');
      } else {
        const link = document.createElement('a');
        link.download = `doppelxp-streamplan-${state.weekTag.toLowerCase().replace(/\s+/g, '-')}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
        showToast('✅ Bild erfolgreich heruntergeladen!', 'success');
      }
    } catch (err) {
      console.error('Export error:', err);
      showToast('Fehler beim Bild-Export', 'error');
    }
  }

  async function export15sVideo() {
    if (isRecordingVideo) return;
    const card = document.getElementById('salonCard');
    const modal = document.getElementById('videoModal');
    const bar = document.getElementById('videoProgressBar');
    const label = document.getElementById('videoProgressLabel');

    if (!card || !modal) return;

    isRecordingVideo = true;
    videoCancelled = false;
    modal.classList.add('active');
    if (bar) bar.style.width = '0%';
    if (label) label.textContent = '0% (0 / 15s)';

    try {
      const { width: cw, height: ch } = getCardNominalDimensions();
      const { width: vw, height: vh } = getExportTargetDimensions(card);
      const { bgMain, bgLight } = getThemeBackgroundColors();

      const cardCanvas = await captureCardCanvas(card, 1.5, { hideParticles: true });
      if (videoCancelled) {
        modal.classList.remove('active');
        isRecordingVideo = false;
        return;
      }

      const videoCanvas = document.createElement('canvas');
      videoCanvas.width = vw;
      videoCanvas.height = vh;
      const vctx = videoCanvas.getContext('2d');

      const bgGrad = vctx.createRadialGradient(
        vw * 0.5, vh * 0.25, 0,
        vw * 0.5, vh * 0.25, Math.max(vw, vh) * 0.85
      );
      bgGrad.addColorStop(0, bgLight);
      bgGrad.addColorStop(1, bgMain);

      const videoFormat = getSupportedVideoMime();
      const recorderOptions = MediaRecorder.isTypeSupported(videoFormat.mimeType)
        ? { mimeType: videoFormat.mimeType, videoBitsPerSecond: 8000000 }
        : { videoBitsPerSecond: 8000000 };

      const stream = videoCanvas.captureStream(30);
      activeRecorder = new MediaRecorder(stream, recorderOptions);
      const chunks = [];
      activeRecorder.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data); };

      activeRecorder.onstop = () => {
        if (videoCancelled) {
          modal.classList.remove('active');
          isRecordingVideo = false;
          return;
        }
        const blobMime = videoFormat.mimeType.split(';')[0];
        const blob = new Blob(chunks, { type: blobMime });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `doppelxp-salon-video-${state.weekTag.toLowerCase().replace(/\s+/g, '-')}.${videoFormat.ext}`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 10000);
        modal.classList.remove('active');
        isRecordingVideo = false;
        showToast(`🎬 15s ${videoFormat.label} Video erfolgreich exportiert!`, 'success');
      };

      activeRecorder.start();

      const totalDuration = 15000;
      const startTime = performance.now();

      function drawFrame(now) {
        if (videoCancelled) {
          if (activeRecorder && activeRecorder.state === 'recording') activeRecorder.stop();
          return;
        }
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / totalDuration);

        // Update progress UI
        const pct = Math.round(progress * 100);
        const secs = (elapsed / 1000).toFixed(1);
        if (bar) bar.style.width = pct + '%';
        if (label) label.textContent = `${pct}% (${secs} / 15s)`;

        // Fill base theme gradient before card draw
        vctx.fillStyle = bgMain;
        vctx.fillRect(0, 0, vw, vh);
        vctx.fillStyle = bgGrad;
        vctx.fillRect(0, 0, vw, vh);

        // Render card with subtle breathing zoom
        const zoom = 1.0 + Math.sin(progress * Math.PI) * 0.02;
        const dw = vw * zoom;
        const dh = vh * zoom;
        const dx = (vw - dw) / 2;
        const dy = (vh - dh) / 2;

        vctx.drawImage(cardCanvas, dx, dy, dw, dh);

        // Render golden dust particles in isolated state so shadowBlur never leaks onto cardCanvas
        vctx.save();
        vctx.fillStyle = 'rgba(245, 215, 127, 0.7)';
        vctx.shadowColor = '#d4af37';
        vctx.shadowBlur = 8;
        const particleScale = vw / cw;
        goldDustList.forEach(p => {
          const px = dx + (p.x / cw) * dw;
          const py = dy + (p.y / ch) * dh;
          vctx.beginPath();
          vctx.arc(px, py, p.radius * particleScale, 0, Math.PI * 2);
          vctx.fill();
        });
        vctx.restore();

        if (elapsed < totalDuration) {
          requestAnimationFrame(drawFrame);
        } else {
          if (activeRecorder && activeRecorder.state === 'recording') activeRecorder.stop();
        }
      }

      requestAnimationFrame(drawFrame);

    } catch (err) {
      console.error('Video error:', err);
      modal.classList.remove('active');
      isRecordingVideo = false;
      showToast('Fehler bei Video-Erstellung', 'error');
    }
  }

  function playLiveAnimation() {
    const card = document.getElementById('salonCard');
    if (!card) return;
    card.querySelectorAll('.salon-card-row').forEach((row, idx) => {
      row.style.opacity = '0';
      row.style.transform = 'translateY(24px)';
      setTimeout(() => {
        row.style.transition = 'all 0.5s cubic-bezier(0.2, 0.9, 0.3, 1)';
        row.style.opacity = '1';
        row.style.transform = 'translateY(0)';
      }, idx * 120 + 200);
    });
    showToast('▶️ Animation wird abgespielt', 'info');
  }

  // ==========================================
  // EVENT LISTENERS SETUP
  // ==========================================
  function setupEventListeners() {
    // Sidebar Tabs Navigation
    document.querySelectorAll('#sidebarTabBar .sidebar-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        triggerHaptic(6);
        document.querySelectorAll('#sidebarTabBar .sidebar-tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.sidebar-tab-pane').forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        const target = document.getElementById(btn.dataset.tab);
        if (target) target.classList.add('active');
        syncAllHigThumbs();
      });
    });

    // Toggle All Accordions (In-place smooth toggle without full DOM rebuild)
    const btnToggleAll = document.getElementById('btnToggleAllAccordion');
    if (btnToggleAll) {
      btnToggleAll.addEventListener('click', () => {
        const lbl = document.getElementById('toggleAllAccordionLabel');
        const container = document.getElementById('daysListContainer');
        if (!container) return;
        const allCards = container.querySelectorAll('.editor-day-card');
        if (expandedDayIds.size > 0) {
          expandedDayIds.clear();
          allCards.forEach(c => {
            c.classList.remove('expanded');
            const b = c.querySelector('.day-edit-body');
            if (b) b.style.display = 'none';
          });
          if (lbl) lbl.textContent = 'Alle aufklappen';
        } else {
          state.days.forEach(d => expandedDayIds.add(d.id));
          allCards.forEach(c => {
            c.classList.add('expanded');
            const b = c.querySelector('.day-edit-body');
            if (b) b.style.display = 'flex';
          });
          if (lbl) lbl.textContent = 'Alle zuklappen';
        }
      });
    }

    renderTemplatesDropdown();

    // Template listeners
    const selTemplates = document.getElementById('selTemplates');
    if (selTemplates) selTemplates.addEventListener('change', updateDeleteTemplateBtnVisibility);

    const btnLoadTemplate = document.getElementById('btnLoadTemplate');
    if (btnLoadTemplate && selTemplates) {
      btnLoadTemplate.addEventListener('click', () => applyTemplate(selTemplates.value));
    }

    const btnSaveAsTemplate = document.getElementById('btnSaveAsTemplate');
    const inlineSaveBox = document.getElementById('inlineSaveTemplateBox');
    const inpNewTemplateName = document.getElementById('inpNewTemplateName');
    const btnConfirmSave = document.getElementById('btnConfirmSaveTemplate');
    const btnCancelSave = document.getElementById('btnCancelSaveTemplate');

    if (btnSaveAsTemplate && inlineSaveBox) {
      btnSaveAsTemplate.addEventListener('click', () => {
        const isShown = inlineSaveBox.style.display !== 'none';
        inlineSaveBox.style.display = isShown ? 'none' : 'block';
        if (!isShown && inpNewTemplateName) {
          inpNewTemplateName.value = '';
          inpNewTemplateName.focus();
        }
      });
    }

    if (btnCancelSave && inlineSaveBox) {
      btnCancelSave.addEventListener('click', () => { inlineSaveBox.style.display = 'none'; });
    }

    if (btnConfirmSave && inpNewTemplateName) {
      btnConfirmSave.addEventListener('click', () => {
        saveCurrentAsTemplate(inpNewTemplateName.value);
        if (inlineSaveBox) inlineSaveBox.style.display = 'none';
      });
      inpNewTemplateName.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          btnConfirmSave.click();
        } else if (e.key === 'Escape') {
          if (inlineSaveBox) inlineSaveBox.style.display = 'none';
        }
      });
    }

    const btnDelTemplate = document.getElementById('btnDeleteTemplate');
    if (btnDelTemplate) btnDelTemplate.addEventListener('click', deleteSelectedTemplate);

    // Quick Add & Toolbar Buttons
    const btnAdd = document.getElementById('btnAddDay');
    if (btnAdd) btnAdd.addEventListener('click', () => addDay('standard'));

    const btnClearAll = document.getElementById('btnClearAllDays');
    if (btnClearAll) btnClearAll.addEventListener('click', clearAllDays);

    const btnCurrentWeek = document.getElementById('btnUseCurrentWeek');
    if (btnCurrentWeek) btnCurrentWeek.addEventListener('click', () => snapToCurrentWeek());

    const syncPill = document.getElementById('syncCloudPill');
    if (syncPill) {
      syncPill.addEventListener('click', () => pullAndReconcileCloud({ pushIfNewer: true, notify: true }));
    }

    const btnAddDarts = document.getElementById('btnAddDartsDay');
    if (btnAddDarts) btnAddDarts.addEventListener('click', () => addDay('darts'));

    const btnAddGaming = document.getElementById('btnAddGamingDay');
    if (btnAddGaming) btnAddGaming.addEventListener('click', () => addDay('gaming'));

    const btnAddKitchen = document.getElementById('btnAddKitchenDay');
    if (btnAddKitchen) btnAddKitchen.addEventListener('click', () => addDay('kitchen'));

    const btnAddReaction = document.getElementById('btnAddReactionDay');
    if (btnAddReaction) btnAddReaction.addEventListener('click', () => addDay('reaction'));

    // Input listeners for Metadata
    const inpStreamer = document.getElementById('inpStreamerName');
    if (inpStreamer) {
      inpStreamer.addEventListener('input', () => {
        state.streamerName = inpStreamer.value;
        setTextContent('cardStreamerName', state.streamerName);
        saveState();
      });
    }

    const inpMotto = document.getElementById('inpMotto');
    if (inpMotto) {
      inpMotto.addEventListener('input', () => {
        state.motto = inpMotto.value;
        setTextContent('cardMotto', state.motto);
        saveState();
      });
    }

    const inpWeek = document.getElementById('inpWeekTag');
    if (inpWeek) {
      inpWeek.addEventListener('input', () => {
        state.weekTag = inpWeek.value;
        setTextContent('cardWeekTag', state.weekTag);
        saveState();
      });
    }

    const inpStartDate = document.getElementById('inpStartDate');
    if (inpStartDate) {
      inpStartDate.addEventListener('change', () => {
        if (inpStartDate.value) {
          state.startDate = parseLocalDate(inpStartDate.value) || getMondayOfCurrentWeek();
          recalculateDateRange();
        }
      });
    }

    const inpRange = document.getElementById('inpDateRange');
    if (inpRange) {
      inpRange.addEventListener('input', () => {
        state.dateRange = inpRange.value;
        setTextContent('cardDateRange', state.dateRange);
        saveState();
      });
    }

    // Social handles input
    ['Twitch', 'Youtube', 'Discord', 'Insta'].forEach(network => {
      const inp = document.getElementById('inp' + network);
      if (inp) {
        inp.addEventListener('input', () => {
          const key = network === 'Insta' ? 'instagram' : network.toLowerCase();
          state.socials[key] = inp.value;
          setTextContent('card' + network + 'Handle', inp.value.toUpperCase());
          saveState();
        });
      }
    });

    // Theme Dropdown & Switcher
    const themeDropdownBtn = document.getElementById('themeDropdownBtn');
    const themeDropdownWrapper = document.getElementById('themeDropdownWrapper');
    if (themeDropdownBtn && themeDropdownWrapper) {
      themeDropdownBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        themeDropdownWrapper.classList.toggle('active');
      });
      document.addEventListener('click', (e) => {
        if (!themeDropdownWrapper.contains(e.target)) {
          themeDropdownWrapper.classList.remove('active');
        }
      });
    }

    document.querySelectorAll('#themeSelector [data-theme]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activeTheme = btn.dataset.theme;
        applyThemeClass(state.activeTheme);
        updateThemeUI(state.activeTheme);
        if (themeDropdownWrapper) themeDropdownWrapper.classList.remove('active');
        saveState();
      });
    });

    // Format Switcher
    document.querySelectorAll('#formatSelector .pill-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        triggerHaptic(6);
        document.querySelectorAll('#formatSelector .pill-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.activeFormat = btn.dataset.format;
        const card = document.getElementById('salonCard');
        if (card) {
          applyCardVisualClasses();
        }
        updateResLabel();
        requestAnimationFrame(updateCardViewportScale);
        syncAllHigThumbs();
        saveState();
      });
    });

    // Social-Modal Listeners
    const btnOpenSocialSidebar = document.getElementById('btnOpenSocialModalSidebar');
    if (btnOpenSocialSidebar) btnOpenSocialSidebar.addEventListener('click', openCaptionModal);

    const btnCaptionHeader = document.getElementById('btnCopyCaption');
    if (btnCaptionHeader) btnCaptionHeader.addEventListener('click', openCaptionModal);

    const btnCloseCaption = document.getElementById('btnCloseCaptionModal');
    const capModal = document.getElementById('captionModal');
    const closeCaptionModal = () => {
      if (capModal) capModal.classList.remove('active');
      syncHigModalBodyClass();
    };
    if (btnCloseCaption && capModal) {
      btnCloseCaption.addEventListener('click', closeCaptionModal);
      capModal.addEventListener('click', (e) => {
        if (e.target === capModal) closeCaptionModal();
      });
    }

    const btnDismiss = document.getElementById('btnDismissSocialModal');
    if (btnDismiss && capModal) {
      btnDismiss.addEventListener('click', closeCaptionModal);
    }

    document.querySelectorAll('.social-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        currentSocialPlatform = btn.dataset.platform;
        updateSocialModalContent();
      });
    });

    ['selDiscordPing', 'chkDiscordLink', 'chkDiscordOffDays', 'chkTwitterHashtags', 'chkInstaCta', 'chkInstaHashtags'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('change', updateSocialModalContent);
    });

    const textarea = document.getElementById('captionTextarea');
    if (textarea) textarea.addEventListener('input', updateTwitterCharCounter);

    const btnRegenCaption = document.getElementById('btnRegenerateCaption');
    if (btnRegenCaption) {
      btnRegenCaption.addEventListener('click', () => {
        updateSocialModalContent();
        showToast('Text neu generiert!', 'info');
      });
    }

    const btnCopyFromModal = document.getElementById('btnCopyCaptionFromModal');
    if (btnCopyFromModal) {
      btnCopyFromModal.addEventListener('click', async () => {
        const text = textarea ? textarea.value : '';
        let copied = false;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          try {
            await navigator.clipboard.writeText(text);
            copied = true;
          } catch (e) {}
        }
        if (!copied && textarea) {
          try {
            textarea.select();
            copied = document.execCommand('copy');
          } catch (e) {}
        }
        if (copied) {
          showToast('✅ ' + currentSocialPlatform.toUpperCase() + '-Text kopiert!', 'success');
          const origHtml = btnCopyFromModal.innerHTML;
          btnCopyFromModal.innerHTML = '<i class="fa-solid fa-check"></i> <span>Kopiert!</span>';
          setTimeout(() => { btnCopyFromModal.innerHTML = origHtml; }, 2000);
        } else {
          showToast('Konnte nicht kopieren', 'error');
        }
      });
    }

    // Export Buttons
    const btnDownloadImg = document.getElementById('btnDownloadImage');
    if (btnDownloadImg) btnDownloadImg.addEventListener('click', () => exportCardAsImage(false));

    const btnCopyClip = document.getElementById('btnCopyClipboard');
    if (btnCopyClip) btnCopyClip.addEventListener('click', () => exportCardAsImage(true));

    const btnDownloadVid = document.getElementById('btnDownloadVideo');
    if (btnDownloadVid) btnDownloadVid.addEventListener('click', export15sVideo);

    const btnCancelVid = document.getElementById('btnCancelVideo');
    if (btnCancelVid) {
      btnCancelVid.addEventListener('click', () => {
        videoCancelled = true;
        isRecordingVideo = false;
        if (activeRecorder && activeRecorder.state !== 'inactive') activeRecorder.stop();
        const modal = document.getElementById('videoModal');
        if (modal) modal.classList.remove('active');
        showToast('Video-Erstellung abgebrochen', 'info');
      });
    }

    const btnTestAnim = document.getElementById('btnTestAnimation');
    if (btnTestAnim) btnTestAnim.addEventListener('click', playLiveAnimation);

    const btnPlayPrev = document.getElementById('btnPlayPreview');
    if (btnPlayPrev) btnPlayPrev.addEventListener('click', playLiveAnimation);

    // Mobile tabs & bottom action bar
    const tabBtnEditor = document.getElementById('tabBtnEditor');
    const tabBtnPreview = document.getElementById('tabBtnPreview');

    if (tabBtnEditor && tabBtnPreview) {
      tabBtnEditor.addEventListener('click', () => setMobileView('editor'));
      tabBtnPreview.addEventListener('click', () => setMobileView('preview'));
    }

    const btnMobileGo = document.getElementById('btnMobileGoPreview');
    if (btnMobileGo) {
      btnMobileGo.addEventListener('click', () => setMobileView('preview'));
    }

    const btnMobileBack = document.getElementById('btnMobileBackEditor');
    if (btnMobileBack) {
      btnMobileBack.addEventListener('click', () => setMobileView('editor'));
    }

    const mBtnCaption = document.getElementById('mBtnCaption');
    if (mBtnCaption) mBtnCaption.addEventListener('click', openCaptionModal);

    const mBtnCopy = document.getElementById('mBtnCopy');
    if (mBtnCopy) mBtnCopy.addEventListener('click', () => exportCardAsImage(true));

    const mBtnDownloadImg = document.getElementById('mBtnDownloadImg');
    if (mBtnDownloadImg) mBtnDownloadImg.addEventListener('click', () => exportCardAsImage(false));

    const mBtnDownloadVid = document.getElementById('mBtnDownloadVid');
    if (mBtnDownloadVid) mBtnDownloadVid.addEventListener('click', export15sVideo);

    let resizeTimer = null;
    const handleViewportResize = () => {
      if (resizeTimer) cancelAnimationFrame(resizeTimer);
      resizeTimer = requestAnimationFrame(syncResponsiveViewport);
    };
    window.addEventListener('resize', handleViewportResize);
    window.addEventListener('orientationchange', () => setTimeout(syncResponsiveViewport, 120));

    const canvasWrapper = document.querySelector('.canvas-scroll-wrapper');
    if (canvasWrapper && typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(() => requestAnimationFrame(updateCardViewportScale));
      ro.observe(canvasWrapper);
    }

    // Minimal Editorial Style Controls
    document.querySelectorAll('#sidebarEditorialGrid [data-editorial], #stageEditorialBar [data-editorial]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.editorialLayout = btn.dataset.editorial || 'pure';
        applyCardVisualClasses();
        saveState();
      });
    });

    const selEdFont = document.getElementById('selEditorialFont');
    if (selEdFont) {
      selEdFont.addEventListener('change', () => {
        state.editorialFont = selEdFont.value || 'playfair';
        applyCardVisualClasses();
        saveState();
      });
    }

    const selEdAccent = document.getElementById('selEditorialAccent');
    if (selEdAccent) {
      selEdAccent.addEventListener('change', () => {
        state.editorialAccent = selEdAccent.value || 'gold';
        applyCardVisualClasses();
        saveState();
      });
    }

    const chkShowCovers = document.getElementById('chkShowCovers');
    if (chkShowCovers) {
      chkShowCovers.addEventListener('change', () => {
        state.showCovers = chkShowCovers.checked;
        applyCardVisualClasses();
        saveState();
      });
    }

    const inpBackdropFile = document.getElementById('inpBackdropFile');
    if (inpBackdropFile) {
      inpBackdropFile.addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        if (!file || !file.type.startsWith('image/')) return;
        const im = new Image();
        im.onload = () => {
          state.backdropDataUrl = createBlurredBackdropDataUrl(im);
          state.editorialLayout = 'cinema';
          applyCardVisualClasses();
          saveState();
          showToast('Stimmungs-Foto als Hintergrund aktiviert!', 'success');
        };
        im.src = URL.createObjectURL(file);
      });
    }

    const btnUseHighlightBg = document.getElementById('btnUseHighlightBackdrop');
    if (btnUseHighlightBg) {
      btnUseHighlightBg.addEventListener('click', () => {
        const target = state.days.find(d => d.isHighlight && d.coverUrl) || state.days.find(d => d.coverUrl);
        if (!target) {
          showToast('Kein Cover zum Übernehmen gefunden.', 'info');
          return;
        }
        const im = new Image();
        if (!String(target.coverUrl).startsWith('data:')) im.crossOrigin = 'anonymous';
        im.onload = () => {
          try {
            state.backdropDataUrl = createBlurredBackdropDataUrl(im);
            state.editorialLayout = 'cinema';
            applyCardVisualClasses();
            saveState();
            showToast('Cover weichgezeichnet als Hintergrund übernommen!', 'success');
          } catch (err) {
            state.backdropDataUrl = target.coverUrl;
            state.editorialLayout = 'cinema';
            applyCardVisualClasses();
            saveState();
          }
        };
        im.onerror = () => showToast('Cover konnte wegen CORS nicht weichgezeichnet werden – eigenes Foto hochladen.', 'error');
        im.src = target.coverUrl;
      });
    }

    const btnClearBackdrop = document.getElementById('btnClearBackdrop');
    if (btnClearBackdrop) {
      btnClearBackdrop.addEventListener('click', () => {
        state.backdropDataUrl = '';
        if (inpBackdropFile) inpBackdropFile.value = '';
        applyCardVisualClasses();
        saveState();
      });
    }

    const rngScrim = document.getElementById('rngBackdropScrim');
    if (rngScrim) {
      rngScrim.addEventListener('input', () => {
        state.backdropScrim = Number(rngScrim.value) || 74;
        const lbl = document.getElementById('lblBackdropScrim');
        if (lbl) lbl.textContent = state.backdropScrim + '%';
        applyCardVisualClasses();
      });
      rngScrim.addEventListener('change', () => saveState());
    }

    // Salon Atmosphere Toggles
    const chkVignette = document.getElementById('chkVignette');
    if (chkVignette) {
      chkVignette.addEventListener('change', () => {
        state.vignette = chkVignette.checked;
        renderCardDays();
        saveState();
      });
    }

    const chkCorners = document.getElementById('chkCornerOrnaments');
    if (chkCorners) {
      chkCorners.addEventListener('change', () => {
        state.cornerOrnaments = chkCorners.checked;
        renderCardDays();
        saveState();
      });
    }

    // Twitch Config Modal
    const btnOpenTwitch = document.getElementById('btnOpenTwitchModal');
    if (btnOpenTwitch) btnOpenTwitch.addEventListener('click', openTwitchConfigModal);

    const btnCloseTwitch = document.getElementById('btnCloseTwitchModal');
    const twitchModal = document.getElementById('twitchConfigModal');
    if (btnCloseTwitch) {
      btnCloseTwitch.addEventListener('click', closeTwitchConfigModal);
    }
    if (twitchModal) {
      twitchModal.addEventListener('click', (e) => {
        if (e.target === twitchModal) closeTwitchConfigModal();
      });
    }

    function extractCleanToken(raw) {
      if (!raw) return '';
      let str = raw.trim();
      if (str.includes('access_token=')) {
        const m = str.match(/access_token=([a-zA-Z0-9]+)/i);
        if (m) str = m[1];
      }
      str = str.replace(/^oauth:/i, '').trim();
      if (str.includes('&')) str = str.split('&')[0];
      if (str.includes('#')) str = str.split('#')[0];
      return str;
    }

    const btnGetTwitchTokenNow = document.getElementById('btnGetTwitchTokenNow');
    if (btnGetTwitchTokenNow) {
      btnGetTwitchTokenNow.addEventListener('click', () => {
        const clientId = (document.getElementById('inpTwitchClientId')?.value || '').trim();
        if (!clientId) {
          showToast('Bitte trage zuerst oben deine Twitch Client-ID ein!', 'error');
          document.getElementById('inpTwitchClientId')?.focus();
          return;
        }
        // Implicit Grant Flow - generates a User Access Token for Helix API
        const authUrl = `https://id.twitch.tv/oauth2/authorize?client_id=${encodeURIComponent(clientId)}&redirect_uri=http://localhost&response_type=token`;
        window.open(authUrl, '_blank');
        showToast('Twitch-Autorisierung geöffnet! Klicke auf "Autorisieren" und kopiere die Browser-URL oder das Token hierher.', 'info');
      });
    }

    const inpTwitchToken = document.getElementById('inpTwitchToken');
    if (inpTwitchToken) {
      const handleTokenPasteOrInput = () => {
        const val = inpTwitchToken.value;
        const cleaned = extractCleanToken(val);
        if (cleaned && cleaned !== val && val.length > cleaned.length) {
          inpTwitchToken.value = cleaned;
          showToast('Access-Token automatisch erkannt & übernommen!', 'success');
        }
      };
      inpTwitchToken.addEventListener('input', handleTokenPasteOrInput);
      inpTwitchToken.addEventListener('paste', () => setTimeout(handleTokenPasteOrInput, 10));
    }

    const btnTestTwitch = document.getElementById('btnTestTwitch');
    if (btnTestTwitch) {
      btnTestTwitch.addEventListener('click', async () => {
        const id = (document.getElementById('inpTwitchClientId')?.value || '').trim();
        let token = (document.getElementById('inpTwitchToken')?.value || '').trim();
        token = extractCleanToken(token);
        if (inpTwitchToken) inpTwitchToken.value = token;

        const origText = btnTestTwitch.innerHTML;
        btnTestTwitch.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Prüfe...';
        const res = await testTwitchConnection(id, token);
        btnTestTwitch.innerHTML = origText;
        updateTwitchStatusUI(res.ok, res.message);
        showToast(res.message, res.ok ? 'success' : 'error');
      });
    }

    const btnSaveTwitch = document.getElementById('btnSaveTwitch');
    if (btnSaveTwitch) {
      btnSaveTwitch.addEventListener('click', async () => {
        const id = (document.getElementById('inpTwitchClientId')?.value || '').trim();
        let token = (document.getElementById('inpTwitchToken')?.value || '').trim();
        token = extractCleanToken(token);
        if (inpTwitchToken) inpTwitchToken.value = token;

        saveTwitchConfig({ clientId: id, token: token });
        updateTwitchStatusUI(Boolean(id && token), id && token ? 'Twitch-Konfiguration gespeichert!' : 'Daten gelöscht');
        showToast('Twitch Helix Einstellungen gespeichert!', 'success');
        closeTwitchConfigModal();
      });
    }

    const btnDisconnectTwitch = document.getElementById('btnDisconnectTwitch');
    if (btnDisconnectTwitch) {
      btnDisconnectTwitch.addEventListener('click', () => {
        saveTwitchConfig({ clientId: '', token: '' });
        const inpId = document.getElementById('inpTwitchClientId');
        const inpToken = document.getElementById('inpTwitchToken');
        if (inpId) inpId.value = '';
        if (inpToken) inpToken.value = '';
        updateTwitchStatusUI(false, 'Twitch-Verbindung getrennt');
        showToast('Twitch-Verbindung getrennt', 'info');
      });
    }

    // Game Search Modal
    const gameSearchModal = document.getElementById('gameSearchModal');
    const btnCloseGameSearch = document.getElementById('btnCloseGameSearchModal');
    const btnDismissGameSearch = document.getElementById('btnDismissGameSearchModal');
    if (btnCloseGameSearch) btnCloseGameSearch.addEventListener('click', closeGameSearchModal);
    if (btnDismissGameSearch) btnDismissGameSearch.addEventListener('click', closeGameSearchModal);
    if (gameSearchModal) {
      gameSearchModal.addEventListener('click', (e) => {
        if (e.target === gameSearchModal) closeGameSearchModal();
      });
    }

    const inpModalSearch = document.getElementById('inpModalGameSearch');
    const btnClearModalSearch = document.getElementById('btnClearModalGameSearch');
    let modalSearchDebounce = null;
    if (inpModalSearch) {
      inpModalSearch.addEventListener('input', () => {
        if (btnClearModalSearch) btnClearModalSearch.style.display = inpModalSearch.value ? 'inline-flex' : 'none';
        clearTimeout(modalSearchDebounce);
        modalSearchDebounce = setTimeout(() => {
          renderGameSearchResults(inpModalSearch.value, activeGameSearchFilter);
        }, 250);
      });
    }
    if (btnClearModalSearch && inpModalSearch) {
      btnClearModalSearch.addEventListener('click', () => {
        inpModalSearch.value = '';
        btnClearModalSearch.style.display = 'none';
        renderGameSearchResults('', activeGameSearchFilter);
        inpModalSearch.focus();
      });
    }

    // Filter pills
    document.querySelectorAll('.game-filter-pills .filter-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        document.querySelectorAll('.game-filter-pills .filter-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        activeGameSearchFilter = pill.dataset.filter;
        renderGameSearchResults(inpModalSearch ? inpModalSearch.value : '', activeGameSearchFilter);
      });
    });
  }

  // Helper & Responsive Viewport Functions
  let currentMobileView = 'editor';

  function applyThemeClass(themeName) {
    const toRemove = Array.from(document.body.classList).filter(c => c.startsWith('theme-'));
    if (toRemove.length > 0) document.body.classList.remove(...toRemove);
    document.body.classList.add(themeName || 'theme-green-gold');
  }

  function isMobileViewport() {
    return window.innerWidth <= 900;
  }

  function getCardNominalDimensions() {
    const dims = {
      story: { width: 576, height: 1024 },
      feed: { width: 640, height: 800 },
      banner: { width: 960, height: 540 },
      square: { width: 700, height: 700 }
    };
    return dims[state.activeFormat] || dims.story;
  }

  function updateCardViewportScale() {
    const card = document.getElementById('salonCard');
    const wrapper = document.querySelector('.canvas-scroll-wrapper');
    if (!card || !wrapper) return;

    if (!isMobileViewport()) {
      card.style.transform = '';
      card.style.transformOrigin = '';
      card.style.marginLeft = '';
      card.style.marginRight = '';
      card.style.marginTop = '';
      card.style.marginBottom = '';
      return;
    }

    const { width: baseW, height: baseH } = getCardNominalDimensions();
    const cs = getComputedStyle(wrapper);
    const padX = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
    const availW = Math.max(200, (wrapper.clientWidth || window.innerWidth) - padX);
    const scale = Math.min(1, availW / baseW);

    if (scale >= 0.999) {
      card.style.transform = '';
      card.style.transformOrigin = '';
      card.style.marginLeft = '';
      card.style.marginRight = '';
      card.style.marginTop = '';
      card.style.marginBottom = '';
      return;
    }

    const trimX = Math.ceil((baseW * (1 - scale)) / 2);
    const trimY = Math.ceil(baseH * (1 - scale));
    card.style.transformOrigin = 'top center';
    card.style.transform = `scale(${scale.toFixed(4)})`;
    card.style.marginLeft = `-${trimX}px`;
    card.style.marginRight = `-${trimX}px`;
    card.style.marginTop = '0px';
    card.style.marginBottom = `-${trimY}px`;
  }

  function setMobileView(view) {
    const prevView = currentMobileView;
    currentMobileView = view === 'preview' ? 'preview' : 'editor';
    const tabBtnEditor = document.getElementById('tabBtnEditor');
    const tabBtnPreview = document.getElementById('tabBtnPreview');
    const sidebar = document.getElementById('sidebarEditor');
    const stage = document.querySelector('.stage-viewport');

    if (sidebar) {
      sidebar.style.display = '';
      sidebar.classList.remove('hig-enter-left', 'hig-enter-right');
    }
    if (stage) {
      stage.style.display = '';
      stage.classList.remove('hig-enter-left', 'hig-enter-right');
    }

    if (tabBtnEditor) tabBtnEditor.classList.toggle('active', currentMobileView === 'editor');
    if (tabBtnPreview) tabBtnPreview.classList.toggle('active', currentMobileView === 'preview');

    if (isMobileViewport()) {
      triggerHaptic(7);
      document.body.classList.toggle('mobile-view-editor', currentMobileView === 'editor');
      document.body.classList.toggle('mobile-view-preview', currentMobileView === 'preview');
      if (prevView !== currentMobileView) {
        if (currentMobileView === 'preview' && stage) stage.classList.add('hig-enter-right');
        if (currentMobileView === 'editor' && sidebar) sidebar.classList.add('hig-enter-left');
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
      if (currentMobileView === 'preview') {
        requestAnimationFrame(updateCardViewportScale);
      }
    } else {
      document.body.classList.remove('mobile-view-editor', 'mobile-view-preview');
      updateCardViewportScale();
    }
    syncAllHigThumbs();
  }

  function syncResponsiveViewport() {
    const sidebar = document.getElementById('sidebarEditor');
    const stage = document.querySelector('.stage-viewport');
    if (sidebar) sidebar.style.display = '';
    if (stage) stage.style.display = '';

    if (isMobileViewport()) {
      const tabBtnEditor = document.getElementById('tabBtnEditor');
      const tabBtnPreview = document.getElementById('tabBtnPreview');
      if (tabBtnEditor) tabBtnEditor.classList.toggle('active', currentMobileView === 'editor');
      if (tabBtnPreview) tabBtnPreview.classList.toggle('active', currentMobileView === 'preview');
      document.body.classList.toggle('mobile-view-editor', currentMobileView === 'editor');
      document.body.classList.toggle('mobile-view-preview', currentMobileView === 'preview');
      if (currentMobileView === 'preview') {
        requestAnimationFrame(updateCardViewportScale);
      }
    } else {
      document.body.classList.remove('mobile-view-editor', 'mobile-view-preview');
      updateCardViewportScale();
    }
    syncAllHigThumbs();
  }

  function setupHigMobileGestures() {
    // 1) Horizontal swipe between Editor & Live-Vorschau
    const layout = document.querySelector('.app-layout');
    if (layout) {
      let swX = null;
      let swY = null;
      layout.addEventListener('touchstart', (e) => {
        if (!isMobileViewport() || e.touches.length !== 1) { swX = null; return; }
        if (e.target.closest('input, textarea, select, [contenteditable="true"], .salon-card')) {
          swX = null;
          return;
        }
        swX = e.touches[0].clientX;
        swY = e.touches[0].clientY;
      }, { passive: true });
      layout.addEventListener('touchend', (e) => {
        if (swX === null || !isMobileViewport()) return;
        const endX = e.changedTouches?.[0]?.clientX ?? swX;
        const endY = e.changedTouches?.[0]?.clientY ?? swY;
        const dx = endX - swX;
        const dy = endY - swY;
        swX = null;
        if (Math.abs(dx) > 76 && Math.abs(dx) > Math.abs(dy) * 1.7) {
          if (dx < 0 && currentMobileView === 'editor') setMobileView('preview');
          if (dx > 0 && currentMobileView === 'preview') setMobileView('editor');
        }
      });
    }

    // 2) Interactive Pinch-to-Zoom + Double-Tap Zoom on Mobile Live-Vorschau
    const wrapper = document.getElementById('canvasScrollWrapper');
    const card = document.getElementById('salonCard');
    const zoomHud = document.getElementById('streamplanZoomHud');
    if (wrapper && card) {
      let userZoom = 1;
      let baseScale = 1;
      let pinchStartDist = 0;
      let pinchStartZoom = 1;
      let lastTap = 0;
      let hudTimer = null;

      const showHud = (z) => {
        if (!zoomHud) return;
        zoomHud.textContent = `${Math.round(z * 100)}%`;
        zoomHud.classList.add('visible');
        clearTimeout(hudTimer);
        hudTimer = setTimeout(() => zoomHud.classList.remove('visible'), 1000);
      };

      const applyZoom = (z) => {
        userZoom = Math.max(1, Math.min(2.2, z));
        const m = card.style.transform.match(/scale\(([\d.]+)\)/);
        if (m) baseScale = parseFloat(m[1]) || baseScale;
        const finalScale = baseScale * userZoom;
        card.style.transform = `scale(${finalScale.toFixed(4)})`;
      };

      wrapper.addEventListener('touchstart', (e) => {
        if (!isMobileViewport()) return;
        if (e.touches.length === 2) {
          card.classList.add('is-pinching');
          pinchStartDist = Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
          );
          pinchStartZoom = userZoom;
        }
      }, { passive: true });

      wrapper.addEventListener('touchmove', (e) => {
        if (!isMobileViewport() || e.touches.length !== 2 || pinchStartDist <= 0) return;
        const d = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        applyZoom(pinchStartZoom * (d / pinchStartDist));
        showHud(userZoom);
      }, { passive: true });

      wrapper.addEventListener('touchend', (e) => {
        card.classList.remove('is-pinching');
        if (e.touches.length < 2) pinchStartDist = 0;
        if (e.touches.length === 0 && e.changedTouches.length === 1 && isMobileViewport()) {
          if (e.target.closest('[contenteditable="true"]')) return;
          const now = Date.now();
          if (now - lastTap < 300) {
            triggerHaptic(8);
            applyZoom(userZoom > 1.05 ? 1 : 1.45);
            showHud(userZoom);
            lastTap = 0;
          } else {
            lastTap = now;
          }
        }
      });
    }

    // 3) Interactive Swipe-Down-to-Dismiss on Mobile Bottom Sheet Modals
    [
      { overlayId: 'captionModal', closeFn: () => { document.getElementById('captionModal')?.classList.remove('active'); syncHigModalBodyClass(); } },
      { overlayId: 'twitchConfigModal', closeFn: closeTwitchConfigModal },
      { overlayId: 'gameSearchModal', closeFn: closeGameSearchModal }
    ].forEach(({ overlayId, closeFn }) => {
      const overlay = document.getElementById(overlayId);
      const cardEl = overlay?.querySelector('.caption-modal-card');
      if (!overlay || !cardEl) return;
      let startY = null;
      let deltaY = 0;
      cardEl.addEventListener('touchstart', (e) => {
        if (!isMobileViewport() || e.target.closest('input, textarea, select, button, .game-results-grid')) {
          startY = null;
          return;
        }
        startY = e.touches[0]?.clientY ?? null;
        deltaY = 0;
        cardEl.style.transition = 'none';
      }, { passive: true });
      cardEl.addEventListener('touchmove', (e) => {
        if (startY === null || !e.touches[0]) return;
        deltaY = Math.max(0, e.touches[0].clientY - startY);
        if (deltaY > 4) cardEl.style.transform = `translateY(${deltaY}px)`;
      }, { passive: true });
      cardEl.addEventListener('touchend', () => {
        if (startY === null) return;
        cardEl.style.transition = '';
        if (deltaY > 90) {
          triggerHaptic(10);
          closeFn();
        }
        cardEl.style.transform = '';
        startY = null;
        deltaY = 0;
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.getElementById('captionModal')?.classList.remove('active');
        closeTwitchConfigModal();
        closeGameSearchModal();
        syncHigModalBodyClass();
      }
    });
  }

  function updateResLabel() {
    const lbl = document.getElementById('previewResLabel');
    if (!lbl) return;
    const map = {
      story: '1080 × 1920 px (Instagram Story & TikTok 9:16)',
      feed: '1080 × 1350 px (Instagram Feed 4:5)',
      banner: '1920 × 1080 px (Twitter & Discord 16:9)',
      square: '1080 × 1080 px (Quadrat 1:1)'
    };
    lbl.textContent = map[state.activeFormat] || '1080 × 1920 px';
  }

  function setInputValue(id, val) {
    const el = document.getElementById(id);
    if (el) el.value = val;
  }

  function setTextContent(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  }

  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(msg, type = 'info') {
    const wrapper = document.getElementById('toastWrapper');
    if (!wrapper) return;
    const toast = document.createElement('div');
    toast.className = 'toast ' + type;
    const icon = type === 'success' ? 'fa-check' : (type === 'error' ? 'fa-triangle-exclamation' : 'fa-bell');
    toast.innerHTML = `<i class="fa-solid ${icon}"></i> <span>${escapeHtml(msg)}</span>`;
    wrapper.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      setTimeout(() => toast.remove(), 300);
    }, 2800);
  }

  // ==========================================
  // INITIALIZATION
  // ==========================================
  function init() {
    const hadSavedPlan = loadSavedState();
    syncUIFromState();
    renderDaysSidebar();
    renderCardDays();
    setupEventListeners();
    setupHigMobileGestures();
    syncResponsiveViewport();
    syncAllHigThumbs();
    updateCounterBadge();
    initGoldDust();
    syncInitialSavedStateToCloud(hadSavedPlan);
  }

  init();

});
