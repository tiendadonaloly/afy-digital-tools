const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

(async () => {
  const root = process.cwd();
  const svg = path.join(root, 'icons/icon.svg');
  const master = await sharp(svg, { density: 384 }).resize(512, 512, { fit: 'contain' }).png().toBuffer();
  const playDir = path.join(root, 'play-store');
  fs.mkdirSync(playDir, { recursive: true });
  await fs.promises.writeFile(path.join(playDir, 'icon-512.png'), master);

  const res = path.join(root, 'android/app/src/main/res');
  // Capacitor ships a higher-priority vector foreground with the Android robot. Remove it so the AFY PNG is selected.
  const legacyForegrounds = [
    path.join(res, 'drawable-anydpi-v24', 'ic_launcher_foreground.xml'),
    path.join(res, 'drawable', 'ic_launcher_foreground.xml')
  ];
  for (const legacy of legacyForegrounds) await fs.promises.rm(legacy, { force: true });
  const densities = { mdpi: 48, hdpi: 72, xhdpi: 96, xxhdpi: 144, xxxhdpi: 192 };
  for (const [density, size] of Object.entries(densities)) {
    const dir = path.join(res, 'mipmap-' + density);
    fs.mkdirSync(dir, { recursive: true });
    const png = await sharp(master).resize(size, size).png().toBuffer();
    await fs.promises.writeFile(path.join(dir, 'ic_launcher.png'), png);
    await fs.promises.writeFile(path.join(dir, 'ic_launcher_round.png'), png);
  }

  const drawable = path.join(res, 'drawable-nodpi');
  fs.mkdirSync(drawable, { recursive: true });
  const foreground = await sharp(master).resize(350, 350, { fit: 'contain' })
    .extend({ top: 81, bottom: 81, left: 81, right: 81, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png().toBuffer();
  await fs.promises.writeFile(path.join(drawable, 'afy_launcher_foreground.png'), foreground);

  const anydpi = path.join(res, 'mipmap-anydpi-v26');
  fs.mkdirSync(anydpi, { recursive: true });
  const adaptive = `<?xml version="1.0" encoding="utf-8"?>\n<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">\n    <background android:drawable="@color/afy_icon_background"/>\n    <foreground android:drawable="@drawable/afy_launcher_foreground"/>\n</adaptive-icon>\n`
  await fs.promises.writeFile(path.join(anydpi, 'ic_launcher.xml'), adaptive);
  await fs.promises.writeFile(path.join(anydpi, 'ic_launcher_round.xml'), adaptive);
  const values = path.join(res, 'values');
  fs.mkdirSync(values, { recursive: true });
  await fs.promises.writeFile(path.join(values, 'afy_icon_colors.xml'), `<?xml version="1.0" encoding="utf-8"?>\n<resources><color name="afy_icon_background">#080B09</color></resources>\n`)
  console.log('AFY icons generated: Android launcher densities + adaptive icon + Play Store 512x512.');
})().catch(err => { console.error(err); process.exit(1); });

// Re-run icon generation verification for the current Android build.

// Rebuild trigger: verify launcher icon resource selection.

// Use a unique AFY foreground resource name to prevent Android selecting Capacitor's legacy robot vector.

// Trigger the corrected AFY launcher icon build.

// Rebuild with corrected AFY adaptive icon XML.
