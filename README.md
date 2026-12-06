# Dental Care Website

A modern and responsive dental clinic website built to provide patients with an easy way to explore dental services, book appointments, and contact the clinic. The website also includes an admin dashboard for managing appointments and contact messages.

## Project Overview

Dental Care is a full-stack web application developed using the MERN-related technologies: React, Node.js, Express.js, and MongoDB.

The project aims to simplify communication between patients and a dental clinic through an interactive website and an administrative dashboard.

## Features

### Patient Website
- Modern and responsive user interface.
- Home page with an attractive hero section.
- Dental services information.
- About section.
- Patient testimonials.
- Pricing information.
- Frequently Asked Questions (FAQ).
- Contact form.
- Appointment booking form.
- Mobile-friendly navigation.

### Admin Dashboard
- Secure admin login.
- Protected admin dashboard.
- View all appointments.
- Update appointment statuses.
- Delete appointments.
- View contact messages.
- Mark messages as read or unread.
- Delete contact messages.
- Logout functionality.

## Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript | Application functionality |
| HTML5 | Website structure |
| CSS3 | Styling |
| Bootstrap 5 | Responsive design |
| Bootstrap Icons | Icons |
| Node.js | Backend runtime |
| Express.js | Backend API |
| MongoDB | Database |
| Mongoose | Database management |
| JWT | Admin authentication |
| Git & GitHub | Version control |

## Project Structure

```text
Dental-Care/
│
├── backend/
│   ├── backend/
│   │   └── .gitignore
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── Appointment.js
│   │   └── ContactMessage.js
│   ├── routes/
│   │   ├── adminRoutes.js
│   │   ├── appointmentRoutes.js
│   │   └── contactRoutes.js
│   ├── db.js
│   ├── server.js
│   └── package.json
│
├── public/
│   ├── images/
│   ├── favicon.svg
│   └── icons.svg
│
├── src/
│   ├── assets/
│   ├── components/
│   ├── pages/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Alishba-Arooj/Dental-Care.git
```

### 2. Open the Project Folder

```bash
cd Dental-Care
```

### 3. Install Frontend Dependencies

```bash
npm install
```

### 4. Install Backend Dependencies

```bash
cd backend
npm install
```

### 5. Configure Environment Variables

Create a `.env` file inside the `backend` folder.

Add the following variables:

```env
PORT=5000
JWT_SECRET=your_long_random_secret
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_secure_admin_password
```

Replace the placeholder values with your own secure credentials.

**Important:** Never upload your `.env` file or private credentials to GitHub.

### 6. Start MongoDB

Make sure MongoDB is installed and its database service is running.

The application uses the following local database connection:

```text
mongodb://127.0.0.1:27017/dentalCareDB
```

### 7. Start the Backend Server

Open a terminal in the `backend` folder and run:

```bash
node server.js
```

Backend server:

```text
https://dental-care-9dtx.vercel.app
```

### 8. Start the Frontend

Open another terminal in the main `Dental-Care` project folder and run:

```bash
npm run dev
```

Frontend website:

```text
http://localhost:5173
```

## Admin Dashboard

The admin dashboard provides functionality to manage patient appointments and contact messages.

To access the dashboard:

1. Open the website.
2. Navigate to the admin login page.
3. Enter the admin email and password configured in the backend `.env` file.
4. Access the admin dashboard.

Admin credentials should be configured privately by each developer.

## Database Collections

The application uses MongoDB with the following collections:

- **Appointments:** Stores patient appointment details and appointment statuses.
- **ContactMessages:** Stores messages submitted through the contact form.

## Future Improvements

- Email notifications for appointment confirmations.
- Online appointment availability management.
- Improved patient management features.
- Additional security enhancements.

## Author

**Alishba Arooj**

GitHub: [Alishba-Arooj](https://github.com/Alishba-Arooj)

## License

This project was developed for educational and academic purposes.