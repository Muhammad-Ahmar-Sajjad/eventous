# Eventous

### Event Discovery and Ticket Booking Platform

Eventous is a full-stack web application developed to simplify event discovery, ticket booking, event management and attendee verification across Pakistan.

The platform connects attendees, event organizers, administrators and event workers through a centralized system. Users can discover upcoming events, explore event details, book tickets, complete sandbox payments and download digital tickets. Administrators manage platform activities, while workers verify tickets and manage event attendance.

Eventous was developed as a semester project for the **Web App Development** course.

---

## Live Website

| Resource | Link |
|---|---|
| Live Website | [Visit Eventous](https://eventous.vercel.app) |
| GitHub Repository | [View Source Code](https://github.com/Muhammad-Ahmar-Sajjad/eventous) |
| Explore Events | [Browse Events](https://eventous.vercel.app/events) |
| Admin Dashboard | [Admin Panel](https://eventous.vercel.app/admin) |
| Worker Dashboard | [Worker Panel](https://eventous.vercel.app/worker) |
| Contact Us | [Contact Eventous](https://eventous.vercel.app/contact) |

> Administrative and worker dashboards require authentication and appropriate account permissions.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Project Objectives](#project-objectives)
- [Key Features](#key-features)
- [User Roles and Permissions](#user-roles-and-permissions)
- [Website Screenshots](#website-screenshots)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Application Workflow](#application-workflow)
- [CRUD Operations](#crud-operations)
- [Next.js Implementation](#nextjs-implementation)
- [Project Structure](#project-structure)
- [Database Integration](#database-integration)
- [Payment Integration](#payment-integration)
- [Installation and Setup](#installation-and-setup)
- [Environment Variables](#environment-variables)
- [Available Commands](#available-commands)
- [Deployment](#deployment)
- [Security Considerations](#security-considerations)
- [Future Improvements](#future-improvements)
- [Development Team](#development-team)

---

## Project Overview

Finding events often requires users to visit multiple websites, social media pages and registration platforms. Event organizers also need a convenient way to publish events, manage bookings and verify attendees.

Eventous addresses these challenges by bringing event discovery, booking and management into a single web application.

The platform supports different types of events, including:

- Technology conferences
- Music festivals and concerts
- Business conferences
- Sports tournaments
- Art exhibitions
- Community gatherings
- Educational workshops

The application uses Next.js for its frontend and server-side functionality, Supabase for authentication and persistent data storage, and Safepay Sandbox for demonstrating online payments.

---

## Project Objectives

The primary objectives of Eventous are to:

- Provide a centralized platform for discovering upcoming events.
- Simplify the ticket booking process.
- Allow users to search and filter events according to their interests.
- Provide a structured event submission process for organizers.
- Enable administrators to manage platform records.
- Allow event workers to verify tickets and record attendance.
- Demonstrate online payment integration using a sandbox environment.
- Generate downloadable digital tickets.
- Provide a responsive and accessible user interface.
- Implement role-based access for different types of users.
- Maintain persistent application data using a relational database.

---

## Key Features

### 1. Event Discovery

- Dynamic event listings.
- Featured events on the homepage.
- Event search by name and location.
- Category-based filtering.
- Event posters and descriptions.
- Upcoming event countdown.
- Event date, time and venue information.
- Ticket pricing in Pakistani Rupees (PKR).

### 2. User Authentication

- User registration.
- Email and password authentication.
- Login and logout functionality.
- Authentication session management.
- Role-based dashboard navigation.
- Account menu and profile options.

### 3. Ticket Booking

- Individual event booking pages.
- Attendee information collection.
- Ticket quantity selection.
- Automatic total price calculation.
- Booking summary.
- Payment confirmation handling.
- Downloadable PDF tickets.

### 4. Online Payment Integration

- Safepay Sandbox integration.
- Online checkout demonstration.
- Payment tracker generation.
- Payment verification.
- Payment success and cancellation handling.
- Database integration for booking records.

> The payment system operates in sandbox mode for academic demonstration. No real transactions are required.

### 5. Organizer Event Submission

- Dedicated organizer option on the Contact page.
- Event information submission.
- Event poster upload.
- Event date and time selection.
- Venue and pricing information.
- Administrator review and approval.
- Publication of approved events.

### 6. Admin Dashboard

The administrator dashboard provides centralized control over platform activities.

- Dashboard overview and statistics.
- Event management.
- User management.
- Booking management.
- Contact message management.
- Organizer request management.
- Event approval and rejection.
- Worker assignment.
- Record creation, viewing, editing and deletion.

### 7. Worker Dashboard

The worker dashboard supports event-day operations.

- View assigned events.
- Access relevant booking information.
- Search and verify tickets.
- Check in attendees.
- Monitor attendance.
- View event-related statistics.

### 8. Contact and Support

- General inquiries.
- Booking-related assistance.
- Organizer submissions.
- Feedback collection.
- Database-backed message storage.
- Administrator message management.

### 9. User Interface and Experience

- Responsive layouts for desktop and mobile devices.
- Light and dark mode.
- Glassmorphism-inspired interface.
- Consistent navigation and footer.
- Reusable interface components.
- Interactive buttons and cards.
- Form validation.
- Loading indicators.
- Error and empty states.

---

## User Roles and Permissions

Eventous implements three primary authenticated user roles.

### User

A registered user can explore events, make bookings and download digital tickets.

### Worker

A worker is responsible for managing attendance and verifying tickets for events assigned by an administrator.

### Administrator

An administrator manages event listings, platform records, organizer requests and worker assignments.

| Functionality | User | Worker | Admin |
|---|:---:|:---:|:---:|
| Explore events | ✅ | ✅ | ✅ |
| Search and filter events | ✅ | ✅ | ✅ |
| View event details | ✅ | ✅ | ✅ |
| Access public pages | ✅ | ✅ | ✅ |
| User ticket booking | ✅ | — | — |
| Download booked tickets | ✅ | — | — |
| View assigned events | — | ✅ | — |
| Verify attendee tickets | — | ✅ | — |
| Record attendance | — | ✅ | — |
| Manage event listings | — | — | ✅ |
| Manage users | — | — | ✅ |
| Manage booking records | — | — | ✅ |
| Review organizer requests | — | — | ✅ |
| Manage contact messages | — | — | ✅ |
| Assign workers to events | — | — | ✅ |

The table summarizes the primary responsibilities of each role.

Event organizers submit their requests through the Contact page. Organizer submission is a workflow and does not require a separate administrative role.

---

## Website Screenshots

### 01. Homepage

The homepage introduces Eventous through featured events, category navigation, search functionality and an upcoming event countdown.

![Eventous Homepage](docs/screenshots/home.jpg)

---

### 02. Explore Events

The event directory allows visitors to browse available events, search by location and filter events by category.

![Explore Events](docs/screenshots/events.jpg)

---

### 03. Event Details

The event details page displays the event poster, description, schedule, venue, ticket price and booking options.

![Event Details](docs/screenshots/details.jpg)

---

### 04. User Registration

The registration page allows new users to create an account through Supabase Authentication.

![User Registration](docs/screenshots/register.jpg)

---

### 05. Login Page

The login page provides access to user accounts and role-based dashboard navigation.

![Login Page](docs/screenshots/login.jpg)

---

### 06. Ticket Booking

The booking page collects attendee information, allows ticket quantity selection and calculates the total booking amount.

![Ticket Booking](docs/screenshots/booking.jpg)

---

### 07. Payment Checkout

Safepay Sandbox provides an online checkout environment for demonstrating payment processing.

![Payment Checkout](docs/screenshots/payment.jpg)

---

### 08. Organizer Event Submission

Organizers can submit event information and upload a poster for administrative review.

![Organizer Event Submission](docs/screenshots/organizer.jpg)

---

### 09. Admin Dashboard

The administrator dashboard provides event management, user management, booking records, organizer approvals and worker assignments.

![Admin Dashboard](docs/screenshots/admin.jpg)

---

### 10. Worker Dashboard

The worker dashboard displays assigned events and provides ticket verification and attendance management functionality.

![Worker Dashboard](docs/screenshots/worker.jpg)

---

## Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| HTML5 | Semantic page structure |
| CSS3 | Custom styling and responsive layouts |
| Tailwind CSS v4 | Utility-based styling |
| JavaScript | Application logic and interactivity |
| React | Component-based user interface |
| Next.js | Application framework and routing |
| Lucide React | Dashboard and interface icons |
| Google Fonts | Website typography |

### Backend

| Technology | Purpose |
|---|---|
| Next.js Route Handlers | Server-side API endpoints |
| Node.js | Server-side JavaScript execution |
| Supabase | Backend services |
| PostgreSQL | Relational database |
| Supabase Auth | Authentication and session management |
| Supabase Storage | Event poster storage |
| PostgreSQL Functions | Worker assignments and attendance operations |

### Development and Deployment

| Technology | Purpose |
|---|---|
| Git | Version control |
| GitHub | Source code hosting |
| Vercel | Hosting and deployment |
| npm | Dependency management |
| Turbopack | Development and build tooling |
| Visual Studio Code | Development environment |
| Safepay Sandbox | Payment integration testing |

---

## System Architecture

Eventous follows a full-stack architecture in which the frontend communicates with backend services through Next.js API routes and the Supabase client.

```mermaid
flowchart TD
    A[User Browser] --> B[Next.js Frontend]
    B --> C[Next.js API Routes]
    B --> D[Supabase Authentication]
    B --> E[Supabase Client]
    C --> F[Supabase PostgreSQL]
    C --> G[Safepay Sandbox]
    C --> H[Supabase Storage]
    E --> F
    G --> C
```

### Frontend Layer

The frontend handles page rendering, navigation, event discovery, form validation and user interactions.

### Application Layer

Next.js Route Handlers process server-side requests, communicate with the database and handle payment operations.

### Database Layer

Supabase PostgreSQL stores application records, including events, users, bookings, organizer submissions and worker assignments.

### External Services

Safepay Sandbox provides the payment testing environment, while Vercel hosts the deployed application.

---

## Application Workflow

### User Booking Workflow

```mermaid
flowchart TD
    A[Explore Events] --> B[Select Event]
    B --> C[Enter Booking Details]
    C --> D[Safepay Checkout]
    D --> E{Payment Verified?}
    E -->|Yes| F[Confirm Booking]
    F --> G[Download PDF Ticket]
    E -->|No| H[Payment Review or Retry]
```

### Organizer Approval Workflow

```mermaid
flowchart TD
    A[Open Contact Page] --> B[Select Organizer Option]
    B --> C[Submit Event and Poster]
    C --> D[Administrator Review]
    D --> E{Approved?}
    E -->|Yes| F[Publish Event]
    E -->|No| G[Reject Request]
```

### Worker Verification Workflow

```mermaid
flowchart TD
    A[Administrator Assigns Event] --> B[Worker Login]
    B --> C[Open Assigned Event]
    C --> D[Search Ticket]
    D --> E{Valid Ticket?}
    E -->|Yes| F[Check In Attendee]
    E -->|No| G[Display Verification Error]
```

---

## CRUD Operations

Eventous implements CRUD operations through its administrative interface and database integration.

CRUD represents the four fundamental operations used to manage persistent application data.

| Operation | Description | Eventous Example |
|---|---|---|
| Create | Insert a new record | Add a new event |
| Read | Retrieve existing records | Display available events |
| Update | Modify an existing record | Change event price or date |
| Delete | Remove an existing record | Delete an event listing |

### Event Management Example

An administrator can perform the following operations:

1. Create a new event with its title, description, location, date, price and image.
2. View the event in the administration dashboard.
3. Update its information whenever required.
4. Delete the event from the system.

Public event pages retrieve their information from the database, allowing administrative changes to appear when event data is fetched again.

---

## Next.js Implementation

### App Router

The application uses the Next.js App Router. Pages are organized through folders inside the `app` directory.

### Shared Layout

The root layout is implemented in `app/layout.js`.

It provides shared navigation, footer components, fonts and global styling across the application.

```jsx
<Navbar />

<div className="eventous-page-content">
  {children}
</div>

<Footer />
```

### Reusable Components

| Component | Responsibility |
|---|---|
| `Navbar.js` | Shared navigation and account options |
| `Footer.js` | Shared footer and navigation links |
| `EventPoster.js` | Reusable event poster rendering |
| `BookingClient.js` | Interactive ticket booking |
| `EventDetailsClient.js` | Dynamic event information |

### Dynamic Routing

Dynamic routes allow Eventous to display different events and booking pages using a single route structure.

```text
/events/[id]
/booking/[id]
```

For example:

```text
/events/1
/events/2
/events/3
/booking/1
```

Each route uses the event identifier to retrieve the relevant event information.

### Client-Side Navigation

The application uses `next/link` for navigation between internal pages.

```jsx
import Link from "next/link";

<Link href="/events">
  Explore Events
</Link>
```

Dynamic navigation is implemented using event identifiers.

```jsx
<Link href={`/events/${event.id}`}>
  View Details
</Link>
```

### Image Rendering

The application uses `next/image` for login artwork and reusable event posters.

```jsx
import Image from "next/image";

<Image
  src="/login.png"
  alt=""
  fill
  sizes="(max-width: 900px) 100vw, 540px"
  className="object-contain"
/>
```

Local login artwork uses Next.js image optimization. External event posters use direct image delivery to support organizer-provided image URLs.

### API Routes

The application includes server-side endpoints for managing events, bookings, payments and administrative operations.

| API Endpoint | Purpose |
|---|---|
| `/api/public-events` | Retrieve public event listings |
| `/api/public-events/[id]` | Retrieve individual event information |
| `/api/checkout` | Initialize and verify sandbox payments |
| `/api/admin` | Handle administrative operations |
| `/api/admin/records` | Manage administrative records |
| `/api/organizer` | Process organizer submissions |

### Fetch API

Frontend components communicate with application endpoints using asynchronous JavaScript requests.

Example:

```js
const response = await fetch("/api/public-events");

if (!response.ok) {
  throw new Error("Unable to load events.");
}

const data = await response.json();
```

### Tailwind CSS

Tailwind CSS v4 is integrated alongside custom CSS through Turbopack.

Utility classes are used for layout, spacing, responsiveness and image positioning.

```jsx
<div className="grid gap-4 md:gap-6">
  {children}
</div>
```

Custom CSS provides the remaining visual styling, including glass surfaces, typography, theme colors and dashboard layouts.

---

## Project Structure

The following structure highlights the main application files.

```text
eventous/
│
├── app/
│   ├── about/
│   │   └── page.js
│   │
│   ├── admin/
│   │   ├── page.js
│   │   └── console.css
│   │
│   ├── api/
│   │   ├── admin/
│   │   │   ├── route.js
│   │   │   └── records/
│   │   │       └── route.js
│   │   ├── checkout/
│   │   │   └── route.js
│   │   ├── organizer/
│   │   │   └── route.js
│   │   └── public-events/
│   │       ├── route.js
│   │       └── [id]/
│   │           └── route.js
│   │
│   ├── booking/
│   │   ├── page.js
│   │   └── [id]/
│   │       ├── page.js
│   │       └── BookingClient.js
│   │
│   ├── contact/
│   │   └── page.js
│   │
│   ├── events/
│   │   ├── page.js
│   │   └── [id]/
│   │       ├── page.js
│   │       └── EventDetailsClient.js
│   │
│   ├── login/
│   │   └── page.js
│   ├── register/
│   │   └── page.js
│   ├── submit-event/
│   │   └── page.js
│   ├── terms/
│   │   └── page.js
│   ├── worker/
│   │   └── page.js
│   │
│   ├── globals.css
│   ├── layout.js
│   └── page.js
│
├── components/
│   ├── Navbar.js
│   ├── Footer.js
│   └── EventPoster.js
│
├── docs/
│   └── screenshots/
│
├── lib/
│   └── supabase.js
│
├── public/
│   └── login.png
│
├── .gitignore
├── next.config.mjs
├── package.json
├── package-lock.json
└── README.md
```

---

## Database Integration

Eventous uses Supabase as its backend service and PostgreSQL as its relational database.

Application data is stored persistently and remains available after refreshing the browser or restarting the application.

### Main Data Entities

| Entity | Purpose |
|---|---|
| User Profiles | User information and account roles |
| Events | Event descriptions, dates, venues and prices |
| Bookings | Attendee information and ticket quantities |
| Payment Orders | Payment tracking and verification |
| Contact Messages | User inquiries and feedback |
| Organizer Requests | Submitted events awaiting review |
| Worker Assignments | Relationships between workers and events |
| Attendance Records | Ticket verification and check-in information |

These represent the logical data entities used by the application.

### Database Functionality

- Persistent data storage.
- Authentication integration.
- Role-based operations.
- Event creation and management.
- Booking record management.
- Worker assignment and attendance tracking.
- Event poster storage.
- Database-backed organizer submissions.

The worker dashboard also uses Supabase database functions, including `eventous_staff`, to process staff-related operations.

---

## Payment Integration

Eventous integrates Safepay Sandbox to demonstrate online ticket payments in Pakistan.

### Payment Process

1. The user selects an event.
2. The user enters booking information.
3. The application calculates the total amount.
4. A checkout request is sent to the server.
5. A Safepay payment tracker is generated.
6. The user is redirected to the sandbox checkout.
7. The server processes the payment return and verifies the result.
8. A successful booking becomes available for ticket generation.

### Digital Tickets

After successful booking confirmation, users can download a PDF ticket containing relevant booking and event information.

The ticket can be used to demonstrate attendance verification through the worker dashboard.

> **Important:** Safepay is configured for sandbox testing. The application is intended for educational demonstration and is not configured for live commercial payment processing.

---

## Installation and Setup

### Prerequisites

Install or configure the following before running the project:

- Node.js 22 LTS
- npm
- Git
- Supabase account and configured database
- Safepay Sandbox account
- Visual Studio Code or another code editor

### Step 1 — Clone the repository

```bash
git clone https://github.com/Muhammad-Ahmar-Sajjad/eventous.git
```

### Step 2 — Open the project directory

```bash
cd eventous
```

### Step 3 — Install dependencies

```bash
npm ci
```

This installs the dependencies listed in the project's lock file.

### Step 4 — Configure backend services

The application requires a configured Supabase project containing the required database schema, authentication configuration, storage resources, access policies and database functions.

The Supabase database is hosted separately from the GitHub repository.

Cloning the repository alone does not automatically recreate the hosted database.

### Step 5 — Configure environment variables

Create a file named `.env.local` inside the project root directory.

Add the environment variables described in the following section.

### Step 6 — Start the development server

```bash
npm run dev
```

### Step 7 — Open the application

Visit the following address in your browser:

[http://localhost:3000](http://localhost:3000)

---

## Environment Variables

The project requires the following environment variables.

```dotenv
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SERVICE_ROLE_KEY=

SAFEPAY_PUBLIC_KEY=
SAFEPAY_SECRET_KEY=

SITE_URL=http://localhost:3000
```

### Environment Variable Description

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Public Supabase client key |
| `SUPABASE_SERVICE_ROLE_KEY` | Privileged server-side database operations |
| `SAFEPAY_PUBLIC_KEY` | Safepay sandbox configuration |
| `SAFEPAY_SECRET_KEY` | Server-side payment processing |
| `SITE_URL` | Application origin used for redirects |

For production deployment, configure the website address as follows:

```dotenv
SITE_URL=https://eventous.vercel.app
```

### Important Configuration Notes

- Replace empty values with credentials from your own services.
- Keep `.env.local` outside version control.
- Never publish private API keys or passwords.
- Keep privileged database credentials on the server.
- Configure the required environment variables in Vercel before deployment.

---

## Available Commands

| Command | Description |
|---|---|
| `npm ci` | Install dependencies from the lock file |
| `npm run dev` | Start the local development server |
| `npm run build` | Generate the production build |
| `npm start` | Run the production application |
| `npm run lint` | Check the source code using ESLint |

### Production Build

Stop the development server before testing the production build.

```bash
npm run build
```

After a successful build, start the production server.

```bash
npm start
```

---

## Deployment

Eventous is deployed on Vercel through its GitHub integration.

### Deployment Workflow

1. Develop and test changes locally.
2. Generate a production build.
3. Commit the updated source code.
4. Push changes to the GitHub main branch.
5. Vercel automatically starts a new deployment.
6. Verify the deployed application.

### Production Website

[https://eventous.vercel.app](https://eventous.vercel.app)

### GitHub Repository

[https://github.com/Muhammad-Ahmar-Sajjad/eventous](https://github.com/Muhammad-Ahmar-Sajjad/eventous)

---

## Security Considerations

The project follows several important security practices:

- Sensitive configuration is managed through environment variables.
- Authentication is handled through Supabase Auth.
- Administrative operations require appropriate permissions.
- Worker functionality is associated with assigned events.
- Payment credentials are handled through server-side operations.
- Private environment files are excluded from version control.
- Payment testing uses a sandbox environment.

Before commercial deployment, the application would require a full security audit, additional validation and production payment configuration.

---

## Future Improvements

Potential future improvements include:

- QR code ticket scanning.
- Automated email confirmations.
- Real-time event notifications.
- Advanced administrative analytics.
- Event ratings and reviews.
- Interactive venue maps.
- Seat selection.
- Dedicated organizer dashboards.
- Production payment integration.
- Refund and cancellation management.

---

## Development Team

This project was developed collaboratively as part of the Web App Development course.

| Sr. No. | Team Member |
|:---:|---|
| 01 | Muhammad Ahmar Sajjad |
| 02 | Hassan Gulzar |
| 03 | Abdullah Khan |

---

## Academic Information

| Detail | Information |
|---|---|
| Project Name | Eventous |
| Course | Web App Development |
| Project Type | Semester Project |
| Application Type | Full-Stack Web Application |
| Project Category | Event Management and Ticket Booking |
| Database | Supabase PostgreSQL |
| Deployment Platform | Vercel |
| Payment Environment | Safepay Sandbox |

---

**Eventous — Discover events. Book tickets. Create memories.**

Developed by Muhammad Ahmar Sajjad, Hassan Gulzar and Abdullah Khan.