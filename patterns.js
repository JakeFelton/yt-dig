/**
 * YT Dig — Pattern Library
 * Source: "YouTube's Recycle Bin — Maps" community document
 *
 * Schema reference:
 *
 *   id          string            Unique identifier
 *   title       string            Human-readable name
 *   template    string            Search string; supports {date}, {year}, {time}, {num}, {num2}
 *   category    "new"|"old"|"pre2008"
 *   tags        string[]          For sidebar filtering
 *   sortBy      "uploadDate"|"viewCount"   Controls YouTube &sp= param
 *   beforeYear  number            Appends "Before:YYYY" to query
 *
 *   // Date options (when template uses {date} or {year})
 *   dateFormat  string  "YYYYMMDD" | "YYYY-MM-DD" | "YYYY MM DD" | "YYYY MM" |
 *                       "Month DD, YYYY" | "Month D, YYYY" | "Month YYYY" |
 *                       "DD Mth YYYY" | "YYMMDD" | "DDMMYYYY" etc.
 *   yearRange   [min, max]
 *
 *   // Number options (when template uses {num})
 *   numPad      number    zero-pad width (default 4)
 *   numMin      number    inclusive min (default 0)
 *   numMax      number    inclusive max (default 10^numPad - 1)
 *   numBase     number    10 or 16 (default 10)
 *
 *   // Secondary number (when template uses {num2})
 *   num2Pad / num2Min / num2Max / num2Base   same as above
 *
 *   description string   Optional note shown in pattern card
 */

