/**
 * Developer Mobile Apps Catalog - 100% Verified iOS & Android Apps
 * Developer: Muhammad Hassan
 */
const APPS_DATA = [
  {
    id: "whistleboard-tactics-board",
    title: "Whistleboard: Tactics Board",
    category: "Productivity",
    platforms: ["android"],
    badge: "Coaching",
    iconUrl: "https://play-lh.googleusercontent.com/pcsb/AEecphZcBWwiv-nyffy_F6p-JGT30YKs1OxlQdYkixaaKGrundrkViIuclledBIspuTeyhzQFZLhZ5yBT4e-DMaQAjT54ZEFOL-0=s512",
    shortDesc: "Tactics board for soccer and basketball coaches: draw and animate plays, then share them with the team.",
    iosUrl: null,
    androidUrl: "https://play.google.com/store/apps/details?id=com.hassanawan.whistleboard"
  },
  {
    id: "job-hours-tracker-timesheet",
    title: "Job Hours Tracker & Timesheet",
    category: "Productivity",
    platforms: ["android"],
    badge: "Trades",
    iconUrl: "https://play-lh.googleusercontent.com/pcsb/AEecpharC53BLS6g4KTl7-PqyXKHakwAgO8Z59UOMbH6ugY7pFiZfRqzsoNop0ufMNwDR6maQvn5ncZ_wcvzSAW6J27rCrKtxlNm=s512",
    shortDesc: "Job time tracking, timesheets and invoice PDFs, so tradespeople get paid for every hour on site.",
    iosUrl: null,
    androidUrl: "https://play.google.com/store/apps/details?id=com.hassanawan.jobhours"
  },
  {
    id: "double-out-darts-scorer",
    title: "Double Out: Darts Scorer",
    category: "Games",
    platforms: ["android"],
    badge: "Darts",
    iconUrl: "https://play-lh.googleusercontent.com/pcsb/AEecphadG1eZSt55LijmCzk0WQWTdSG5X_jAKa_lihQuaHSyf_EPFexNQhRGbORkOQZvRkUBP-qjm8oPR1_uGYgoLzjINeGZYAk=s512",
    shortDesc: "Fast darts scorer for 501, 301 and 701 with checkouts, averages and solo practice.",
    iosUrl: null,
    androidUrl: "https://play.google.com/store/apps/details?id=com.hassanawan.dartsscorer"
  },
  {
    id: "six-pips-game-night-scores",
    title: "Six Pips: Game Night Scores",
    category: "Games",
    platforms: ["android"],
    badge: "Game night",
    iconUrl: "https://play-lh.googleusercontent.com/pcsb/AEecphadqw9bP6qKRvgEK0oypelBjooCSyZ15Qa9002XXkUHViBOX8YH6xXhtSdYX8N3p7LpVO0QZptfef_hrSzPIKDBz4zNEw=s512",
    shortDesc: "Yatzy and Farkle score sheets, plus a scorer for any card or dice game night.",
    iosUrl: null,
    androidUrl: "https://play.google.com/store/apps/details?id=com.hassanawan.sixpips"
  },
  {
    id: "horse-care-records-reminders",
    title: "Horse Care Records & Reminders",
    category: "Agriculture",
    platforms: ["android"],
    badge: "Livestock",
    iconUrl: "https://play-lh.googleusercontent.com/UV4lDF1UGUo040jGPibp5zomCf_y8_AnuADObKK5gjf4cIvlmD9zrT85Dh5vyJRE00IKDcTluw41hyWG7Epz=s512",
    shortDesc: "Farrier, vet, worming and vaccine reminders, plus a treatment journal for horses.",
    iosUrl: null,
    androidUrl: "https://play.google.com/store/apps/details?id=com.hassanawan.horsecare"
  },
  {
    id: "litter-whelping-log-for-dogs",
    title: "Litter & Whelping Log for Dogs",
    category: "Agriculture",
    platforms: ["android"],
    badge: "Livestock",
    iconUrl: "https://play-lh.googleusercontent.com/EVxtvWMZjpZk0UmPPF6CeA9Qka2YgVM5ou1WcNDN8OxlerBmiTWBml0-sdsmM1pTmE0tOMXtUaHk39vCwjUF2A=s512",
    shortDesc: "Puppy weight chart, whelping log and litter tracker for dog breeders.",
    iosUrl: null,
    androidUrl: "https://play.google.com/store/apps/details?id=com.hassanawan.whelpingtracker"
  },
  {
    id: "spray-log-book-farm-records",
    title: "Spray Log Book: Farm Records",
    category: "Agriculture",
    platforms: ["android"],
    badge: "Farming",
    iconUrl: "https://play-lh.googleusercontent.com/whn0Ckb3yS90ul1gXOGCyfGEJzdGTpKCnfp9Jz1l0l26nzriYr9oCL8yJ_VwOd-5ed8hJvUQHaea4JSuELnV1R8=s512",
    shortDesc: "Spray records with field maps, GPS tracks, weather and an inspector-ready PDF.",
    iosUrl: null,
    androidUrl: "https://play.google.com/store/apps/details?id=com.hassanawan.spraylog"
  },
  {
    id: "site-survey-inspection-forms",
    title: "Site Survey: Inspection Forms",
    category: "Productivity",
    platforms: ["android"],
    badge: "Field work",
    iconUrl: "https://play-lh.googleusercontent.com/Ox9OJA6hKAuJb21eFQrVDLNDjF9INPm6_LD0XgxlwbANJxaOIV7IyagTKn3LpJ2K8rJZR1qVBVB9_jeWi9Egfw=s512",
    shortDesc: "Site inspections with plan pins, GPS entries and PDF reports for crews.",
    iosUrl: null,
    androidUrl: "https://play.google.com/store/apps/details?id=com.hassanawan.sitesurvey"
  },
  {
    id: "parkhaus-basel-navigation",
    title: "Parkhaus Basel Navigation",
    category: "Travel",
    platforms: ["ios"],
    badge: "Transit",
    iconUrl: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/d3/c6/6c/d3c66c1c-841f-39d6-c1e3-31d0157b385e/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
    shortDesc: "Live map of free spots in every public parking garage in Basel, from the city's open data feed, with navigation.",
    iosUrl: "https://apps.apple.com/us/app/parkhaus-basel/id6805064755",
    androidUrl: null
  },
  {
    id: "green-log-weight-calculator",
    title: "Green Log Weight Calculator",
    category: "Utilities",
    platforms: ["ios"],
    badge: "Utilities",
    iconUrl: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/2d/8e/4f/2d8e4fc3-a432-7340-8905-63c2009e749c/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
    shortDesc: "Calculates wood log green weight, volume, and density for forestry, logging operations, and timber transport.",
    iosUrl: "https://apps.apple.com/us/app/green-log-weight-calculator/id6799477004",
    androidUrl: null
  },
  {
    id: "fence-material-cost-estimator",
    title: "Fence Material Cost Estimator",
    category: "Utilities",
    platforms: ["ios", "android"],
    badge: "Utilities",
    iconUrl: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/47/59/08/4759086f-ce99-0f8e-585c-d5b9126cbe87/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
    shortDesc: "Accurately estimate perimeter fencing posts, rails, pickets, concrete bags, and project material cost.",
    iosUrl: "https://apps.apple.com/us/app/fence-material-cost-estimator/id6797888988",
    androidUrl: "https://play.google.com/store/apps/details?id=com.hassanawan.fenceestimator"
  },
  {
    id: "chicken-egg-tracker-logging",
    title: "Chicken Egg Tracker Logging",
    category: "Agriculture",
    platforms: ["ios", "android"],
    badge: "Farming",
    iconUrl: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/96/78/7b/96787bbc-7f9f-d03c-ea80-c53aa7d4050a/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
    shortDesc: "Daily egg production logger, flock expense tracker, feed management, and customer egg sales analytics.",
    iosUrl: "https://apps.apple.com/us/app/chicken-egg-tracker-logging/id6748435024",
    androidUrl: "https://play.google.com/store/apps/details?id=fi.hassan.chickenfarm"
  },
  {
    id: "rabbitry-farm-log-management",
    title: "Rabbitry Farm log management",
    category: "Agriculture",
    platforms: ["ios", "android"],
    badge: "Livestock",
    iconUrl: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/43/28/60/4328605d-12e7-e854-56c6-a439e00bfe06/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    shortDesc: "Complete pedigree, mating calendar, kindling due dates, litter weights, and health logs for rabbit breeders.",
    iosUrl: "https://apps.apple.com/us/app/rabbitry-farm-log-management/id1455790674",
    androidUrl: "https://play.google.com/store/apps/details?id=fi.hassan.rabbitry"
  },
  {
    id: "crop-sowing-calendar-gardening",
    title: "Crop Sowing Calendar Gardening",
    category: "Agriculture",
    platforms: ["ios", "android"],
    badge: "Gardening",
    iconUrl: "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/0f/d2/e6/0fd2e6e4-0ac0-a33a-cdb2-45d7ea902541/AppIcon-0-0-1x_U007emarketing-0-0-0-7-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/512x512bb.jpg",
    shortDesc: "Seasonal planting schedules, seed germination calendars, frost dates, and companion planting guides.",
    iosUrl: "https://apps.apple.com/us/app/crop-sowing-calendar-gardening/id1602986587",
    androidUrl: "https://play.google.com/store/apps/details?id=com.farmingmobileapps.moist"
  },
  {
    id: "farming-livestock-breeding",
    title: "Farming & Livestock Breeding",
    category: "Agriculture",
    platforms: ["ios", "android"],
    badge: "Livestock",
    iconUrl: "https://is1-ssl.mzstatic.com/image/thumb/Purple114/v4/f9/ac/64/f9ac643b-2016-058e-5dc4-812e9dd2e8d0/AppIcon-1x_U007emarketing-0-7-0-0-85-220.png/512x512bb.jpg",
    shortDesc: "Multi-species gestation period calculator, breeding calendars, and expected birthing date estimates.",
    iosUrl: "https://apps.apple.com/us/app/farming-livestock-breeding/id1542586081",
    androidUrl: "https://play.google.com/store/apps/details?id=fi.farming.breedingcalculator.breedingcalculator"
  },
  {
    id: "smart-garden-plants-tracker",
    title: "Smart Garden Plants Tracker",
    category: "Agriculture",
    platforms: ["ios", "android"],
    badge: "Gardening",
    iconUrl: "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/b9/70/7c/b9707c65-dc29-e832-63af-47c9143a5583/AppIcon-1x_U007emarketing-0-7-0-85-220.png/512x512bb.jpg",
    shortDesc: "Watering schedule manager, plant care reminders, fertilization logs, and growth photo journal.",
    iosUrl: "https://apps.apple.com/us/app/smart-garden-plants-tracker/id1504667311",
    androidUrl: "https://play.google.com/store/apps/details?id=fi.hassan.smartgarden"
  },
  {
    id: "livestock-pet-gestation",
    title: "Livestock Pet Gestation",
    category: "Agriculture",
    platforms: ["ios"],
    badge: "Livestock",
    iconUrl: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/03/38/54/03385494-3b31-f22e-dae2-bbd5bf22dde2/AppIcon-0-0-1x_U007emarketing-0-11-0-85-220.png/512x512bb.jpg",
    shortDesc: "Gestation timeline tracker and expected delivery date calculator for livestock and domestic animals.",
    iosUrl: "https://apps.apple.com/us/app/livestock-pet-gestation/id6443408410",
    androidUrl: null
  },
  {
    id: "finland-station-timetable-live",
    title: "Finland Station Timetable Live",
    category: "Travel",
    platforms: ["ios", "android"],
    badge: "Transit",
    iconUrl: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/2f/24/0f/2f240f79-5385-adb7-d1a4-325b79e3a261/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/512x512bb.jpg",
    shortDesc: "Live Finnish railway station departure boards, VR commuter trains, platform changes, and delay alerts.",
    iosUrl: "https://apps.apple.com/us/app/finland-station-timetable-live/id1253010983",
    androidUrl: "https://play.google.com/store/apps/details?id=fi.hassan.hslnewsapp"
  },
  {
    id: "finland-traffic-road-signs",
    title: "Finland Traffic Road Signs",
    category: "Education",
    platforms: ["ios", "android"],
    badge: "Driving",
    iconUrl: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/ad/0c/ee/ad0cee48-5dfa-d471-e05d-882709311bbb/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
    shortDesc: "Complete official Finnish road signs catalog, driving theory test questions, and interactive quizzes.",
    iosUrl: "https://apps.apple.com/us/app/finland-traffic-road-signs/id1582452030",
    androidUrl: "https://play.google.com/store/apps/details?id=fi.hassan.roadsigns"
  },
  {
    id: "strecken-und-fahrplan-schweiz",
    title: "Strecken und Fahrplan Schweiz",
    category: "Travel",
    platforms: ["ios", "android"],
    badge: "Transit",
    iconUrl: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/24/78/07/2478077c-c830-989c-60bc-51709cd38ca0/AppIcon-0-0-1x_U007epad-0-1-0-85-220.png/512x512bb.jpg",
    shortDesc: "Interactive Swiss public transit map, stop finder, train and bus timetables across Switzerland.",
    iosUrl: "https://apps.apple.com/us/app/strecken-und-fahrplan-schweiz/id1271140647",
    androidUrl: "https://play.google.com/store/apps/details?id=sbb.hassan.fi.stopmap"
  },
  {
    id: "progressive-overload-training",
    title: "Progressive Overload Training",
    category: "Health & Fitness",
    platforms: ["ios"],
    badge: "Fitness",
    iconUrl: "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/47/f0/e7/47f0e76e-67b1-d2ef-bea5-aa80bc1afbc9/AppIcon-0-1x_U007epad-0-85-220-0.png/512x512bb.jpg",
    shortDesc: "Log resistance training workouts, track micro-progression, RPE, volume loads, and strength gains.",
    iosUrl: "https://apps.apple.com/us/app/progressive-overload-training/id6460368757",
    androidUrl: null
  },
  {
    id: "project-manager-track-activity",
    title: "Project Manager Track Activity",
    category: "Productivity",
    platforms: ["ios"],
    badge: "Productivity",
    iconUrl: "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/2c/ed/44/2ced4484-2e52-2fd8-1627-ed491b2c962f/AppIcon-1x_U007epad-0-sRGB-85-220-0.png/512x512bb.jpg",
    shortDesc: "Streamlined project milestone tracking, task prioritization, deadlines, and activity progress logs.",
    iosUrl: "https://apps.apple.com/us/app/project-manager-track-activity/id6473555171",
    androidUrl: null
  },
  {
    id: "ladestationen-fur-elektroautos",
    title: "Ladestationen für Elektroautos",
    category: "Travel",
    platforms: ["ios"],
    badge: "EV Mobility",
    iconUrl: "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/6e/78/eb/6e78eb89-1822-0830-4111-a40e018c6e40/AppIcon-0-0-1x_U007emarketing-0-7-0-85-220.png/512x512bb.jpg",
    shortDesc: "Electric vehicle charging stations locator, plug types (CCS, Type 2, CHAdeMO), and charging speed filters.",
    iosUrl: "https://apps.apple.com/us/app/ladestationen-f%C3%BCr-elektroautos/id1642160783",
    androidUrl: null
  },
  {
    id: "city-bikes-near-me-and-alerts",
    title: "City Bikes Near Me and Alerts",
    category: "Travel",
    platforms: ["ios"],
    badge: "Urban",
    iconUrl: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/12/74/85/1274855f-90e4-7945-7862-094c3675f243/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    shortDesc: "Locate municipal bike sharing stations, view available bikes and empty return docks in real-time.",
    iosUrl: "https://apps.apple.com/us/app/city-bikes-near-me-and-alerts/id1607758804",
    androidUrl: null
  },
  {
    id: "city-bikes-app-rental-stations",
    title: "City Bikes App - Rental Citi bicycle stations",
    category: "Travel",
    platforms: ["ios"],
    badge: "Urban",
    iconUrl: "https://is1-ssl.mzstatic.com/image/thumb/Purple122/v4/ea/d1/12/ead1128c-d26a-45b0-3fb1-0a68cadaefad/mzl.pmjzsxtu.png/512x512bb.jpg",
    shortDesc: "Station maps and bike availability monitoring for municipal bike share networks worldwide.",
    iosUrl: "https://apps.apple.com/us/app/city-bikes-app-rental-citi-bicycle-stations/id1249312002",
    androidUrl: null
  },
  {
    id: "daily-tasbeeh-quran-tracker",
    title: "Daily Tasbeeh & Quran Tracker",
    category: "Lifestyle",
    platforms: ["ios", "android"],
    badge: "Lifestyle",
    iconUrl: "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/44/b5/88/44b588ef-c779-b705-2043-05f1dbc8668a/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
    shortDesc: "Digital tasbeeh counter, daily dhikr goals, haptic feedback, Quran reading progress, and prayer habit logs.",
    iosUrl: "https://apps.apple.com/us/app/daily-tasbeeh-quran-tracker/id1295856521",
    androidUrl: "https://play.google.com/store/apps/details?id=com.hassanawan.dailytasbeeh"
  },
  {
    id: "elemental-periodic-table-quiz",
    title: "Elemental Periodic Table Quiz",
    category: "Education",
    platforms: ["ios"],
    badge: "Science",
    iconUrl: "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/cc/dd/30/ccdd3084-e874-0592-4105-f72d63b94e04/AppIcon-0-0-1x_U007epad-0-85-220.png/512x512bb.jpg",
    shortDesc: "Interactive chemistry periodic table of elements, atomic properties, trivia challenges, and flashcards.",
    iosUrl: "https://apps.apple.com/us/app/elemental-periodic-table-quiz/id6468251724",
    androidUrl: null
  },
  {
    id: "simple-birthday-tracker-diary",
    title: "Simple Birthday Tracker Diary",
    category: "Lifestyle",
    platforms: ["ios", "android"],
    badge: "Lifestyle",
    iconUrl: "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/81/c9/ad/81c9ad81-ef2f-ba4c-8d0b-75e9f4da8704/AppIcon-0-0-1x_U007epad-0-85-220.jpeg/512x512bb.jpg",
    shortDesc: "Never miss a friend or family member's birthday, anniversary, or milestone with timely alerts.",
    iosUrl: "https://apps.apple.com/us/app/simple-birthday-tracker-diary/id6472795838",
    androidUrl: "https://play.google.com/store/apps/details?id=com.hassanawan.birthdaytracker"
  },
  {
    id: "simple-homework-tracker-diary",
    title: "Simple Homework Tracker Diary",
    category: "Education",
    platforms: ["ios"],
    badge: "Education",
    iconUrl: "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/86/39/c1/8639c1a2-b179-0ce7-f3f2-be36c3cf7b5a/AppIcon-0-0-1x_U007epad-0-85-220.png/512x512bb.jpg",
    shortDesc: "School assignment planner, homework due date alarms, exam schedule diary, and course organizer.",
    iosUrl: "https://apps.apple.com/us/app/simple-homework-tracker-diary/id6471838573",
    androidUrl: null
  },
  {
    id: "vacation-travel-packing-list",
    title: "Vacation Travel Packing List",
    category: "Travel",
    platforms: ["ios", "android"],
    badge: "Travel",
    iconUrl: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/a5/5b/51/a55b511a-5307-60d4-cd4e-8090129a66b3/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
    shortDesc: "Smart trip packing checklists for international holidays, camping trips, business travel, and flights.",
    iosUrl: "https://apps.apple.com/us/app/vacation-travel-packing-list/id1643085471",
    androidUrl: "https://play.google.com/store/apps/details?id=fi.hassan.travelchecklistapp"
  },
  {
    id: "lidl-silvercrest-food-codes",
    title: "Lidl SilverCrest Food Codes",
    category: "Lifestyle",
    platforms: ["ios"],
    badge: "Reference",
    iconUrl: "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/ae/1d/7b/ae1d7b77-5b8a-9159-d885-c7a6e52ce234/AppIcon-0-0-1x_U007epad-0-85-220.png/512x512bb.jpg",
    shortDesc: "Fast nutritional code directory for digital kitchen scales and SilverCrest nutrition scale appliances.",
    iosUrl: "https://apps.apple.com/us/app/lidl-silvercrest-food-codes/id6464159111",
    androidUrl: null
  },
  {
    id: "christmas-fortune-wheel-of-fun",
    title: "Christmas Fortune Wheel of Fun",
    category: "Games",
    platforms: ["ios", "android"],
    badge: "Games",
    iconUrl: "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/f9/54/75/f954752c-f56f-256c-d195-0b96f3d5d461/AppIcon-0-0-1x_U007epad-0-85-220.png/512x512bb.jpg",
    shortDesc: "Holiday party fortune spinning wheel game for gifts distribution, party dares, and festive family fun.",
    iosUrl: "https://apps.apple.com/us/app/christmas-fortune-wheel-of-fun/id6473444881",
    androidUrl: "https://play.google.com/store/apps/details?id=hassan.muhammad.fortunewheel"
  }
];

