# Cue & Crowd: Emcee Booking Manager

**IMS566 Advanced Web Design Development and Content Management, Individual Assignment**
Developer: Jamilah binti Sulaiman Nasution

🔗 **Live site:** https://ilaxox9-a11y.github.io/cue-and-crowd/
📁 **Repository:** https://github.com/ilaxox9-a11y/cue-and-crowd

---

## 1. Project description

Cue & Crowd is a web application prototype for a professional emcee (MC). It helps the emcee keep track of:

- bookings for weddings, corporate dinners, official ceremonies, school events and community events
- the clients who book them
- the income they earn

The app is a front-end prototype built with Bootstrap 5 and Chart.js, and it is hosted on GitHub Pages. It has no database. The sample data loads into the browser's `localStorage`, so any bookings you add, edit or delete stay saved in your browser.

## 2. Features

| Requirement | What is included |
|---|---|
| **Authentication** | Log in and Register on one page (tabs). Uses hardcoded demo accounts. Shows an error for a wrong username or password, marks the fields red and shakes the card. Has a show/hide password button, "Remember me", and register validation (name, username, email, password length, matching passwords, terms). Protected pages send guests back to the login page. |
| **Navigation** | Responsive Bootstrap navbar, shared by every page from `layout.js`. Highlights the active page, collapses to a menu on mobile, and has a user dropdown with Log out. Pages also have breadcrumbs. |
| **Dashboard** | Welcome banner showing the next event, 4 key-figure cards, a monthly bookings and income chart, a booking status doughnut, a list of the next 5 events, and top clients by income. |
| **Data view 1: Bookings** | Table of all bookings with search, filters (type, status, upcoming/past) and sortable columns. You can **add, edit and delete** bookings (Bootstrap modals), export to CSV, and reset the sample data. |
| **Data view 2: Clients** | Card grid of clients with search, type filter and sorting. Each card shows jobs done, upcoming jobs and income. A modal shows the client's full booking history. |
| **Data visualisation: Reports** | Interactive Chart.js charts calculated from the real booking data: a bar + line combo (bookings and income per month), a horizontal bar (income by event type) and a doughnut (status). Choosing a year updates every chart, the highlights and the breakdown table. Each chart has a written insight, and you can download the summary as CSV. |
| **Footer & content management** | Shared footer on every page. Each page has its own `<title>` and meta description, keywords, author and Open Graph tags. Pages use semantic sections (`header`, `main`, `section`, `article`, `footer`) and there is a Terms & Conditions page. |
| **Responsive design** | Bootstrap grid, a collapsible navbar, scrollable tables, and less important table columns hidden on phones. Tested in Google Chrome (desktop and mobile view). |

## 3. How to test the login

Open the live site and use one of these demo accounts:

| Role | Username | Password |
|---|---|---|
| Emcee | `jamilah` | `emcee2026` |
| Admin | `admin` | `admin123` |

To test the error handling, type a wrong password. A red error message will appear.

You can also open the **Register** tab and create a new account (saved in your browser only), then log in with it.

> Tip: if the data looks changed, use **Reset sample data** at the bottom of the Bookings page.

## 4. Frameworks and libraries

- [Bootstrap 5.3.2](https://getbootstrap.com/): layout, grid, navbar, cards, tables, modals, toasts (CDN)
- [Bootstrap Icons 1.11.3](https://icons.getbootstrap.com/): icons (CDN)
- [Chart.js 4.4.1](https://www.chartjs.org/): charts (CDN)
- [Google Fonts: Poppins](https://fonts.google.com/specimen/Poppins): typography
- Plain HTML5, CSS3 and JavaScript (ES6). No build tools needed.

## 5. Folder structure

```
cue-and-crowd/
├── index.html          # Log in / Register
├── dashboard.html      # Dashboard (after login)
├── bookings.html       # Data view 1: bookings table (CRUD)
├── clients.html        # Data view 2: client cards
├── reports.html        # Data visualisation
├── terms.html          # Terms & Conditions
├── README.md
└── assets/
    ├── css/style.css   # Custom theme on top of Bootstrap
    ├── img/logo.svg    # Logo and favicon
    └── js/
        ├── data.js       # Sample data + DataStore helpers (model)
        ├── auth.js       # Simulated login, register, logout, page guard
        ├── layout.js     # Shared navbar and footer
        ├── charts.js     # Shared chart settings and calculations
        ├── login.js      # Login page logic
        ├── dashboard.js  # Dashboard logic
        ├── bookings.js   # Bookings page logic
        ├── clients.js    # Clients page logic
        └── reports.js    # Reports page logic
```

## 6. Run locally

Download or clone the repository and open `index.html` in Google Chrome. No server is needed.

## 7. Notes

- All client names, phone numbers and emails are fictional sample data.
- Authentication is simulated for this prototype. A real system would check passwords on a server and store them securely in a database.
