# 🛡️ Student Grievance & Complaints Portal

A premium, responsive, and secure Web Application designed for educational institutions to manage student grievances. The platform facilitates smooth communication between students, department faculty, and system administrators with specialized workflows for each role.

---

## ✨ Features

### 🎓 1. Student Portal
* **Simplified Access:** Students can log in instantly with their institutional email, roll number, and department branch. No pre-registration necessary.
* **Grievance Registration:** Submit grievance tickets detailing the category (Academic, Infrastructure, Hostel & Mess, Administration, Ragging/Harassment, or others) alongside a detailed description.
* **Tracking & History:** View a personalized history of submitted complaints, real-time ticket status (`Pending`, `Seen`, `In Progress`, `Completed`), and resolution tracking.

### 👩‍🏫 2. Faculty Portal
* **Department Filtering:** Faculty members are assigned to specific departments (e.g., Computer Science). They only see grievances raised by students of their respective department.
* **Ticket Lifecycle Management:** Change the status of tickets dynamically to keep students informed of the review progress.
* **Resolution Ownership:** System auto-attributes resolution tracking so students know which faculty member resolved their issue.

### 🔑 3. Administrator Dashboard (Super User)
* **Institutional Overview:** Access to a central dashboard displaying all grievances across all departments in the institute.
* **Faculty Management:** Complete CRUD access to register new faculty accounts (username, password, branch) and delete stale faculty profiles.
* **Global Resolutions:** Step in to update status or resolve complaints globally when required.

---

## 🛠️ Tech Stack & Architecture

* **Frontend:** Vanilla HTML5, CSS3 (Modern Glassmorphic styling with Outfit typography and Remix Icons).
* **Backend:** Node.js, Express (bundled single-file microservice).
* **Database:** MySQL relational database.
* **Authentication:** Cookie-based session validation state.

---

## 🚀 Setup & Installation

### 1. Prerequisites
Make sure you have the following installed on your system:
* [Node.js](https://nodejs.org/) (v16.0.0 or higher)
* [MySQL Server](https://dev.mysql.com/downloads/mysql/)

### 2. Database Initialization
1. Start your local MySQL server.
2. Log into the MySQL command-line interface or database workbench.
3. Import and execute the `schema.sql` file to create the database and default tables:
   ```bash
   mysql -u root -p < schema.sql
   ```

### 3. Server Configuration
The database connection configuration is situated in `server.js`:
```javascript
var dbConfig = {
  host: "localhost",
  user: "root",
  password: "YOUR_MYSQL_PASSWORD", // Set database password here
  database: "student_complaint_system"
};
```

### 4. Running the Website
Install any standard dependencies if running in raw mode (although the bundle includes core packages). Run the server directly:
```bash
node server.js
```
The application will launch on port `8080`. Open your browser and navigate to:
👉 **[http://localhost:8080](http://localhost:8080)**

---

## 👥 Default Accounts

| Role | Username | Password | Notes / Scope |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin` | `admin123` | Institutional access & Faculty Management |
| **Faculty** | `f1` | `faculty123` | Assigned to `CSE` department |
| **Student** | *(Any Email / Roll)* | *(No Password)* | Autocreates session for student dashboard |

---

## 📂 Project Structure

```text
Studentcomplaint/
│
├── public/                 # Frontend Static Assets
│   ├── css/
│   │   └── style.css       # Premium custom styling & CSS variables
│   ├── js/
│   │   └── utils.js        # Global helpers (session checks, apiFetch, toasts)
│   ├── index.html          # Dynamic Role-based Secure Login
│   ├── student_dashboard.html
│   ├── faculty_dashboard.html
│   ├── admin_dashboard.html
│   ├── raise_complaint.html
│   └── complaint_details.html
│
├── schema.sql              # MySQL database tables and seed structure
├── server.js               # Node.js Express server with built-in bundle
└── README.md               # Project documentation
```
