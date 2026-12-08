# Harvest Plate 2.1 (Android)

Natural, seasonal, local food guide: profile-based daily needs, what's in season and cheap in your region,
nutrient finder, research notes with evidence grades, and starter diets adapted to your area.

## Build the APK — option A: Android Studio
1. Install Android Studio (free).
2. File > Open > choose this `HarvestPlate` folder. Let Gradle sync finish.
3. Plug in your phone (USB debugging on) and press Run, or use Build > Build APK(s).
   The APK appears in `app/build/outputs/apk/debug/app-debug.apk`.

## Build the APK — option B: GitHub (no Android Studio needed)
1. Create a new GitHub repository and upload everything in this folder (including the hidden `.github` folder).
2. Open the repository's **Actions** tab. The "Build APK" workflow runs automatically (or press "Run workflow").
3. When it finishes (about 5 minutes), download **HarvestPlate-apk** from the run page, unzip it,
   copy `app-debug.apk` to your phone and open it (allow "install unknown apps" when asked).

## What's new in 2.1
- **10 languages** (English default, Arabic, Chinese, French, Spanish, German, Japanese, Korean, Portuguese, Urdu) with right-to-left layout for Arabic and Urdu. Menus, labels and all food names are translated; long research notes are still English. Translations are drafts: have native speakers review `app/src/main/assets/i18n.js` before publishing.
- **104 foods**, including kinnow, jamun, lychee, shalgam, lauki, methi saag, aloo bukhara, shahtoot, jau, jowar, basmati, moong, maash, rajma, soybeans, sprouts, paneer, kefir, desi ghee, rohu, sesame/coconut/sunflower oil and kalonji. **Pakistan** is its own region with its own harvest months.
- **Photos built into the APK**: the GitHub build runs `scripts/bundle_offline_images.py`, which downloads one Wikimedia Commons photo per food (with author and licence), so photos work offline from the first launch. Download the **photo-check** artifact from each build to review every photo in one image (`photo-check.jpg`) and see where each came from (`photo-report.txt`). To change a photo, edit that food's article titles or search phrase in `scripts/photo_sources.json`.
- Balanced-plate graphic with food groups, variety score and missing groups; monthly harvest calendar; comparison presets with mirrored bars; nutrient of the day; recently explored; zinc, vitamin E and vitamin K; welcome screens; Android 12 launch screen and new icon; "Clear my data".

## What's new in 2.0
- Real food photos from Wikimedia Commons, saved on the phone after they first load, so they work offline afterwards. Me > Settings > "Photos for offline" downloads them all at once (use Wi-Fi). Each food page has "Wrong photo? Try another".
- 79 foods including spices & herbs, with local names (Urdu/Hindi + Arabic), pick/store/prep guides, "Pairs best with" food science, and similar or cheaper swaps.
- Explore: search in English or local names, filters, nutrient finder, side-by-side comparison of up to 3 foods.
- My Plate: log today's food, rings and bars against your needs, "Close my gaps", weekly streak and insight.
- Learn: daily 3-question quiz with streak, badges, myth-or-fact flip cards, food pairings, soak & sprout timers, diets, life stages, nutrient guide.
- Market list grouped by section with the Android share sheet; larger-text mode.

## How it works
- The app lives in `app/src/main/assets/`: `data.js` (foods and content), `i18n.js` (translations), `app.js` (logic), `index.html` (layout and styles), `foods/` (bundled photos, filled in by the build). Add foods in `data.js`.
- `MainActivity.kt` shows it full-screen, asks for approximate location (to choose your region and fetch live
  weather from Open-Meteo), and makes the back button close open screens first.
- Works offline; the internet is used for fonts, live weather and the first download of each photo.

## Publishing on Google Play
Create a release keystore (Build > Generate Signed Bundle/APK in Android Studio), build an `.aab`,
and upload it in the Google Play Console. You'll need a privacy policy stating that location is used
only on the phone to pick the food region and weather, and credit Wikimedia Commons photo authors (each photo's credit link opens its licence page).

Nutrition values: approximate, from USDA FoodData Central. Not medical advice.