window.PATTERNS = [

  // ══════════════════════════════════════════════════════════════════════════
  // MAP 1 — Brand-new videos with ~0 views
  // Sort by: Upload Date (mandatory)
  // ══════════════════════════════════════════════════════════════════════════

  // ── Filename prefixes (no variable) ──────────────────────────────────────

  { id: "m1-img-prefix", title: "IMG (prefix only)", template: "IMG",
    category: "new", sortBy: "uploadDate",
    tags: ["filename", "smartphone", "camera"],
    description: "Bare IMG prefix — catches any unedited photo/video filename." },

  { id: "m1-mvi-prefix", title: "MVI (prefix only)", template: "MVI",
    category: "new", sortBy: "uploadDate",
    tags: ["filename", "camera"],
    description: "Canon/generic camera video filename prefix." },

  { id: "m1-pxl-prefix", title: "PXL (prefix only)", template: "PXL",
    category: "new", sortBy: "uploadDate",
    tags: ["filename", "smartphone", "android"],
    description: "Google Pixel camera filename prefix." },

  { id: "m1-fullsizerender", title: "FullSizeRender", template: "FullSizeRender",
    category: "new", sortBy: "uploadDate",
    tags: ["filename", "smartphone", "ios"],
    description: "iCloud/iOS shared photo filename." },

  { id: "m1-rpreplay", title: "RPReplay", template: "RPReplay",
    category: "new", sortBy: "uploadDate",
    tags: ["filename", "screen-recorder", "ios"],
    description: "iOS screen recorder default filename." },

  { id: "m1-vts01", title: "VTS 01", template: "VTS 01",
    category: "new", sortBy: "uploadDate",
    tags: ["filename", "dvd"],
    description: "DVD rip default filename segment." },

  { id: "m1-dvr", title: "DVR", template: "DVR",
    category: "new", sortBy: "uploadDate",
    tags: ["filename", "game-capture"],
    description: "Generic DVR / game capture filename." },

  { id: "m1-vlcrecord", title: "VLC Record", template: "VLC Record",
    category: "new", sortBy: "uploadDate",
    tags: ["filename", "game-capture", "screen-recorder"],
    description: "VLC media player recording default title." },

  { id: "m1-robloxapp", title: "Robloxapp", template: "Robloxapp",
    category: "new", sortBy: "uploadDate",
    tags: ["filename", "game-capture"],
    description: "Roblox screen capture default filename." },

  { id: "m1-bmdjaaaf", title: "bmdjAAAF", template: "bmdjAAAF",
    category: "new", sortBy: "uploadDate",
    tags: ["filename"],
    description: "Misc camera/app auto-generated filename fragment." },

  { id: "m1-lv0", title: "Lv 0", template: "Lv 0",
    category: "new", sortBy: "uploadDate",
    tags: ["filename"],
    description: "Misc filename pattern." },

  { id: "m1-recording-gvo", title: "Recording gvo (Zoom)", template: "Recording gvo",
    category: "new", sortBy: "uploadDate",
    tags: ["filename", "zoom"],
    description: "Zoom cloud recording default filename fragment." },

  { id: "m1-videoplayback", title: "Videoplayback", template: "Videoplayback",
    category: "new", sortBy: "uploadDate",
    tags: ["filename"],
    description: "Downloaded/re-uploaded stream filename." },

  // ── File format searches ──────────────────────────────────────────────────

  { id: "m1-ext-mp4", title: '".MP4" (format)', template: '".MP4"',
    category: "new", sortBy: "uploadDate",
    tags: ["file-format"],
    description: "Exact-phrase search for .MP4 extension in title." },

  { id: "m1-ext-3gp", title: '".3gp" (format)', template: '".3gp"',
    category: "new", sortBy: "uploadDate",
    tags: ["file-format", "smartphone"],
    description: "Old mobile video format extension." },

  { id: "m1-ext-mov", title: '".MOV" (format)', template: '".MOV"',
    category: "new", sortBy: "uploadDate",
    tags: ["file-format", "camera"],
    description: "QuickTime / iOS video format extension." },

  { id: "m1-ext-avi", title: '".AVI" (format)', template: '".AVI"',
    category: "new", sortBy: "uploadDate",
    tags: ["file-format"] },

  { id: "m1-ext-wmv", title: '".WMV" (format)', template: '".WMV"',
    category: "new", sortBy: "uploadDate",
    tags: ["file-format"] },

  { id: "m1-ext-flac", title: '".FLAC" (format / copyright music)', template: '".FLAC"',
    category: "new", sortBy: "uploadDate",
    tags: ["file-format"],
    description: "Often catches copyright music uploads." },

  { id: "m1-ext-wav", title: '".WAV" (format / user music)', template: '".WAV"',
    category: "new", sortBy: "uploadDate",
    tags: ["file-format"],
    description: "Often user-created music." },

  { id: "m1-ext-3g2", title: '".3g2" (format)', template: '".3g2"',
    category: "new", sortBy: "uploadDate",
    tags: ["file-format", "smartphone"] },

  // ── App / editor titles ───────────────────────────────────────────────────

  { id: "m1-my-edited-video", title: '"My Edited Video"', template: '"My Edited Video"',
    category: "new", sortBy: "uploadDate",
    tags: ["phrase", "video-editor"] },

  { id: "m1-storage-emulated", title: "/Storage/Emulated/", template: "/Storage/Emulated/",
    category: "new", sortBy: "uploadDate",
    tags: ["filename", "android", "video-editor"],
    description: "Android internal storage path embedded in title by some editors." },

  { id: "m1-inshot-date", title: "InShot YYYYMMDD", template: "InShot {date}",
    category: "new", sortBy: "uploadDate",
    tags: ["filename", "video-editor", "smartphone"],
    dateFormat: "YYYYMMDD", yearRange: [2020, 2025] },

  { id: "m1-youcut-date", title: "YouCut YYYYMMDD", template: "YouCut {date}",
    category: "new", sortBy: "uploadDate",
    tags: ["filename", "video-editor", "smartphone"],
    dateFormat: "YYYYMMDD", yearRange: [2020, 2025] },

  { id: "m1-km-date", title: "KM YYYYMMDD (video editor)", template: "KM {date}",
    category: "new", sortBy: "uploadDate",
    tags: ["filename", "video-editor"],
    dateFormat: "YYYYMMDD", yearRange: [2021, 2025] },

  { id: "m1-my-movie-num", title: '"My Movie #"', template: '"My Movie {num}"',
    category: "new", sortBy: "uploadDate",
    tags: ["phrase", "video-editor"],
    numPad: 1, numMin: 1, numMax: 20 },

  { id: "m1-untitled-video", title: '"Untitled video"', template: '"Untitled video"',
    category: "new", sortBy: "uploadDate",
    tags: ["phrase", "video-editor"] },

  { id: "m1-untitled-clipchamp", title: '"Untitled Video Made with Clipchamp"', template: '"Untitled Video Made with Clipchamp"',
    category: "new", sortBy: "uploadDate",
    tags: ["phrase", "video-editor"] },

  { id: "m1-untitled-design", title: '"Untitled Design"', template: '"Untitled Design"',
    category: "new", sortBy: "uploadDate",
    tags: ["phrase", "video-editor"] },

  { id: "m1-sequence-01-1", title: '"Sequence 01 1"', template: '"Sequence 01 1"',
    category: "new", sortBy: "uploadDate",
    tags: ["phrase", "video-editor"] },

  { id: "m1-video-assignment", title: '"Video Assignment"', template: '"Video Assignment"',
    category: "new", sortBy: "uploadDate",
    tags: ["phrase"],
    description: "School project uploads." },

  { id: "m1-bandicam", title: '"Bandicam"', template: '"Bandicam"',
    category: "new", sortBy: "uploadDate",
    tags: ["phrase", "screen-recorder", "game-capture"] },

  { id: "m1-javaw", title: '"Javaw" (Minecraft)', template: '"Javaw"',
    category: "new", sortBy: "uploadDate",
    tags: ["phrase", "game-capture"],
    description: "Minecraft Java Edition screen capture." },

  { id: "m1-copy-of-copy", title: '"Copy of Copy of"', template: '"Copy of Copy of"',
    category: "new", sortBy: "uploadDate",
    tags: ["phrase"] },

  { id: "m1-video-output", title: '"Video Output"', template: '"Video Output"',
    category: "new", sortBy: "uploadDate",
    tags: ["phrase", "smartphone"] },

  { id: "m1-portrait-nanny", title: '"Portrait Video Nanny Canon"', template: '"Portrait Video Nanny Canon"',
    category: "new", sortBy: "uploadDate",
    tags: ["phrase", "video-editor", "nsfw"] },

  { id: "m1-oculus-vrshell", title: '"Com Oculus Vrshell"', template: '"Com Oculus Vrshell"',
    category: "new", sortBy: "uploadDate",
    tags: ["phrase", "vr"] },

  { id: "m1-oculus-metacam", title: '"Com Oculus Metacam"', template: '"Com Oculus Metacam"',
    category: "new", sortBy: "uploadDate",
    tags: ["phrase", "vr"] },

  { id: "m1-injected", title: '"Injected" (360 video)', template: '"Injected"',
    category: "new", sortBy: "uploadDate",
    tags: ["phrase", "360-video"],
    description: "Filter by 360 Video on YouTube for best results." },

  { id: "m1-microsoftteams", title: '"MicrosoftTeams Video"', template: '"MicrosoftTeams Video"',
    category: "new", sortBy: "uploadDate",
    tags: ["phrase", "screen-recorder"] },

  // ── Date variable patterns ────────────────────────────────────────────────

  { id: "m1-date-compact", title: "YYYYMMDD (compact date)", template: "{date}",
    category: "new", sortBy: "uploadDate",
    tags: ["filename", "date-based"],
    dateFormat: "YYYYMMDD", yearRange: [2020, 2025] },

  { id: "m1-win-date", title: "WIN YYYYMMDD (webcam)", template: "WIN {date}",
    category: "new", sortBy: "uploadDate",
    tags: ["filename", "webcam"],
    dateFormat: "YYYYMMDD", yearRange: [2020, 2025] },

  { id: "m1-capture-date", title: "Capture YYYYMMDD (webcam)", template: "Capture {date}",
    category: "new", sortBy: "uploadDate",
    tags: ["filename", "webcam"],
    dateFormat: "YYYYMMDD", yearRange: [2020, 2025] },

  { id: "m1-vid-date", title: "VID YYYYMMDD", template: "VID {date}",
    category: "new", sortBy: "uploadDate",
    tags: ["filename", "smartphone", "android"],
    dateFormat: "YYYYMMDD", yearRange: [2020, 2025] },

  { id: "m1-video-date", title: '"Video YYYYMMDD"', template: '"Video {date}"',
    category: "new", sortBy: "uploadDate",
    tags: ["filename", "date-based"],
    dateFormat: "YYYYMMDD", yearRange: [2020, 2025] },

  { id: "m1-desktop-date", title: "Desktop YYYY MM DD (game capture)", template: "Desktop {date}",
    category: "new", sortBy: "uploadDate",
    tags: ["filename", "game-capture", "screen-recorder"],
    dateFormat: "YYYY MM DD", yearRange: [2020, 2025] },

  { id: "m1-whatsapp-year", title: "WhatsApp Video YYYY", template: "WhatsApp Video {year}",
    category: "new", sortBy: "uploadDate",
    tags: ["filename", "smartphone"],
    yearRange: [2020, 2025] },


  // ══════════════════════════════════════════════════════════════════════════
  // MAP 2 — Old & forgotten videos with ~0 views
  // Sort by: View Count (optional)
  // Search tool: Before:YYYY in query
  // ══════════════════════════════════════════════════════════════════════════

  // ── Camera filename patterns (0000–9999 range) ────────────────────────────

  { id: "m2-img", title: "IMG XXXX", template: "IMG {num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera", "smartphone"],
    numPad: 4, numMin: 0, numMax: 9999 },

  { id: "m2-mvi", title: "MVI XXXX (camera)", template: "MVI {num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 4, numMin: 0, numMax: 9999 },

  { id: "m2-mov", title: "MOV XXXX (camera)", template: "MOV {num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera", "ios"],
    numPad: 4, numMin: 0, numMax: 9999 },

  { id: "m2-100", title: "100 XXXX (camera)", template: "100 {num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 4, numMin: 0, numMax: 9999 },

  { id: "m2-sam", title: "SAM XXXX (Samsung)", template: "SAM {num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera", "smartphone"],
    numPad: 4, numMin: 0, numMax: 9999 },

  { id: "m2-dsc", title: "DSC XXXX (Nikon/Sony)", template: "DSC {num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera", "dslr"],
    numPad: 4, numMin: 0, numMax: 9999 },

  { id: "m2-sdv", title: "SDV XXXX (Sony camcorder)", template: "SDV {num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camcorder"],
    numPad: 4, numMin: 0, numMax: 9999 },

  { id: "m2-dscf", title: "DSCFXXXX (Fujifilm)", template: "DSCF{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera", "dslr"],
    numPad: 4, numMin: 0, numMax: 9999 },

  { id: "m2-dscn", title: "DSCNXXXX (Nikon)", template: "DSCN{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera", "dslr"],
    numPad: 4, numMin: 0, numMax: 9999 },

  { id: "m2-pict", title: "PICTXXXX (camera)", template: "PICT{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 4, numMin: 0, numMax: 9999 },

  { id: "m2-maq0", title: "MAQ0XXXX (camera)", template: "MAQ0{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 4, numMin: 0, numMax: 9999 },

  { id: "m2-file", title: "FILEXXXX (dashcam)", template: "FILE{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "dashcam"],
    numPad: 4, numMin: 0, numMax: 9999 },

  { id: "m2-m2u0", title: "M2U0XXXX (camcorder)", template: "M2U0{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camcorder"],
    numPad: 4, numMin: 0, numMax: 9999 },

  { id: "m2-mah0", title: "MAH0XXXX (camera)", template: "MAH0{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 4, numMin: 0, numMax: 9999 },

  { id: "m2-cimg", title: "CIMGXXXX (camera)", template: "CIMG{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 4, numMin: 0, numMax: 9999 },

  { id: "m2-imgp", title: "IMGPXXXX (camera)", template: "IMGP{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 4, numMin: 0, numMax: 9999 },

  { id: "m2-video4", title: "VideoXXXX (camera)", template: "Video{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 4, numMin: 0, numMax: 9999 },

  { id: "m2-mov0", title: "MOV0XXXX (camera)", template: "MOV0{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 4, numMin: 0, numMax: 9999 },

  { id: "m2-m4h0", title: "M4H0XXXX (camera)", template: "M4H0{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 4, numMin: 0, numMax: 9999 },

  { id: "m2-m4v0", title: "M4V0XXXX (camera)", template: "M4V0{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 4, numMin: 0, numMax: 9999 },

  { id: "m2-sdc1", title: "SDC1XXXX (camera)", template: "SDC1{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 4, numMin: 0, numMax: 9999 },

  { id: "m2-sany", title: "SANYXXXX (camera)", template: "SANY{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 4, numMin: 0, numMax: 9999 },

  { id: "m2-hpim", title: "HPIMXXXX (camera)", template: "HPIM{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 4, numMin: 0, numMax: 9999 },

  { id: "m2-gedc", title: "GEDCXXXX (camera)", template: "GEDC{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 4, numMin: 0, numMax: 9999 },

  { id: "m2-xxxx-mp4", title: "XXXX.mp4", template: "{num}.mp4",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "file-format"],
    numPad: 4, numMin: 0, numMax: 9999 },

  { id: "m2-movi", title: "MOVIXXXX (drone/dashcam)", template: "MOVI{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "drone", "dashcam"],
    numPad: 4, numMin: 0, numMax: 1050 },

  { id: "m2-svm-a", title: "SVM AXXXX (camera)", template: "SVM A{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 4, numMin: 0, numMax: 1000 },

  { id: "m2-kvid", title: "KVIDXXXX (camera)", template: "KVID{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 4, numMin: 0, numMax: 1000 },

  { id: "m2-p100", title: "P100XXXX (camera)", template: "P100{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 4, numMin: 0, numMax: 1999 },

  { id: "m2-rec", title: "REC XXXX (drone/dashcam)", template: "REC {num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "drone", "dashcam"],
    numPad: 4, numMin: 0, numMax: 1000 },

  // ── GoPro ─────────────────────────────────────────────────────────────────

  { id: "m2-gopr", title: "GOPRXXXX (GoPro)", template: "GOPR{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "action-cam"],
    numPad: 4, numMin: 0, numMax: 9999 },

  { id: "m2-gp01", title: "GP01XXXX (GoPro)", template: "GP01{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "action-cam"],
    numPad: 4, numMin: 0, numMax: 9999 },

  { id: "m2-gx01", title: "GX01XXXX (GoPro)", template: "GX01{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "action-cam"],
    numPad: 4, numMin: 0, numMax: 9999 },

  { id: "m2-gh01", title: "GH01XXXX (GoPro)", template: "GH01{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "action-cam"],
    numPad: 4, numMin: 0, numMax: 9999 },

  { id: "m2-g01000", title: "G01000XX (GoPro)", template: "G01000{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "action-cam"],
    numPad: 2, numMin: 10, numMax: 99 },

  // ── Drone ─────────────────────────────────────────────────────────────────

  { id: "m2-dji", title: "DJI XXXX (drone)", template: "DJI {num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "drone"],
    numPad: 4, numMin: 0, numMax: 2000 },

  { id: "m2-max-0xxx", title: "MAX 0XXX (DJI drone)", template: "MAX 0{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "drone"],
    numPad: 3, numMin: 1, numMax: 150 },

  { id: "m2-caddx", title: "CADDX0000XX (FPV drone)", template: "CADDX0000{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "drone"],
    numPad: 2, numMin: 1, numMax: 50 },

  // ── Action cams ───────────────────────────────────────────────────────────

  { id: "m2-amba", title: "AMBAXXXX (action cam)", template: "AMBA{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "action-cam"],
    numPad: 4, numMin: 1, numMax: 5000 },

  { id: "m2-ydxj", title: "YDXJXXXX (action cam)", template: "YDXJ{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "action-cam"],
    numPad: 4, numMin: 1, numMax: 2000 },

  { id: "m2-acxs0", title: "ACXS0XXX (action cam)", template: "ACXS0{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "action-cam"],
    numPad: 3, numMin: 1, numMax: 100 },

  { id: "m2-actp0", title: "ACTP0XXX (action cam)", template: "ACTP0{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "action-cam"],
    numPad: 3, numMin: 1, numMax: 400 },

  { id: "m2-loop0", title: "LOOP0XXX (action cam)", template: "LOOP0{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "action-cam"],
    numPad: 3, numMin: 1, numMax: 100 },

  { id: "m2-00xxxxa", title: "00XXXXA (action cam)", template: "00{num}A",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "action-cam"],
    numPad: 4, numMin: 1, numMax: 2000 },

  { id: "m2-fhd", title: "FHDXXXX (action cam)", template: "FHD{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "action-cam"],
    numPad: 4, numMin: 1, numMax: 1000 },

  // ── Camera (mid-range numbers) ────────────────────────────────────────────

  { id: "m2-hdv", title: "HDV XXXX (camera)", template: "HDV {num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera", "camcorder"],
    numPad: 4, numMin: 1, numMax: 5000 },

  { id: "m2-dsci", title: "DSCIXXXX (camera)", template: "DSCI{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 4, numMin: 1, numMax: 4000 },

  { id: "m2-snv3", title: "SNV3XXXX (camera)", template: "SNV3{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 4, numMin: 1, numMax: 3000 },

  { id: "m2-movxxxxa", title: "MOVXXXXA (camera)", template: "MOV{num}A",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 4, numMin: 0, numMax: 3000 },

  { id: "m2-zi6", title: "Zi6 XXXX (camera)", template: "Zi6 {num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 4, numMin: 1, numMax: 2000 },

  { id: "m2-clip", title: "ClipXXXX", template: "Clip{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 4, numMin: 0, numMax: 2000 },

  { id: "m2-0xxxmts", title: "0XXXX.MTS (camera)", template: "0{num}.MTS",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camcorder"],
    numPad: 4, numMin: 0, numMax: 2000 },

  { id: "m2-ssp", title: "SSPXXXXX (camera)", template: "SSP{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 5, numMin: 1, numMax: 2000 },

  { id: "m2-imag", title: "IMAGXXXX (camera)", template: "IMAG{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera", "smartphone"],
    numPad: 4, numMin: 0, numMax: 2000 },

  { id: "m2-cxxxx", title: "CXXXX (camera)", template: "C{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 4, numMin: 0, numMax: 2000 },

  { id: "m2-sunp", title: "SUNPXXXX (camera)", template: "SUNP{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 4, numMin: 0, numMax: 1500 },

  { id: "m2-pc10", title: "PC10XXXX (camera)", template: "PC10{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 4, numMin: 1, numMax: 1050 },

  { id: "m2-ptdc", title: "PTDCXXXX (camera)", template: "PTDC{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 4, numMin: 0, numMax: 1000 },

  { id: "m2-vclp", title: "VCLPXXXX (camera)", template: "VCLP{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 4, numMin: 1, numMax: 1000 },

  { id: "m2-vid0", title: "VID0XXXX (camera)", template: "VID0{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera", "smartphone"],
    numPad: 4, numMin: 0, numMax: 5000 },

  { id: "m2-dsc0", title: "DSC 0XXXX (camera)", template: "DSC 0{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera", "dslr"],
    numPad: 4, numMin: 0, numMax: 5000 },

  { id: "m2-cam0", title: "CAM0XXXX (camera)", template: "CAM0{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 4, numMin: 0, numMax: 5000 },

  { id: "m2-vidео-ru", title: "ВидеоXXXX (Russian camera)", template: "Видео{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera", "localized"],
    numPad: 4, numMin: 0, numMax: 1000,
    description: "Russian-language camera filename." },

  // ── Camera (small ranges, 3-digit numbers) ────────────────────────────────

  { id: "m2-picture", title: "Picture XXX (phone)", template: "Picture {num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "smartphone"],
    numPad: 3, numMin: 1, numMax: 1220 },

  { id: "m2-moto0", title: "Moto_0XXX (Motorola)", template: "Moto_0{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "smartphone"],
    numPad: 3, numMin: 0, numMax: 999 },

  { id: "m2-web0", title: "WEB_0XXX (camera)", template: "WEB_0{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 3, numMin: 1, numMax: 999 },

  { id: "m2-im000", title: "im000XXX (camera)", template: "im000{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 3, numMin: 1, numMax: 899 },

  { id: "m2-zoom0", title: "ZOOM0XXX (camera)", template: "ZOOM0{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 3, numMin: 1, numMax: 800 },

  { id: "m2-sva0", title: "SV A0XXX (camera)", template: "SV A0{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 3, numMin: 1, numMax: 600 },

  { id: "m2-gedv0", title: "GEDV0XXX (camera)", template: "GEDV0{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 3, numMin: 1, numMax: 500 },

  { id: "m2-im000b", title: "IM000XXX (trail cam)", template: "IM000{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "trail-cam"],
    numPad: 3, numMin: 0, numMax: 400 },

  { id: "m2-mav0", title: "MAV 0XXX (Japan camera)", template: "MAV 0{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera", "localized"],
    numPad: 3, numMin: 0, numMax: 399 },

  { id: "m2-movie0", title: "MOVIE 0XXX (camera)", template: "MOVIE 0{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 3, numMin: 0, numMax: 300 },

  { id: "m2-anmr0", title: "ANMR0XXX (camera)", template: "ANMR0{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 3, numMin: 0, numMax: 300 },

  { id: "m2-snimek", title: "Snímek XXX (Czech camera)", template: "Snímek {num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera", "localized"],
    numPad: 3, numMin: 1, numMax: 300,
    description: "Czech-language camera filename (\"Snapshot\")." },

  { id: "m2-digi0", title: "DIGI0XXX (camera)", template: "DIGI0{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 3, numMin: 1, numMax: 300 },

  { id: "m2-asf0", title: "ASF 0XXX (camera)", template: "ASF 0{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 3, numMin: 1, numMax: 300 },

  { id: "m2-ionx0", title: "IONX0XXX (camera)", template: "IONX0{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 3, numMin: 1, numMax: 250 },

  { id: "m2-vico0", title: "VICO0XXX (dashcam)", template: "VICO0{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "dashcam"],
    numPad: 3, numMin: 1, numMax: 250 },

  { id: "m2-prms0", title: "PRMS0XXX (trail cam)", template: "PRMS0{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "trail-cam"],
    numPad: 3, numMin: 1, numMax: 200 },

  { id: "m2-smov0", title: "SMOV0XXX (camera)", template: "SMOV0{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 3, numMin: 1, numMax: 200 },

  { id: "m2-rca0", title: "RCA 0XXX (camera)", template: "RCA 0{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera", "camcorder"],
    numPad: 3, numMin: 1, numMax: 200 },

  { id: "m2-mova0", title: "MOVA0XXX (camera)", template: "MOVA0{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 3, numMin: 1, numMax: 200 },

  { id: "m2-wideo", title: "WideoXXX (camera)", template: "Wideo{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 3, numMin: 0, numMax: 199 },

  { id: "m2-mdgc0", title: "MDGC0XXX (trail cam)", template: "MDGC0{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "trail-cam"],
    numPad: 3, numMin: 1, numMax: 150 },

  { id: "m2-pcdv0", title: "PCDV0XXX (camera)", template: "PCDV0{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 3, numMin: 1, numMax: 150 },

  { id: "m2-hd00", title: "HD0 0XXX (camera)", template: "HD0 0{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 3, numMin: 0, numMax: 120 },

  { id: "m2-hunt0", title: "HUNT0XXX (trail cam)", template: "HUNT0{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "trail-cam"],
    numPad: 3, numMin: 1, numMax: 100 },

  { id: "m2-smdc0", title: "SMDC0XXX (camera)", template: "SMDC0{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 3, numMin: 1, numMax: 100 },

  { id: "m2-mvcv", title: "MVC XXXV (camera)", template: "MVC {num}V",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 3, numMin: 1, numMax: 100 },

  { id: "m2-arcsoft", title: "ArcSoft VideoXXX", template: "ArcSoft Video{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "video-editor"],
    numPad: 3, numMin: 1, numMax: 249 },

  { id: "m2-zoom0b", title: "ZOE 00XX (HTC camera)", template: "ZOE 00{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "smartphone"],
    numPad: 2, numMin: 1, numMax: 50 },

  { id: "m2-ma0", title: "MA0 00XX (Japan camera)", template: "MA0 00{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera", "localized"],
    numPad: 2, numMin: 0, numMax: 99 },

  { id: "m2-mmf00", title: "MMF00XX (camera)", template: "MMF00{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 2, numMin: 0, numMax: 99 },

  // ── Dual-variable patterns ────────────────────────────────────────────────

  { id: "m2-p1xx0xxx", title: "P1XX0XXX (Panasonic)", template: "P1{num2}0{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 3, numMin: 1, numMax: 999,
    num2Pad: 2, num2Min: 1, num2Max: 35,
    description: "Panasonic camera folder/file numbering." },

  { id: "m2-paxx0xxx", title: "PAXX0XXX (camera)", template: "PA{num2}0{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 3, numMin: 1, numMax: 499,
    num2Pad: 2, num2Min: 0, num2Max: 30 },

  { id: "m2-pbxx0xxx", title: "PBXX0XXX (camera)", template: "PB{num2}0{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 3, numMin: 1, numMax: 499,
    num2Pad: 2, num2Min: 0, num2Max: 30 },

  { id: "m2-vxx0xxx", title: "VXX0XXX (camera)", template: "V{num2}0{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 3, numMin: 101, numMax: 300,
    num2Pad: 2, num2Min: 0, num2Max: 50 },

  { id: "m2-pcxx00xx", title: "PCXX00XX (camera)", template: "PC{num2}00{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 2, numMin: 1, numMax: 99,
    num2Pad: 2, num2Min: 0, num2Max: 30 },

  // ── Nintendo / Phone oddities ─────────────────────────────────────────────

  { id: "m2-hni", title: "HNI 0XXX (Nintendo DS)", template: "HNI 0{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "game-capture"],
    numPad: 3, numMin: 0, numMax: 100,
    description: "Nintendo DS camera app filename." },

  { id: "m2-wa0", title: "WA0XXX (misc)", template: "WA0{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename"],
    numPad: 3, numMin: 0, numMax: 999 },

  // ── Hex / alphanumeric patterns ───────────────────────────────────────────

  { id: "m2-mol0-hex", title: "MOL0XX (hex, camera)", template: "MOL0{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 2, numBase: 16, numMin: 0, numMax: 255,
    description: "MOL0AA–MOL0FF hex variant." },

  { id: "m2-mol0-dec", title: "MOL0XX (decimal, camera)", template: "MOL0{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "camera"],
    numPad: 2, numMin: 0, numMax: 99 },

  { id: "m2-4xxx-hex", title: "4XXX (Samsung hex filename)", template: "4{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "smartphone"],
    numPad: 3, numBase: 16, numMin: 0, numMax: 4095,
    description: "Samsung phone DCIM filename. Example: 4A2F" },

  { id: "m2-trim-4xxx", title: "Trim 4XXX (Samsung)", template: "Trim 4{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "smartphone"],
    numPad: 3, numBase: 16, numMin: 0, numMax: 4095 },

  { id: "m2-copy-4xxx", title: "Copy 4XXX (Samsung)", template: "Copy 4{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "smartphone"],
    numPad: 3, numBase: 16, numMin: 0, numMax: 4095 },

  { id: "m2-video-4xxx", title: "Video 4XXX (Samsung)", template: "Video 4{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "smartphone"],
    numPad: 3, numBase: 16, numMin: 0, numMax: 4095 },

  // ── DVD patterns ──────────────────────────────────────────────────────────

  { id: "m2-vts-xxx-1", title: "VTS XXX 1 (DVD)", template: "VTS {num} 1",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "dvd"],
    numPad: 3, numMin: 0, numMax: 999 },

  { id: "m2-vts-01-xxx", title: "VTS 01 XXX (DVD)", template: "VTS 01 {num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "dvd"],
    numPad: 3, numMin: 0, numMax: 999 },

  { id: "m2-avseq", title: "AVSEQXX (VCD/DVD)", template: "AVSEQ{num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "dvd"],
    numPad: 2, numMin: 0, numMax: 99 },

  { id: "m2-avseq-dat", title: "AVSEQXX.DAT (VCD)", template: "AVSEQ{num}.DAT",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "dvd"],
    numPad: 2, numMin: 0, numMax: 99 },

  { id: "m2-music0x-dat", title: "MUSIC0X.DAT (karaoke DVD)", template: "MUSIC0{num}.DAT",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "dvd"],
    numPad: 1, numMin: 1, numMax: 9,
    description: "Karaoke DVD data track filename." },

  { id: "m2-video-ts-vob", title: '"Video_ts.vob" (DVD)', template: '"Video_ts.vob"',
    category: "old", sortBy: "viewCount",
    tags: ["filename", "dvd"] },

  { id: "m2-vob-ext", title: '".VOB" (DVD)', template: '".VOB"',
    category: "old", sortBy: "viewCount",
    tags: ["file-format", "dvd"] },

  // ── Time of day ───────────────────────────────────────────────────────────

  { id: "m2-hhmmss", title: '"HHMMSS" (time of day)', template: "{time}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "date-based"],
    description: "Random HHMMSS time string — a common auto-filename format." },

  // ── Video editor titles ───────────────────────────────────────────────────

  { id: "m2-my-slideshow-video", title: '"My Slideshow Video"', template: '"My Slideshow Video"',
    category: "old", sortBy: "viewCount",
    tags: ["phrase", "video-editor"] },

  { id: "m2-my-slideshow", title: '"My Slideshow"', template: '"My Slideshow"',
    category: "old", sortBy: "viewCount",
    tags: ["phrase", "video-editor"] },

  { id: "m2-my-slideshow-xx", title: '"My Slideshow XX"', template: '"My Slideshow {num}"',
    category: "old", sortBy: "viewCount",
    tags: ["phrase", "video-editor"],
    numPad: 2, numMin: 0, numMax: 99 },

  { id: "m2-my-stupeflix", title: '"My Stupeflix Video"', template: '"My Stupeflix Video"',
    category: "old", sortBy: "viewCount",
    tags: ["phrase", "video-editor"] },

  { id: "m2-my-stupeflix-num", title: '"My Stupeflix Video XXXX"', template: '"My Stupeflix Video {num}"',
    category: "old", sortBy: "viewCount",
    tags: ["phrase", "video-editor"],
    numPad: 4, numMin: 0, numMax: 1050 },

  { id: "m2-my-videolicious", title: '"My Videolicious Video"', template: '"My Videolicious Video"',
    category: "old", sortBy: "viewCount",
    tags: ["phrase", "video-editor"] },

  { id: "m2-my-ezvid", title: '"My Ezvid Video"', template: '"My Ezvid Video"',
    category: "old", sortBy: "viewCount",
    tags: ["phrase", "screen-recorder", "video-editor"] },

  { id: "m2-sequence-xxx", title: '"Sequence XXX" (video editor)', template: '"Sequence {num}"',
    category: "old", sortBy: "viewCount",
    tags: ["phrase", "video-editor"],
    numPad: 3, numMin: 1, numMax: 200 },

  { id: "m2-sequence-xx-x", title: '"Sequence XX X" (editor)', template: '"Sequence {num2} {num}"',
    category: "old", sortBy: "viewCount",
    tags: ["phrase", "video-editor"],
    numPad: 1, numMin: 1, numMax: 3,
    num2Pad: 2, num2Min: 1, num2Max: 99 },

  { id: "m2-my-project", title: '"My Project X"', template: '"My Project {num}"',
    category: "old", sortBy: "viewCount",
    tags: ["phrase", "video-editor"],
    numPad: 1, numMin: 0, numMax: 50 },

  { id: "m2-youtube-slideshow-creator", title: '"I created this video with the YouTube Slideshow Creator"',
    template: '"I created this video with the YouTube Slideshow Creator"',
    category: "old", sortBy: "viewCount",
    tags: ["phrase", "video-editor"] },

  { id: "m2-youtube-video-editor", title: '"I created this video with the YouTube Video Editor"',
    template: '"I created this video with the YouTube Video Editor"',
    category: "old", sortBy: "viewCount",
    tags: ["phrase", "video-editor"] },

  { id: "m2-my-stop-motion", title: '"My stop motion movie"', template: '"My stop motion movie"',
    category: "old", sortBy: "viewCount",
    tags: ["phrase", "video-editor"] },

  { id: "m2-stop-motion-avi", title: '"Stop motion.avi"', template: '"Stop motion.avi"',
    category: "old", sortBy: "viewCount",
    tags: ["filename", "video-editor"] },

  { id: "m2-moviemakeronline", title: '"Moviemakeronline com"', template: '"Moviemakeronline com"',
    category: "old", sortBy: "viewCount",
    tags: ["phrase", "video-editor"] },

  { id: "m2-myvideo-convert", title: '"myvideo convert2video com"', template: '"myvideo convert2video com"',
    category: "old", sortBy: "viewCount",
    tags: ["phrase", "video-editor"] },

  { id: "m2-myvideo-imageto", title: '"Myvideo imagetovideo com"', template: '"Myvideo imagetovideo com"',
    category: "old", sortBy: "viewCount",
    tags: ["phrase", "video-editor"] },

  { id: "m2-filmato0", title: '"Filmato 0XXX" (Italian)', template: '"Filmato 0{num}"',
    category: "old", sortBy: "viewCount",
    tags: ["phrase", "video-editor", "localized"],
    numPad: 3, numMin: 1, numMax: 120,
    description: "Italian video editor default title (\"Film clip\")." },

  { id: "m2-il-mio-filmato", title: '"Il mio filmato X" (Italian)', template: '"Il mio filmato {num}"',
    category: "old", sortBy: "viewCount",
    tags: ["phrase", "video-editor", "localized"],
    numPad: 1, numMin: 1, numMax: 100,
    description: "Italian \"My film clip X\"." },

  { id: "m2-kazam", title: '"Kazam Screencast 000XX"', template: '"Kazam Screencast 000{num}"',
    category: "old", sortBy: "viewCount",
    tags: ["phrase", "screen-recorder"],
    numPad: 2, numMin: 1, numMax: 50 },

  { id: "m2-0001-0xxx", title: '"0001 0XXX" (Blender 3D)', template: '"0001 0{num}"',
    category: "old", sortBy: "viewCount",
    tags: ["phrase", "video-editor"],
    numPad: 3, numMin: 19, numMax: 500,
    description: "Blender render output sequence naming." },

  { id: "m2-videoplayback-xxx", title: "Videoplayback XXX", template: "Videoplayback {num}",
    category: "old", sortBy: "viewCount",
    tags: ["filename"],
    numPad: 3, numMin: 1, numMax: 500 },

  { id: "m2-xiaoying", title: '"XiaoYing video"', template: '"XiaoYing video"',
    category: "old", sortBy: "viewCount",
    tags: ["phrase", "video-editor", "smartphone"] },

  { id: "m2-dvgrab", title: '"Dvgrab" (DV capture)', template: '"Dvgrab"',
    category: "old", sortBy: "viewCount",
    tags: ["phrase", "camcorder"] },

  // ── Screen recorder titles ────────────────────────────────────────────────

  { id: "m2-screen-recording-date", title: "Screen Recording YYYY MM DD", template: "Screen Recording {date}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "screen-recorder", "smartphone"],
    dateFormat: "YYYY MM DD", yearRange: [2012, 2023] },

  { id: "m2-bandicam-date", title: "Bandicam YYYY MM DD", template: "Bandicam {date}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "screen-recorder", "game-capture"],
    dateFormat: "YYYY MM DD", yearRange: [2010, 2023] },

  { id: "m2-scr-date", title: "SCR YYYYMMDD (screen recorder)", template: "SCR {date}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "screen-recorder", "smartphone"],
    dateFormat: "YYYYMMDD", yearRange: [2014, 2018] },

  { id: "m2-simplescreenrecorder", title: "Simplescreenrecorder YYYY MM DD", template: "Simplescreenrecorder {date}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "screen-recorder"],
    dateFormat: "YYYY MM DD", yearRange: [2023, 2025] },

  { id: "m2-xrecorder-compact", title: "XRecorder YYYYMMDD", template: "XRecorder {date}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "screen-recorder", "smartphone"],
    dateFormat: "YYYYMMDD", yearRange: [2024, 2026] },

  { id: "m2-xrecorder-ddmm", title: "XRecorder DDMMYYYY", template: "XRecorder {date}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "screen-recorder", "smartphone"],
    dateFormat: "DDMMYYYY", yearRange: [2021, 2024] },

  // ── Game capture titles ───────────────────────────────────────────────────

  { id: "m2-desktop-date", title: "Desktop YYYY MM DD (game capture)", template: "Desktop {date}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "game-capture", "screen-recorder"],
    dateFormat: "YYYY MM DD", yearRange: [2010, 2022] },

  { id: "m2-javaw-date", title: "Javaw YYYY MM DD (Minecraft)", template: "Javaw {date}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "game-capture"],
    dateFormat: "YYYY MM DD", yearRange: [2009, 2023] },

  { id: "m2-chrome-date", title: "Chrome YYYY MM DD (screen recorder)", template: "Chrome {date}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "screen-recorder"],
    dateFormat: "YYYY MM DD", yearRange: [2010, 2023] },

  { id: "m2-iw3mp-date", title: "Iw3mp YYYYMMDD (COD 4)", template: "Iw3mp {date}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "game-capture"],
    dateFormat: "YYYYMMDD", yearRange: [2008, 2020] },

  { id: "m2-codwawmp-date", title: "CODWAWMP YYYY MM DD (COD WAW)", template: "CODWAWMP {date}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "game-capture"],
    dateFormat: "YYYY MM DD", yearRange: [2008, 2023] },

  { id: "m2-hl2-date", title: "Hl2 YYYY MM DD (Half-Life)", template: "Hl2 {date}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "game-capture"],
    dateFormat: "YYYY MM DD", yearRange: [2008, 2023] },

  { id: "m2-gta5-date", title: "Grand Theft Auto 5 YYYY MM DD", template: "Grand Theft Auto 5 {date}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "game-capture"],
    dateFormat: "YYYY MM DD", yearRange: [2013, 2023] },

  { id: "m2-720p-yymmdd", title: "720p YYMMDD (GoAnimate/Vyond)", template: "720p {date}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "video-editor"],
    dateFormat: "YYMMDD", yearRange: [2023, 2025] },

  // ── Webcam titles ─────────────────────────────────────────────────────────

  { id: "m2-webcam-date", title: "Webcam YYYYMMDD", template: "Webcam {date}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "webcam"],
    dateFormat: "YYYYMMDD", yearRange: [2007, 2010] },

  { id: "m2-webcam-recorded-video", title: "Webcam Recorded Video - Month D, YYYY", template: "Webcam Recorded Video - {date}",
    category: "old", sortBy: "viewCount",
    tags: ["phrase", "webcam"],
    dateFormat: "Month D, YYYY", yearRange: [2008, 2010] },

  { id: "m2-webcam-video-month", title: "Webcam video Month D, YYYY", template: "Webcam video {date}",
    category: "old", sortBy: "viewCount",
    tags: ["phrase", "webcam"],
    dateFormat: "Month D, YYYY", yearRange: [2010, 2012] },

  { id: "m2-webcam-video-from", title: "Webcam video from Month D, YYYY", template: "Webcam video from {date}",
    category: "old", sortBy: "viewCount",
    tags: ["phrase", "webcam"],
    dateFormat: "Month D, YYYY", yearRange: [2011, 2016] },

  { id: "m2-quickcapture", title: '"QuickCapture Video - Month D, YYYY"', template: '"QuickCapture Video - {date}"',
    category: "old", sortBy: "viewCount",
    tags: ["phrase", "webcam"],
    dateFormat: "Month D, YYYY", yearRange: [2007, 2013] },

  // ── Misc app / date patterns ──────────────────────────────────────────────

  { id: "m2-date-compact", title: "YYYYMMDD (old era)", template: "{date}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "date-based"],
    dateFormat: "YYYYMMDD", yearRange: [2008, 2018] },

  { id: "m2-win-date", title: "WIN YYYYMMDD (>2013)", template: "WIN {date}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "webcam"],
    dateFormat: "YYYYMMDD", yearRange: [2013, 2022] },

  { id: "m2-vid-date", title: "VID YYYYMMDD (>2008)", template: "VID {date}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "smartphone", "android"],
    dateFormat: "YYYYMMDD", yearRange: [2008, 2019] },

  { id: "m2-capture-date", title: "Capture YYYYMMDD (>2008)", template: "Capture {date}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "webcam"],
    dateFormat: "YYYYMMDD", yearRange: [2008, 2019] },

  { id: "m2-inshot-date", title: "InShot YYYYMMDD (>2016)", template: "InShot {date}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "video-editor", "smartphone"],
    dateFormat: "YYYYMMDD", yearRange: [2016, 2022] },

  { id: "m2-pxl-date", title: "PXL YYYYMMDD (Pixel, >2020)", template: "PXL {date}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "smartphone", "android"],
    dateFormat: "YYYYMMDD", yearRange: [2020, 2024] },

  { id: "m2-aud-date", title: "AUD-YYYYMMDD (>2017)", template: "AUD-{date}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "smartphone"],
    dateFormat: "YYYYMMDD", yearRange: [2017, 2023] },

  { id: "m2-wp-date", title: "WP YYYYMMDD (>2011)", template: "WP {date}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "date-based"],
    dateFormat: "YYYYMMDD", yearRange: [2011, 2019] },

  { id: "m2-video-date", title: '"Video YYYYMMDD" (>2012)', template: '"Video {date}"',
    category: "old", sortBy: "viewCount",
    tags: ["filename", "date-based"],
    dateFormat: "YYYYMMDD", yearRange: [2012, 2020] },

  { id: "m2-youcut-date", title: "YouCut YYYYMMDD (>2018)", template: "YouCut {date}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "video-editor"],
    dateFormat: "YYYYMMDD", yearRange: [2018, 2023] },

  { id: "m2-km-date", title: "Km YYYYMMDD (>2021)", template: "Km {date}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "video-editor"],
    dateFormat: "YYYYMMDD", yearRange: [2021, 2024] },

  { id: "m2-whatsapp-date", title: "WhatsApp Video YYYY MM DD (>2015)", template: "WhatsApp Video {date}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "smartphone"],
    dateFormat: "YYYY MM DD", yearRange: [2015, 2023] },

  { id: "m2-wa-vid-date", title: "WA VID YYYYMMDD (>2018)", template: "WA VID {date}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "smartphone"],
    dateFormat: "YYYYMMDD", yearRange: [2018, 2023] },

  { id: "m2-kakaotalk-date", title: "KakaoTalk Video YYYY MM (>2012)", template: "KakaoTalk Video {date}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "smartphone", "localized"],
    dateFormat: "YYYY MM", yearRange: [2012, 2020] },

  { id: "m2-gmt-date", title: "GMTYYYYMMDD (Zoom)", template: "GMT{date}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "zoom"],
    dateFormat: "YYYYMMDD", yearRange: [2015, 2023] },

  { id: "m2-month-dd-yyyy", title: '"Month DD, YYYY" (phone)', template: '"{date}"',
    category: "old", sortBy: "viewCount",
    tags: ["phrase", "smartphone", "date-based"],
    dateFormat: "Month DD, YYYY", yearRange: [2008, 2016] },

  { id: "m2-flipagram-date", title: "Flipagram Month YYYY (2013–2019)", template: "Flipagram {date}",
    category: "old", sortBy: "viewCount",
    tags: ["filename", "video-editor", "smartphone"],
    dateFormat: "Month YYYY", yearRange: [2013, 2019] },

  { id: "m2-ar-drone", title: '"AR.Drone 2.0 Video: YYYY"', template: '"AR.Drone 2.0 Video: {year}"',
    category: "old", sortBy: "viewCount",
    tags: ["phrase", "drone"],
    yearRange: [2015, 2021] },

  { id: "m2-project-pdt", title: '"Project of DD Mth YYYY PDT"', template: '"Project of {date} PDT"',
    category: "old", sortBy: "viewCount",
    tags: ["phrase", "video-editor"],
    dateFormat: "DD Mth YYYY", yearRange: [2011, 2011] },

  // ── Phone / generic phrases ───────────────────────────────────────────────

  { id: "m2-sent-blackberry", title: '"Sent from my blackberry smartphone"',
    template: '"Sent from my blackberry smartphone"',
    category: "old", sortBy: "viewCount",
    tags: ["phrase", "smartphone"] },

  { id: "m2-android-phone", title: '"This video was uploaded from an Android phone"',
    template: '"This video was uploaded from an Android phone"',
    category: "old", sortBy: "viewCount",
    tags: ["phrase", "smartphone", "android"] },

  { id: "m2-tweetcaster", title: '"Video from Tweetcaster"', template: '"Video from Tweetcaster"',
    category: "old", sortBy: "viewCount",
    tags: ["phrase", "smartphone"] },

  { id: "m2-sprint-picturemail", title: '"Sprint PictureMail"', template: '"Sprint PictureMail"',
    category: "old", sortBy: "viewCount",
    tags: ["phrase", "smartphone"] },

  { id: "m2-kopiya-video", title: '"копия видео" (Russian copy)', template: '"копия видео"',
    category: "old", sortBy: "viewCount",
    tags: ["phrase", "localized"],
    description: "Russian: \"copy of video\"" },

  { id: "m2-kopiya-video2", title: '"копия видео Копия видео" (Russian)', template: '"копия видео Копия видео"',
    category: "old", sortBy: "viewCount",
    tags: ["phrase", "localized"],
    description: "Double-copy Russian filename." },

  { id: "m2-test-upload", title: '"Test upload"', template: '"Test upload"',
    category: "old", sortBy: "viewCount",
    tags: ["phrase"] },

  { id: "m2-temp-video-share", title: '"Temp video for share" (drone)', template: '"Temp video for share"',
    category: "old", sortBy: "viewCount",
    tags: ["phrase", "drone"] },

  { id: "m2-axon-body", title: '"Axon Body * Video" (body cam)', template: '"Axon Body * Video"',
    category: "old", sortBy: "viewCount",
    tags: ["phrase"],
    description: "Police body camera footage." },

  { id: "m2-axon-flex", title: '"Axon Flex Video" (body cam)', template: '"Axon Flex Video"',
    category: "old", sortBy: "viewCount",
    tags: ["phrase"] },

  // ── NSFW / adult content ──────────────────────────────────────────────────

  { id: "m2-240p-400k", title: "240p 400k (filter: Playlist)", template: "240p 400k",
    category: "old", sortBy: "viewCount",
    tags: ["phrase", "nsfw"],
    description: "Filter by Playlist on YouTube." },

  { id: "m2-480p-600k", title: "480p 600k (filter: Playlist)", template: "480p 600k",
    category: "old", sortBy: "viewCount",
    tags: ["phrase", "nsfw"] },

  { id: "m2-480p-2000k", title: "480p 2000k (filter: Playlist)", template: "480p 2000k",
    category: "old", sortBy: "viewCount",
    tags: ["phrase", "nsfw"] },

  { id: "m2-720p-1500k", title: "720p 1500k (filter: Playlist)", template: "720p 1500k",
    category: "old", sortBy: "viewCount",
    tags: ["phrase", "nsfw"] },

  { id: "m2-720p-4000k", title: "720p 4000k (filter: Playlist)", template: "720p 4000k",
    category: "old", sortBy: "viewCount",
    tags: ["phrase", "nsfw"] },

  { id: "m2-clips4sale", title: "Clips4Sale (filter: Playlist)", template: "Clips4Sale",
    category: "old", sortBy: "viewCount",
    tags: ["phrase", "nsfw"] },


  // ══════════════════════════════════════════════════════════════════════════
  // MAP 3 — Low-view videos from 2006–2008
  // Sort by: View Count (optional)
  // Search tool: Before:2008
  // ══════════════════════════════════════════════════════════════════════════

  { id: "m3-picture-mail", title: '"You have new picture mail! (video)"',
    template: '"You have new picture mail! (video)"',
    category: "pre2008", sortBy: "viewCount", beforeYear: 2008,
    tags: ["phrase", "smartphone"],
    description: "Early mobile MMS video share phrase." },

  { id: "m3-media1-3gp", title: '"Media1.3gp"', template: '"Media1.3gp"',
    category: "pre2008", sortBy: "viewCount", beforeYear: 2008,
    tags: ["filename", "smartphone", "file-format"] },

  { id: "m3-media1-3g2", title: '"Media1.3g2"', template: '"Media1.3g2"',
    category: "pre2008", sortBy: "viewCount", beforeYear: 2008,
    tags: ["filename", "smartphone", "file-format"] },

  { id: "m3-video-3g2", title: '"Video.3g2"', template: '"Video.3g2"',
    category: "pre2008", sortBy: "viewCount", beforeYear: 2008,
    tags: ["filename", "smartphone", "file-format"] },

  { id: "m3-new-multimedia-message", title: '"New Multimedia Message"',
    template: '"New Multimedia Message"',
    category: "pre2008", sortBy: "viewCount", beforeYear: 2008,
    tags: ["phrase", "smartphone"] },

  { id: "m3-multimedia-message", title: '"Multimedia Message"', template: '"Multimedia Message"',
    category: "pre2008", sortBy: "viewCount", beforeYear: 2008,
    tags: ["phrase", "smartphone"] },

  { id: "m3-video-from-my-phone", title: '"Video from my phone"', template: '"Video from my phone"',
    category: "pre2008", sortBy: "viewCount", beforeYear: 2008,
    tags: ["phrase", "smartphone"] },

  { id: "m3-video-uploaded-mobile", title: '"Video uploaded from my mobile phone"',
    template: '"Video uploaded from my mobile phone"',
    category: "pre2008", sortBy: "viewCount", beforeYear: 2008,
    tags: ["phrase", "smartphone"] },

  { id: "m3-video-van-mijn", title: '"Video van Mijn telefoon" (Dutch)',
    template: '"Video van Mijn telefoon"',
    category: "pre2008", sortBy: "viewCount", beforeYear: 2008,
    tags: ["phrase", "smartphone", "localized"],
    description: "Dutch: \"Video from my phone\"" },

  { id: "m3-video0xx", title: "Video0XX (early camera)", template: "Video0{num}",
    category: "pre2008", sortBy: "viewCount", beforeYear: 2008,
    tags: ["filename", "camera", "camcorder"],
    numPad: 2, numMin: 0, numMax: 10 },

  { id: "m3-vid0xx", title: "Vid0XX (early camera)", template: "Vid0{num}",
    category: "pre2008", sortBy: "viewCount", beforeYear: 2008,
    tags: ["filename", "camera"],
    numPad: 2, numMin: 0, numMax: 10 },

  { id: "m3-mov000xx", title: "MOV000XX (early camera)", template: "MOV000{num}",
    category: "pre2008", sortBy: "viewCount", beforeYear: 2008,
    tags: ["filename", "camera"],
    numPad: 2, numMin: 0, numMax: 10 },

  { id: "m3-for-date", title: '"For Month DD, YYYY" (phone)',
    template: '"For {date}"',
    category: "pre2008", sortBy: "viewCount", beforeYear: 2008,
    tags: ["phrase", "smartphone", "date-based"],
    dateFormat: "Month DD, YYYY", yearRange: [2004, 2008],
    description: "Example: \"For December 02, 2007\"" },

  { id: "m3-recorded-flip-camcorder", title: '"Recorded on … using a Flip Video Camcorder"',
    template: '"Recorded on {date} using a Flip Video Camcorder"',
    category: "pre2008", sortBy: "viewCount", beforeYear: 2009,
    tags: ["phrase", "camcorder"],
    dateFormat: "Month DD, YYYY", yearRange: [2006, 2009] },

  { id: "m3-recorded-flip-camera", title: '"Recorded on … using a Flip Video Camera"',
    template: '"Recorded on {date} using a Flip Video Camera"',
    category: "pre2008", sortBy: "viewCount", beforeYear: 2009,
    tags: ["phrase", "camcorder"],
    dateFormat: "Month DD, YYYY", yearRange: [2006, 2009] },

  { id: "m3-created-flipshare", title: '"Created on … using FlipShare"',
    template: '"Created on {date} using FlipShare"',
    category: "pre2008", sortBy: "viewCount", beforeYear: 2009,
    tags: ["phrase", "camcorder"],
    dateFormat: "Month DD, YYYY", yearRange: [2006, 2009] },

];
