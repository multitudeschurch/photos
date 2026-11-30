// Everything you need to edit for your event lives here.
window.UPLOAD_CONFIG = {
  MINISTRY_NAME: 'Multitudes for Christ Global Harvest Ministry',
  EVENT_NAME: '29th Church Anniversary',
  EVENT_THEME: 'Kingdom Partnership',
  EVENT_DATE_LABEL: 'December 5, 2026',
  VENUE: 'Bayambang Event Center',
  CLOSES_LABEL: 'December 19',

  // The Apps Script web app URL (ends in /exec). See README.md, step 3.
  ENDPOINT: 'https://script.google.com/macros/s/AKfycbz2tl5ZXX0SNW1H35y-mFXcenL9biHqEUIOSi_69LqaaJasOiuwWHXAtP2kKivuMyMd/exec',

  // Must match EVENT_TOKEN in apps-script/Code.gs.
  EVENT_TOKEN: 'anniv2026-JLCsEmMFq5Pt',

  // Must match PROMPTS in apps-script/Code.gs. Each becomes a subfolder in Drive.
  PROMPTS: [
    'Worship',
    'Selfie',
    'Group photo',
    'Preaching',
    'Kids',
    'Intermission Number',
    'Fellowship and food',
    'Behind the scenes',
  ],

  // Photos at or under this size are sent untouched (full quality).
  // Bigger ones are shrunk to MAX_EDGE pixels on the long side, JPEG quality 0.9.
  SEND_ORIGINAL_UNDER_BYTES: 8 * 1024 * 1024,
  MAX_EDGE: 4096,
  JPEG_QUALITY: 0.9,

  // Uploads running at once per phone. Keep low: Apps Script limits how many
  // requests it runs at the same time across all guests.
  PARALLEL: 2,
  MAX_ATTEMPTS: 6,

  // Used only when the page is opened on localhost (testing with tools/mock_server.py).
  LOCAL_ENDPOINT: '/mock-upload',
};
