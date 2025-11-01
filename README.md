Apples - React Game (Email+Password auth + Public Leaderboard)
=============================================================
This is a starter React project using:
- Create React App
- Tailwind CSS (manual setup)
- Firebase (Auth for Email/Password + Firestore for leaderboard)
- React Router

Project name: "apples"

Quick setup:
1. Install Node.js (>=16) and npm.
2. Unzip project, in the project folder run:
   npm install
3. Create a Firebase project at https://console.firebase.google.com/
   - Enable Authentication -> Email/Password
   - Create a Firestore database (in test mode for now)
4. Add your Firebase config variables to a file named .env in the project root:
   REACT_APP_FIREBASE_API_KEY=your_api_key
   REACT_APP_FIREBASE_AUTH_DOMAIN=your_auth_domain
   REACT_APP_FIREBASE_PROJECT_ID=your_project_id
   REACT_APP_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
   REACT_APP_FIREBASE_APP_ID=your_app_id
5. Start the dev server:
   npm start

Notes:
- This project uses Firestore collection 'leaderboard' to store {username, score, createdAt}.
- Replace the .env placeholders with your Firebase project's real values.
- Tailwind setup is included minimally in src/index.css; run `npm start` and follow CRA dev server logs if any Tailwind build issues arise.