/**
 * Web products (live sites). Kept apart from APPS_DATA so the support and
 * privacy app dropdowns only list store apps.
 */
const WEB_PRODUCTS = [
  {
    id: "noorani-qaida",
    title: "Noorani Qaida Online",
    category: "Education",
    platforms: ["web"],
    iconUrl: "https://noorani-qaida.com/images/icons/icon-192.png",
    shortDesc: "Interactive audio lessons for learning to read the Quran, with live teacher sync, a shared whiteboard and progress tracking.",
    webUrl: "https://noorani-qaida.com"
  }
];

/** Featured work on the landing page (ids from APPS_DATA / WEB_PRODUCTS). */
const FEATURED = [
  { id: "rabbitry-farm-log-management", why: "Pedigrees, mating calendar, kindling dates and litter weights, so small rabbit farmers, including in developing countries, can keep proper records, improve their yields and support a living." },
  { id: "chicken-egg-tracker-logging", why: "Daily egg logs, flock and feed costs and egg sales, so backyard keepers and small poultry farmers can see what their flock produces and earns." },
  { id: "spray-log-book-farm-records", why: "Spray records with field maps, GPS tracks and weather, so small farms have an inspector-ready PDF when it is needed." },
  { id: "fence-material-cost-estimator", why: "Posts, rails, pickets, concrete and material cost for a fence job, so small contractors and DIYers can price work quickly." },
  { id: "site-survey-inspection-forms", why: "Inspection forms with plan pins, GPS entries and PDF reports for small inspection crews in the field." },
  { id: "noorani-qaida", why: "Teachers and students learn to read the Quran together online, with audio lessons, a shared whiteboard and progress tracking." }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { APPS_DATA, WEB_PRODUCTS, FEATURED };
}
