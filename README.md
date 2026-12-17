# Smart Campus Information Portal

A responsive multi-page web portal built for **CS181L (AICT Lab)** in the **BS Data Science** program at **Air University Multan Campus**, published via **GitHub Pages**. It centralizes campus office contacts, announcements, common student FAQs, and contact/location details in one accessible interface.

* **Live Website:** https://dark-fear.github.io/smart-campus-website/
* **Course:** CS181L – Application of Information \& Communication Technologies Lab
* **Programme:** BS Data Science
* **Campus:** Air University Multan Campus

## Group Members

|Role / Member|Name|Roll Number|
|-|-|-|
|Group Member 1|Azan Muhammid|2610484|
|Group Member 2|Muhammad Usman Saleem|2610558|
|Group Member 3|Maaz Alam|2610452|
|Group Member 4|Muhammad Alyan Gujjar|2610539|

## Key Features

* **Home (`index.html`):** Introduces the portal, highlights Multan campus information and services, provides quick links, and includes office search access.
* **Directory (`pages/directory.html` \& `js/directory.js`):** Displays university offices and departments in a table with live search by office name, building, phone number, and email address.
* **Notices (`pages/notices.html`, `js/notices.js` \& `data/notices.json`):** Loads announcements dynamically, organizes them into categories (such as examinations, fees, events, admissions, and library information), and automatically hides expired notices.
* **FAQ (`pages/faq.html`):** Answers common questions on locating office contacts, accessing notices, semester fee details, examination contacts, and library hours.
* **Contact Us (`pages/contact.html` \& `js/contact.js`):** Provides a contact form (name, email, mobile number, topic/subject, and message) alongside a campus location map.

## Project Structure

```text
au-smart-campus-complete/
├── css/
│   └── style.css
├── data/
│   ├── .gitkeep
│   └── notices.json
├── docs/
│   └── .gitkeep
├── images/
│   ├── .gitkeep
│   └── au-logo.png
├── js/
│   ├── .gitkeep
│   ├── contact.js
│   ├── directory.js
│   └── notices.js
├── pages/
│   ├── contact.html
│   ├── directory.html
│   ├── faq.html
│   └── notices.html
├── index.html
└── README.md
```

## Technologies Used

* **HTML5** for page structure and content
* **CSS3** for styling, layout, colors, and responsive presentation
* **JavaScript** for interactive searching, filtering, and client-side behavior
* **GitHub \& GitHub Pages** for version control and live hosting

## Limitations \& Demonstration Notice

* Directory entries and notice content are provided as demonstration/sample data unless verified through official university sources and should not be treated as an official administrative system.
* The portal currently does not include student login/registration, fee or attendance portals, exam timetables/results, or a live connection to an official university database.

## Potential Future Enhancements

* Student login, registration, and a personalized student dashboard
* Online fee information and fee payment integration
* Attendance records, exam timetables, and results publishing
* Real-time campus notice feeds, official university database integration, and an AI student support chatbot



