# FreeFinds

**Share what you don't need, find what you do.**

FreeFinds is a web app for free second-hand items in German cities. In Germany, people often put things they no longer need on the street with a small sign that says *"zu verschenken"* (free to take). Usually only people who walk past by chance ever see them, and many of these items end up in the rain or in the trash.

FreeFinds brings these items online. Anyone can post an item in under a minute with a few photos, and everyone nearby can see what is free right now, filter by category and distance, comment, and mark an item as taken once it is gone.

<!-- Replace the two placeholders below when the app is online and SonarQube is connected -->
🌐 **Live app:** `https://freefinds.onrender.com` *(coming soon)*
📐 **Mockups:** [`docs/mockups`](docs/mockups)
✅ **Code quality:** [![Quality Gate Status](https://sonarcloud.io/api/project_badges/measure?project=mustafa-mohammady_freefinds&metric=alert_status)](https://sonarcloud.io/summary/new_code?id=mustafa-mohammady_freefinds)  
⚙️ **CI:** [![CI](https://github.com/mustafa-mohammady/freefinds/actions/workflows/ci.yml/badge.svg)](https://github.com/mustafa-mohammady/freefinds/actions/workflows/ci.yml)

<img src="docs/mockups/AllItems.png" alt="FreeFinds – All items page" width="800">

---

## Table of contents

- [Why FreeFinds?](#why-freefinds)
- [Features](#features)
- [How to use FreeFinds](#how-to-use-freefinds)
  - [1. Create an account](#1-create-an-account)
  - [2. Log in](#2-log-in)
  - [3. Forgot your password?](#3-forgot-your-password)
  - [4. Find free items](#4-find-free-items)
  - [5. Look at an item](#5-look-at-an-item)
  - [6. Comment on an item](#6-comment-on-an-item)
  - [7. Pick up an item](#7-pick-up-an-item)
  - [8. Give away an item](#8-give-away-an-item)
  - [9. Manage your items](#9-manage-your-items)
  - [10. Your profile](#10-your-profile)
  - [11. Using FreeFinds on your phone](#11-using-freefinds-on-your-phone)
- [Privacy and safety](#privacy-and-safety)
- [Technologies](#technologies)
- [How the parts work together](#how-the-parts-work-together)
- [Run the project on your computer](#run-the-project-on-your-computer)
- [Environment variables](#environment-variables)
- [API overview](#api-overview)
- [Testing the API with Bruno](#testing-the-api-with-bruno)
- [Automated tests](#automated-tests)
- [CI/CD](#cicd)
- [Project organisation](#project-organisation)
- [Ideas for the future](#ideas-for-the-future)

---

## Why FreeFinds?

| Without FreeFinds | With FreeFinds |
| --- | --- |
| Free items on the street are found only by chance | Every item is visible to everyone nearby |
| Items get ruined by rain or thrown away | Items are picked up within hours |
| You walk to an item that is already gone | Taken items disappear from the list |
| Selling online takes time and endless messages | No prices, no bargaining: post it and someone takes it |
| Giveaway groups mix free and paid ads | Only free items, sorted by distance |

**Who is it for?**
- **Givers:** people who move, declutter or renovate and want their things to be used again.
- **Takers:** students, families, newcomers, people on a small budget and anyone who likes to reuse.

---

## Features

### Account
- Sign up with **username, email and password**
- Log in with **username or email**, or with **GitHub**
- **Forgot password** with a **6-digit code** sent by email
- Stay logged in for 7 days

### Finding items
- **Feed of free items** shown like social media posts, with big photos
- **Search** in titles and details
- **Filter by category**: Furniture, Books, Clothes, Kitchen, Toys, Electronics, Bikes, Other
- **Filter by your location and distance**: 1, 2, 5, 10 or 25 km, or any distance
- **Sort** by newest, nearest or most comments
- **Distance** to every item ("0.8 km away")
- **Item details** with a photo gallery and **directions** in Google Maps

### Comments
- **Comment** under every item, like under a post
- Ask if it is still available and agree on a pick-up time
- Delete your own comments

### Giving items away
- **Post an item** with a title, category, pick-up location, optional details and **1–5 photos**
- **Upload photos** from your computer or gallery, or **take a photo** with your phone camera
- **Use my location** to fill in the pick-up place, and move the pin on a small map
- **My items**: see all your items with their status
- **Edit** text, category, location and photos (the first photo is the cover)
- **Delete** items (always with a confirmation)

### Marking items as taken
- The giver clicks **Mark as taken**, or the person who picked it up clicks **I picked it up**
- Taken items disappear from the feed for everyone
- **Undo** and **Make available again** if it was a mistake

### Profile
- Change your **profile picture** (upload or camera), **name**, **email** and **home location**
- **Change your password**, or set one if you only use GitHub
- **Delete your account** and all your data

### Everywhere
- Works on **computer, tablet and phone** (on phones the menu is a bottom bar)
- A confirmation before every delete, and a short message after every action
- Friendly pages for errors and wrong links

---

## How to use FreeFinds

### 1. Create an account

<img src="docs/mockups/Signup.png" alt="Sign up page" width="600">

1. Open FreeFinds and click **Sign up** under the login form.
2. Fill in:
   - **Username** – 3 to 30 characters (letters, numbers, `_`). It cannot be changed later.
   - **Email** – used only to reset your password. Other users never see it.
   - **Password** – at least 8 characters.
   - **Repeat password** – the same password again.
3. Click **Create account**. You are taken to the login page.

**Or** click **Sign up with GitHub**, allow FreeFinds on GitHub, and you are logged in right away. No password needed.

| Message | What it means |
| --- | --- |
| "This username is already taken" | Choose another username |
| "This email is already registered" | You already have an account – log in or reset your password |
| "Password must have at least 8 characters" | Choose a longer password |
| "Passwords do not match" | Type the same password in both fields |

### 2. Log in

<img src="docs/mockups/Main.png" alt="Log in page" width="600">

1. Enter your **username or email** and your **password**.
2. Click **Log in**. You see the list of free items.

Or click **Log in with GitHub**.

You stay logged in for 7 days on this device. To log out, click **Log out** at the bottom of the sidebar (on the phone: **Profile → Log out**).

### 3. Forgot your password?

1. On the login page, click **Forgot password?**
2. Enter the **email** of your account and click **Send code**.
3. Open your emails. You receive a **6-digit code** from FreeFinds (check your spam folder, too).
4. Type the code into the six boxes (or paste it) and click **Continue**.
5. Choose a **new password**, type it again, and click **Save new password**.
6. Click **Go to log in** and log in with your new password.

Good to know:
- The code is valid for **10 minutes**.
- After **3 wrong codes** you need to request a new one.
- You can ask for a new code after 60 seconds (**Resend**).

### 4. Find free items

<img src="docs/mockups/AllItems.png" alt="All items with filters" width="800">

After logging in you see **All items**: every free item near you, newest first. Each post shows who posted it, when, how far away it is, its category, the photos, and the comments.

**Use the filters at the top:**

| Filter | How to use it |
| --- | --- |
| **Search** | Type a word, e.g. "shelf" or "bike" |
| **Category** | Choose e.g. *Furniture* to see only furniture |
| **My location** | Click **Locate** to use where you are now, or type an address. Your home location from the profile is used by default |
| **Distance** | Show only items within 1, 2, 5, 10 or 25 km |
| **Sort by** | *Newest first*, *Nearest first* or *Most comments* |

Under the filters you see how many items match, e.g. *"7 items within 5 km of Kreuzberg, Berlin"*.
If nothing matches, try a larger distance or another category.

### 5. Look at an item

<img src="docs/mockups/ItemDetails.png" alt="Item details" width="800">

Click the **title** or the **photos** of a post to open the item:
- Click the small photos to see each one big (on the phone: swipe).
- Read the details: condition, size, pick-up information.
- Click **Directions** to open the way there in Google Maps.

You only see the **distance** to an item, never the giver's exact address before you go there.

### 6. Comment on an item

1. Under a post (or on the item page), click **Write a comment**.
2. Type your message, e.g. *"Is it still available? I could pick it up tonight."*
3. Click the **send** button.

Your comment appears right away. To delete one of your comments, open its menu and choose **Delete**.
Comments are closed when an item is taken.

### 7. Pick up an item

1. Go and get the item.
2. Click **I picked it up** on the post or the item page.
3. Confirm with **Yes, I took it**.

The item disappears from the list, so nobody else walks there for nothing, and the giver is told that you took it. Clicked by mistake? Use **Undo** in the message that appears.

### 8. Give away an item

<img src="docs/mockups/AddItem.png" alt="Add item page" width="800">

1. Click **Add item** in the sidebar (on the phone: **Add** in the bottom bar).
2. Add **photos** (1 to 5):
   - **Upload photos** – choose from your computer or phone gallery, or drag photos into the box.
   - **Take photo** – opens your phone camera.
   - Remove a photo with **✕**.
3. Write a **title**, e.g. *"Wooden bookshelf"*.
4. Choose a **category**.
5. Set the **pick-up location**: click **Use my location**, or type an address, then drag the pin to the exact place.
6. Optional: write **details** – condition, size, when it can be picked up.
7. Click **Upload item**.

Your item is now visible to everyone nearby. You find it in **My items**.

### 9. Manage your items

<img src="docs/mockups/MyItems.png" alt="My items" width="800">

Click **My items** to see everything you posted. Each item shows its status: **Available** (green) or **Taken** (grey).

| Button | What it does |
| --- | --- |
| **Mark as taken** | The item is gone: it disappears from the feed |
| **Make available again** | Show a taken item again |
| **Edit** | Change title, category, details, location or photos |
| **Delete** | Remove the item, its photos and comments for good (you are asked first) |

**Editing photos:** remove photos with **✕**, add new ones with **Upload photos** or **Take photo**. The first photo is the **cover** shown in the feed. Click **Save changes** when you are done. If you leave with unsaved changes, FreeFinds asks first.

### 10. Your profile

<img src="docs/mockups/Profile.png" alt="Profile page" width="800">

Click your **name or picture** at the top right (on the phone: **Profile** in the bottom bar).

**Profile picture**
Click your picture and choose **Upload photo**, **Take photo** or **Remove photo**.

**Tab "Personal information"**
- **Name** – shown on your posts and comments
- **Username** – cannot be changed
- **Email** – for resetting your password; never shown to others
- **Home location** – the default for the distance filter and for new items

Click **Save changes**.

**Tab "Change password"**
Enter your **current password**, then the **new password** twice, and click **Change password**.
If you only use GitHub and have no password yet, you can **set a password** here to also log in with your username.

**Delete account**
At the bottom of the profile, click **Delete my account** and type `DELETE` to confirm. Your profile, all your items, photos and comments are deleted. This cannot be undone.

### 11. Using FreeFinds on your phone

<img src="docs/mockups/M_Home.png" alt="FreeFinds on a phone" width="300">

FreeFinds works in the browser of your phone – no app download needed.
- The menu is a **bar at the bottom**: **All items**, **Add**, **My items**, **Profile**.
- Tap **Filters** to open category, location, distance and sorting.
- When adding an item, **Take photo** opens the camera directly.
- Allow location access when your browser asks, to see distances and use **Use my location**.

---

## Privacy and safety

- Other users see only the **distance** to an item, never your exact address.
- When an item is marked as taken, its exact location is no longer shown anywhere.
- Your **email is never shown** to other users.
- Passwords and reset codes are stored only in **encrypted (hashed)** form.
- Too many wrong login or code attempts are blocked for a while.
- You can **delete your account** and all your data at any time.
- See the **Impressum** and **Privacy policy** pages (links on the login page).

---

## Technologies

| Part | Technology | Why |
| --- | --- | --- |
| Frontend | HTML, CSS, JavaScript | Simple, runs in every browser, works on phones |
| Backend | Node.js, Express | JavaScript on the server too; easy to build an API |
| Database | MongoDB Atlas, Mongoose | Flexible documents; search by distance with geo queries |
| Photos | Cloudinary | Stores, resizes and compresses photos; keeps the database small |
| Login | JWT, bcrypt, GitHub OAuth | Secure tokens, hashed passwords, login without a new password |
| Email | SMTP (Mailtrap for development) | Sends the 6-digit reset code |
| API testing | Bruno | Every endpoint tested while it is built; collection saved in the repo |
| Code quality | SonarQube | Checks bugs, security and test coverage on every pull request |
| CI/CD | GitHub Actions | Lint, tests, Bruno and SonarQube on every pull request; automatic deploy after green checks |
| Hosting | Render | Free hosting, deployed automatically by the pipeline |
| Design | Mockups for desktop and mobile | Every page designed before it was built ([docs/mockups](docs/mockups)) |

---

## How the parts work together

```
           Browser (computer or phone)
           HTML · CSS · JavaScript
                     │  HTTPS (JSON + photos)
                     ▼
        ┌────────────────────────────┐
        │   Node.js + Express API    │
        │  login check · validation  │
        └──┬──────────┬───────────┬──┘
           │          │           │
           ▼          ▼           ▼
     MongoDB Atlas  Cloudinary   Email (SMTP)
     users, items,  photos       6-digit codes
     comments
           ▲
           │ GitHub OAuth (log in with GitHub)
```

---

## Run the project on your computer

**You need:** [Node.js](https://nodejs.org) (LTS), [Git](https://git-scm.com), a free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) database, a free [Cloudinary](https://cloudinary.com) account and, for emails during development, a free [Mailtrap](https://mailtrap.io) inbox.

```bash
# 1. Get the code
git clone https://github.com/mustafa-mohammady/freefinds.git
cd freefinds

# 2. Install the packages
npm install

# 3. Create your settings file and fill in the values (see the next section)
cp .env.example .env

# 4. Start the app (restarts automatically when you save a file)
npm run dev
```

Open **http://localhost:3000** in your browser.
Check that the server runs: **http://localhost:3000/api/health** should answer `{"status":"ok"}`.

---

## Environment variables

Put these in the `.env` file. **Never commit `.env` to GitHub** – it is listed in `.gitignore`.

| Name | What it is |
| --- | --- |
| `PORT` | Port on your computer, e.g. `3000` |
| `MONGODB_URI` | Connection string of your MongoDB Atlas database |
| `JWT_SECRET` | A long random text used to sign login tokens |
| `GITHUB_CLIENT_ID` | From your GitHub OAuth App |
| `GITHUB_CLIENT_SECRET` | From your GitHub OAuth App |
| `CLOUDINARY_CLOUD_NAME` | From your Cloudinary dashboard |
| `CLOUDINARY_API_KEY` | From your Cloudinary dashboard |
| `CLOUDINARY_API_SECRET` | From your Cloudinary dashboard |
| `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS` | Email account for sending codes (Mailtrap during development) |
| `MAIL_FROM` | Sender, e.g. `FreeFinds <no-reply@freefinds.app>` |

For GitHub login, create an OAuth App on GitHub (**Settings → Developer settings → OAuth Apps**) with the callback URL `http://localhost:3000/api/auth/github/callback`.

---

## API overview

🔒 = login needed

| Method | Address | What it does |
| --- | --- | --- |
| GET | `/api/health` | Server is running |
| POST | `/api/auth/register` | Create an account |
| POST | `/api/auth/login` | Log in with username or email |
| GET | `/api/auth/github` | Start the GitHub login |
| POST | `/api/auth/forgot` | Send a 6-digit code by email |
| POST | `/api/auth/verify-code` | Check the code |
| POST | `/api/auth/reset` | Save a new password |
| GET 🔒 | `/api/users/me` | Your profile |
| PUT 🔒 | `/api/users/me` | Change name, email, home location |
| PUT / DELETE 🔒 | `/api/users/me/picture` | Upload / remove profile picture |
| PUT 🔒 | `/api/users/me/password` | Change or set your password |
| DELETE 🔒 | `/api/users/me` | Delete your account |
| GET 🔒 | `/api/items` | Feed with `q`, `category`, `lat`, `lng`, `km`, `sort` |
| GET 🔒 | `/api/items/mine` | Your own items |
| GET 🔒 | `/api/items/:id` | One item |
| POST 🔒 | `/api/items` | Add an item with photos |
| PUT 🔒 | `/api/items/:id` | Edit your item |
| DELETE 🔒 | `/api/items/:id` | Delete your item |
| POST 🔒 | `/api/items/:id/taken` | Mark as taken / I picked it up |
| POST 🔒 | `/api/items/:id/available` | Make available again (owner) |
| GET 🔒 | `/api/items/:id/comments` | Comments of an item |
| POST 🔒 | `/api/items/:id/comments` | Write a comment |
| DELETE 🔒 | `/api/comments/:id` | Delete a comment |

---

## Testing the API with Bruno

Every endpoint was tested in [Bruno](https://www.usebruno.com) while it was built. The collection is in the `bruno/` folder.

1. Install Bruno and choose **Open Collection** → the `bruno/` folder.
2. Choose the environment **local** (or **online** for the live app).
3. Run **Auth → Login** first: the login token is saved automatically and used by all other requests.
4. Run a single request, or the whole collection with **Run**.

Each request has tests for the success case and the most important errors (wrong data, not logged in, not allowed).

From the command line:
```bash
npx @usebruno/cli run bruno --env local
```

---

## Automated tests

```bash
npm test
```
Runs the automated API tests against a separate test database. The test coverage is shown in SonarQube.

---

## CI/CD

Every change goes through an automatic pipeline (GitHub Actions):

```
push / pull request
      │
      ▼
 install → lint → tests + Bruno → SonarQube Quality Gate
      │                 (red ❌ = merge blocked)
      ▼  merge into main (only when green ✅)
 deploy hook → Render builds the new version → health check of the live app
```

- **CI:** runs on every push and pull request (`.github/workflows/ci.yml`).
- **Branch protection:** `main` accepts changes only through pull requests with a green pipeline and a passed Quality Gate.
- **CD:** after a green run on `main`, the app is deployed to Render automatically and checked with `/api/health`. If something goes wrong, Render can roll back to the previous version.

---

## Project organisation

- **Design first:** every page was designed for desktop and mobile before coding ([docs/mockups](docs/mockups)).
- **GitHub Issues and a Kanban board** (Todo → In Progress → Done). Every issue has a user story, description, mockups, acceptance criteria and tasks.
- **Feature by feature:** for each feature, first the page, then the API (tested in Bruno), then both connected.

| Milestone | Content |
| --- | --- |
| M1 Setup | Backend and frontend setup, environment, linting, CI pipeline, SonarQube, branch protection, database, security, Bruno |
| M2 Accounts | Log in, sign up, GitHub login, forgot password |
| M3 App layout | Sidebar, header, mobile bottom bar, confirmations and messages |
| M4 Add item | Add item page, photos, item API |
| M5 Browse items | Feed with filters, item details |
| M6 Comments | Comments on items |
| M7 Taken | Mark as taken / I picked it up |
| M8 My items | My items, edit, delete |
| M9 Profile | Profile, password, delete account |
| M10 Deploy | Documentation, going online, automatic deploy, demo data, presentation |
| M11 Test | Security review, automated and Bruno tests in CI, full manual test, final online test |

- **One branch per issue** and a pull request into `main`, merged only when the SonarQube Quality Gate passes. See [WORKFLOW.md](WORKFLOW.md).

---

## Ideas for the future

- Notifications when a new item is posted near you, or when someone comments on your item
- Private chat between giver and taker
- Map view of all items
- Wish list: "Tell me when someone gives away a bike"
- More languages (German, Persian, Arabic, Ukrainian, Turkish)
- Automatic removal of old items after a few days
- Public bookcases (*Bücherschränke*) and give-boxes on the map

---

*FreeFinds – a student project. Made with care in Germany.*
