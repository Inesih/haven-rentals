# 🏠 Haven Rentals

Haven Rentals is a comprehensive **Vue.js 3** property management ecosystem. It features a robust **Role-Based Access Control (RBAC)** system designed to streamline the rental process for Admins, Landlords, and Tenants.

---

## ✨ Features

### 🔐 Authentication & Authorization
* **Role-Based Access:** Distinct interfaces and permissions for Admin, Landlord, and Tenant.
* **Secure Login:** Protected authentication system with session management.
* **Tenant Self-Registration:** Dedicated onboarding flow for new users.
* **Route Guards:** Secured navigation using Vue Router 4.

### 👥 User Roles & Permissions

| Role | Permissions |
| :--- | :--- |
| **Admin** | Full system oversight, user management, and global data access. |
| **Landlord** | Manage personal properties, tenants, payments, and booking approvals. |
| **Tenant** | Browse listings, view property details, and submit/track booking requests. |

---

## 📋 Core Modules

* **Property Management:** Full CRUD with automatic status tracking (Available vs. Occupied) and image support.
* **Tenant Management:** Manage tenant profiles with built-in email and contact validation.
* **Payment Tracking:** Record and link payments to specific tenants and properties.
* **Smart Booking System:** Tenants request stays; Landlords approve/reject. Property status updates automatically upon approval.
* **User Management:** Admin-only tools to manage landlord accounts and system-wide users.

---

## ✅ Validation & Business Logic

### Business Rules
* Property entries require a valid Owner ID.
* Occupied properties cannot be double-booked.
* Payment amounts must be greater than zero.
* **Data Isolation:** Landlords can strictly only access their own records.
* **Auto-Sync:** Status flips to "Occupied" instantly when a tenant moves in.

### Technical Validation
* **Regex Validation:** Strict email and numeric contact (10-15 digits) formats.
* **Integrity:** No duplicate usernames; required fields enforced.
* **Sanitization:** Input sanitization and XSS protection for all data entry.

---

## 🛠️ Technology Stack

* **Frontend:** Vue 3 (Composition API)
* **Build Tool:** Vite
* **State Management:** Pinia (Centralized Stores)
* **Routing:** Vue Router 4
* **Styling:** Scoped CSS with modern gradient themes
* **Security:** Role-Based Access Control (RBAC) & Input Sanitization

---

## 🚀 Getting Started

### Prerequisites
* Node.js (v16 or higher)
* npm

### Installation
1. **Clone the repo:**
   ```bash
   git clone [https://github.com/Inesih/haven-rentals.git](https://github.com/Inesih/haven-rentals.git)
