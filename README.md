# 🌶 Spice Sentry — Deployment Guide

## Step 1 — Run Supabase Schema

1. Go to https://supabase.com/dashboard
2. Open project: spice-sentry
3. Click SQL Editor in left sidebar
4. Paste contents of schema.sql
5. Click Run
6. Both tables created ✅

---

## Step 2 — Create GitHub Repo

1. Go to github.com
2. Click New Repository
3. Name: spice-sentry
4. Keep private
5. Click Create

---

## Step 3 — Upload Files

Option A — GitHub Desktop (easiest):
1. Download GitHub Desktop
2. Clone your repo
3. Copy all project files into the folder
4. Commit and Push

Option B — GitHub Web:
1. Open your repo
2. Click Add file → Upload files
3. Upload all files
4. Click Commit changes

---

## Step 4 — Deploy on Vercel

1. Go to vercel.com
2. Click Add New Project
3. Import your GitHub repo
4. Framework: Vite
5. Click Environment Variables and add:

```
VITE_SUPABASE_URL = https://oapaktmxejyjzawmotpd.supabase.co
VITE_SUPABASE_ANON_KEY = sb_publishable_bQbszTEL883eStRu5rrQBQ_R5tb3XxT
VITE_GOOGLE_MAPS_KEY = AIzaSyD-9tSrke72PouQMnMX-a7eZSW0jkFMBWY
VITE_BUILDING_LAT = 18.5659723
VITE_BUILDING_LNG = 73.8295953
VITE_GEOFENCE_RADIUS = 120
```

6. Click Deploy
7. Wait 2 minutes
8. Your app is live ✅

---

## How To Use

### Visitor
- Open the app URL on phone
- Enter name and phone number
- Select purpose
- Click Activate Visitor Pass
- Allow location when asked
- Walk into building boundary — auto detected

### Guard
- Open app URL
- Click Guard / Admin tab
- Select Security Guard
- Password: 1234
- See live visitors

### Admin
- Open app URL
- Click Guard / Admin tab
- Select Admin / Manager
- Password: 1234
- Full history, export, emergency mode

---

## Building Coordinates
- Center: 18.5659723, 73.8295953
- Radius: 120 meters

## Guard Password
- Demo: 1234
- Change in AdminDashboard.jsx line with `password !== '1234'`
