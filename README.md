# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

# 👥 User Management App (React + JS + TS Bonus)

This is a **CRUD User Management Application** built with **React** and the [JSONPlaceholder API](https://jsonplaceholder.typicode.com/).  
It demonstrates **Create, Read, Update, Delete (CRUD)** operations along with React Router for navigation.  

---

## Features
- **Fetch Users** → Displays users in a responsive table.  
- **Create User** → Add new users with a form (simulated with POST).  
-  **Update User** → Edit existing users (simulated with PUT).  
-  **Delete User** → Remove users (simulated with DELETE).  
-  **User Detail View** → Click on a user’s name to see more details.  

---

##  Additional Requirements
-  React Functional Components + Hooks (`useState`, `useEffect`)  
-  React Router for multiple views (`UsersPage`, `UserDetail`)  
-  Responsive layout (works on desktop & mobile)  
-  Error handling (API errors are shown to user)  
-  Smooth user interactions  

---

##  Bonus & Advanced Features
- **Loading Spinner**
  - Implemented in two ways:
    - `Loader.jsx` (JavaScript version)  
    - `Loader.tsx` (TypeScript bonus version)  

- **TypeScript Support**
  - `types.ts` defines the `User` type.  
  - JavaScript files (`UsersPage.jsx`, `UserDetail.jsx`) import these types via JSDoc for **IntelliSense + Autocomplete**.  

Example in `UsersPage.jsx`:
```js
/**
 * @typedef {import("../types").User} User
 */
/** @type {User[]} */
const [users, setUsers] = useState([]);
# Clone repository
git clone <your-repo-url>
cd user-management-app

# Install dependencies
npm install

# Run app
npm run dev
