# Cue & Crowd: Emcee Booking Manager

IMS566 Advanced Web Design Development and Content Management, Individual Assignment
Developer: Jamilah binti Sulaiman Nasution

- Live site: https://ilaxox9-a11y.github.io/cue-and-crowd/
- Repository: https://github.com/ilaxox9-a11y/cue-and-crowd

## 1. Project description

Cue & Crowd is a web app prototype for a freelance emcee (MC). An emcee gets jobs from many places, such as weddings, company dinners, official ceremonies, school events and community programmes, and it is easy to lose track of dates, clients and payments. This app keeps all of that in one place:

- the bookings (date, venue, fee, status)
- the clients who book the emcee
- how much income comes in each month and from which type of event

It is a front-end only prototype made with Bootstrap 5 and Chart.js and hosted on GitHub Pages. There is no database. The sample data is loaded into the browser's `localStorage`, so bookings you add, edit or delete stay saved in your own browser.

## 2. Features

| Requirement | What I did |
|---|---|
| Authentication | Log in and Register tabs on one page. Demo accounts are hardcoded. A wrong username/password shows a red error message, marks the inputs red and shakes the card. Also has show/hide password, "Remember me" and register validation (name, username, email, password length, matching passwords, agree to terms). If you open an inside page without logging in, it sends you back to the login page. |
| Navigation | Bootstrap navbar shared by all pages (built in `layout.js`). The current page is highlighted, it turns into a hamburger menu on phones, and the user dropdown has Log out. Inside pages also have breadcrumbs. |
| Dashboard | Welcome banner with the next event, 4 summary cards, a bookings + income per month chart, a booking status doughnut, the next 5 events and the top clients by income. |
| Data view 1: Bookings | Table of all bookings with search, filters (type, status, upcoming/past) and sortable columns. Add, edit and delete bookings using Bootstrap modals. Export to CSV and reset the sample data. |
| Data view 2: Clients | Client cards with search, filter by type and sorting. Each card shows jobs done, upcoming jobs and income. "View history" opens the client's past bookings. |
| Data visualisation: Reports | Three Chart.js charts calculated from the booking data: bar + line (bookings and income per month), horizontal bar (income by event type) and doughnut (status). Changing the year updates all charts, cards and the table. Hover shows tooltips, and clicking a slice of the status doughnut opens the Bookings page filtered by that status. Each chart has a short explanation, and the summary can be downloaded as CSV. |
| Footer & content management | Same footer on every page, with links to all pages, the Terms page and this GitHub repo. Every page has its own `<title>`, meta description, keywords, author and Open Graph tags. Pages use semantic tags (`header`, `main`, `section`, `article`, `footer`). There is also a Terms & Conditions page. |
| Responsive design | Bootstrap grid, collapsing navbar, scrolling tables, and some table columns hidden on small screens. Tested in Google Chrome on desktop and in mobile view. |

## 3. How to test the login

Open the live site and log in with one of these accounts:

| Role | Username | Password |
|---|---|---|
| Emcee | `jamilah` | `emcee2026` |
| Admin | `admin` | `admin123` |

To see the error message, type a wrong password.

You can also create a new account in the Register tab (it is saved in your browser only) and then log in with it.

If the data looks messy after testing, click "Reset sample data" at the bottom of the Bookings page.

## 4. Frameworks and libraries

- [Bootstrap 5.3.2](https://getbootstrap.com/) (CDN): layout, grid, navbar, cards, tables, modals, toasts
- [Bootstrap Icons 1.11.3](https://icons.getbootstrap.com/) (CDN)
- [Chart.js 4.4.1](https://www.chartjs.org/) (CDN): all charts
- [Google Fonts, Poppins](https://fonts.google.com/specimen/Poppins)
- HTML5, CSS3 and plain JavaScript (ES6), no build tools

## 5. Folder structure

```
cue-and-crowd/
├── index.html          log in / register
├── dashboard.html      dashboard
├── bookings.html       data view 1 (table)
├── clients.html        data view 2 (cards)
├── reports.html        charts
├── terms.html          terms & conditions
├── README.md
└── assets/
    ├── css/style.css
    ├── img/logo.svg
    └── js/
        ├── data.js       sample data + helpers
        ├── auth.js       login, register, logout
        ├── layout.js     navbar and footer
        ├── charts.js     chart settings and calculations
        ├── login.js
        ├── dashboard.js
        ├── bookings.js
        ├── clients.js
        └── reports.js
```

## 6. Running it locally

Download or clone the repo and open `index.html` in Chrome. No server is needed.

## 7. Notes

- All clients, phone numbers and emails are made up.
- The login is only simulated for this prototype. A real system would check passwords on a server and keep them in a database, not in the browser.
