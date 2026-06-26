# TaskFlow: Relational Project Management System

TaskFlow is a full-stack project management application engineered to handle complex, relational data structures. It provides role-based access control, task tracking, and project oversight for cross-functional teams.

## 🚀 Tech Stack
* **Frontend:** ReactJS, Tailwind CSS
* **Backend:** Node.js, Express.js
* **Database:** PostgreSQL (Normalized to 3NF)
* **Authentication:** JWT (JSON Web Tokens)

## ⚙️ Core Features
* **Relational Data Integrity:** Designed with a robust SQL schema utilizing foreign keys, cascading deletes, and optimized indexing for rapid data retrieval.
* **Role-Based Access Control (RBAC):** Distinct permission tiers for Admins (full access), Managers (project-specific control), and Developers (task management).
* **Dynamic Task Board:** Kanban-style interface for real-time task status updates (To-Do, In Progress, Review, Completed).
* **Project Analytics:** Aggregated views of project deadlines, task completion rates, and team workload.

## 🗄️ Database Schema Overview
The PostgreSQL database is structured to maintain strict data integrity across multiple interconnected entities:
1.  **Users Table:** Manages authentication and RBAC levels.
2.  **Projects Table:** Tracks overarching project details and manager assignments.
3.  **Tasks Table:** Contains specific action items, linked via foreign keys to both Projects and Users (assignees).
4.  **Project_Members (Join Table):** Resolves the many-to-many relationship between Users and Projects.

## 🛠️ Local Installation & Setup

```bash
# Clone the repository
git clone [https://github.com/yourusername/TaskFlow-DBMS.git](https://github.com/yourusername/TaskFlow-DBMS.git)

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install