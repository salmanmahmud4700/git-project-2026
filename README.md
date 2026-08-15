A hostel web app built for Daffodil International University, developed by Mohammad Salman.

A simple, clean hostel management web app built for Daffodil International University residents. Students can sign up, sign in with email/password or Google, book a room, keep their profile updated, and see hostel notices as soon as they're posted. Hostel admins get their own panel to add rooms, publish notices, and keep an eye on who's staying where.

No frameworks, no build step. Just HTML, CSS, JavaScript, and Firebase doing the heavy lifting in the background.

## What's inside

- **Sign in / Register** — email and password, or one click with Google
- **Forgot password** — resets go straight to the user's inbox through Firebase
- **Dashboard** — a quick snapshot of room status, booking status, and the latest notices
- **Room booking** — live seat availability, book a room in one tap, cancel anytime
- **Profile** — update name, phone, department, and student ID
- **Admin panel** — add/remove rooms, publish notices, and view every resident in one table

## Tech stack

- HTML5, CSS3, vanilla JavaScript (no bundler, no framework)
- Firebase Authentication (Email/Password + Google provider)
- Firebase Firestore (students, rooms, notices collections)

## Project structure

```
daffodil-hostel-management/
├── index.html
├── forgot-password.html
├── dashboard.html
├── room-booking.html
├── profile.html
├── admin.html
├── css/
│   ├── auth-theme.css
│   └── style.css
├── js/
│   ├── firebase-config.js
│   ├── auth.js
│   ├── ui.js
│   ├── dashboard.js
│   ├── booking.js
│   ├── profile.js
│   └── admin.js
└── assets/images/
```

## Getting it running

### 1. Create a Firebase project

Head to the [Firebase console](https://console.firebase.google.com/), create a new project, and register a web app inside it.

### 2. Turn on Authentication

In your Firebase project, go to **Authentication → Sign-in method** and enable:
- Email/Password
- Google

### 3. Turn on Firestore

Go to **Firestore Database → Create database** and start it in test mode (you can lock down rules later once you're comfortable with them).

### 4. Drop in your config

Open `js/firebase-config.js` and replace the placeholder values with the config object Firebase gave you when you registered the web app:

```js
const firebaseConfig = {
    apiKey: "...",
    authDomain: "...",
    projectId: "...",
    storageBucket: "...",
    messagingSenderId: "...",
    appId: "..."
};
```

### 5. Open the app

There's no build process here, so you can literally open `index.html` in a browser and it'll work. For a smoother experience (and to avoid any local file quirks with Firebase), serve it with a lightweight local server, for example with the VS Code Live Server extension, or:

```bash
npx serve .
```

### 6. Make your first admin

New sign-ups are saved to Firestore as regular students. To make an account an admin, open the `students` collection in the Firestore console, find that user's document, and change the `role` field from `student` to `admin`. The admin panel link will then show up in their sidebar automatically.

## Firestore collections

- **students** — `name`, `email`, `phone`, `department`, `studentId`, `roomId`, `roomLabel`, `status`, `role`, `createdAt`
- **rooms** — `label`, `block`, `capacity`, `occupied`, `createdAt`
- **notices** — `title`, `message`, `createdAt`

## Credits

Developed by Mohammad Salman.
