# Software Requirements Specification (SRS)
## University Academic Management System (AMS)

**Document Version:** 0.1 — Initial Draft  
**Project Type:** Web-based University Management System  
**Status:** Proposed  
**Prepared for:** Frontend Design and Initial Development

---

# 1. Introduction

## 1.1 Purpose

The purpose of the University Academic Management System (AMS) is to develop a centralized web-based platform for managing academic activities, student information, attendance, academic results, and university announcements.

The system will provide separate interfaces for administrative staff, teachers, and students. Each user will have access to features according to their assigned roles and permissions.

The initial objective is to develop an MVP (Minimum Viable Product) that covers the university's essential academic management activities.

## 1.2 Project Objectives

The system aims to:

- Centralize student, teacher, and academic information.
- Simplify academic year, semester, department, and course management.
- Allow administrative staff to manage student enrollment and teacher assignments.
- Provide a digital daily attendance system.
- Allow teachers to manage course-related academic activities.
- Allow students to access their academic information.
- Provide transparent access to attendance records and academic results.
- Improve communication through university-wide and course-specific notices.

## 1.3 Intended Users

The system will support three primary user groups:

1. Administrative Staff (Admin / Academic Office / HR)
2. Teachers
3. Students

---

# 2. System Overview

## 2.1 System Architecture and Technology

The proposed technology stack is:

| Layer | Technology |
|---|---|
| Backend | Laravel 13 (PHP 8.4) |
| Frontend | React 19 |
| Integration | Inertia.js 3 |
| Database | MySQL / MariaDB |
| Styling | Tailwind CSS 4 |
| Additional UI | Bootstrap 5 where required |

The application will use a role-based interface. Users will see the dashboard and navigation relevant to their assigned roles.

## 2.2 User Portals

The application will provide three main portals.

### A. Administrative Portal

The administrative portal will be used by authorized university staff to manage academic structures, users, courses, enrollment, attendance, results, and announcements.

Possible administrative roles:

- Super Admin
- Academic Office
- HR / Administrative Staff

The system should support permission-based access instead of assuming that every administrative user has unrestricted access.

### B. Teacher Portal

Teachers will use this portal to:

- View assigned courses.
- View enrolled students.
- Access student information.
- View university attendance records.
- Manage academic marks and results.
- Publish course-related notices.

### C. Student Portal

Students will use this portal to:

- View their academic profile.
- View current academic year and semester.
- View enrolled courses and credit information.
- View assigned teachers.
- Submit daily attendance.
- View attendance history.
- View academic results, GPA, and CGPA.
- Read university announcements and notices.

---

# 3. Functional Requirements

Functional requirements describe what the system should do.

## 3.1 Authentication and User Management

**FR-01:** The system shall allow registered users to log in using their credentials.

**FR-02:** The system shall provide role-based dashboards after successful authentication.

**FR-03:** Administrative users shall be able to create, update, activate, and deactivate user accounts according to their permissions.

**FR-04:** The system shall maintain separate student and teacher profiles linked to user accounts.

**FR-05:** Users shall be able to log out securely.

**FR-06:** Users shall only access resources and operations authorized by their assigned roles and permissions.

## 3.2 Academic Structure Management

The administrative portal shall provide functionality to manage the university's academic structure.

**FR-07:** Authorized administrators shall be able to create and manage academic years.

**FR-08:** Administrators shall be able to create and manage semesters.

**FR-09:** Administrators shall be able to define semester start dates, end dates, and academic status.

**FR-10:** Administrators shall be able to manage departments and academic programs.

**FR-11:** Administrators shall be able to define the academic year and semester associated with academic activities.

## 3.3 Course Management

The system shall distinguish between a course and a course offering.

**Course:** A course in the university's permanent course catalogue.

**Course Offering:** A particular instance of a course offered during a specific semester, with an assigned teacher.

**FR-12:** Administrators shall be able to create and manage courses.

**FR-13:** Each course shall contain information such as:

- Course code
- Course title
- Department
- Program
- Credit
- Description
- Course status

**FR-14:** Administrators shall be able to create course offerings for specific semesters.

**FR-15:** Administrators shall be able to assign teachers to course offerings.

**FR-16:** Administrators shall be able to enroll students in course offerings.

**FR-17:** The system shall prevent duplicate enrollment of the same student in the same course offering.

## 3.4 Student Management

**FR-18:** Administrators shall be able to create and manage student profiles.

**FR-19:** Each student profile shall contain relevant information, including:

- Student ID
- Full name
- Email
- Phone number
- Department
- Program
- Admission year
- Current academic year
- Current semester
- Account status

**FR-20:** Administrators shall be able to view and search student records.

**FR-21:** Administrators shall be able to update student academic information according to their permissions.

## 3.5 Teacher Management

**FR-22:** Administrators shall be able to create and manage teacher profiles.

**FR-23:** Each teacher profile shall contain:

- Employee ID
- Full name
- Email
- Phone number
- Department
- Designation
- Account status

**FR-24:** Administrators shall be able to assign teachers to course offerings.

**FR-25:** Teachers shall only be able to access their assigned course offerings and associated students.

## 3.6 Daily Attendance Management

The initial version will implement university-wide daily attendance rather than course-wise attendance.

**FR-26:** Students shall be able to submit their daily attendance through their student portal.

**FR-27:** The system shall record the student's attendance date and submission time.

**FR-28:** The system shall prevent duplicate attendance submissions for the same student on the same academic day.

**FR-29:** The system shall support an attendance submission window configured by authorized administrators.

**FR-30:** Students shall be able to view their attendance history.

**FR-31:** Authorized administrative users shall be able to view daily attendance records.

**FR-32:** Authorized staff shall be able to correct attendance records with appropriate authorization.

**FR-33:** The system shall provide attendance summaries and attendance percentages.

**Note:** Course-wise attendance may be introduced in a future version.

## 3.7 Assessment and Result Management

**FR-34:** Teachers shall be able to view students enrolled in their assigned course offerings.

**FR-35:** Teachers shall be able to create and manage assessments for their assigned courses.

Examples:

- Assignment
- Quiz
- Midterm examination
- Final examination
- Presentation

**FR-36:** Teachers shall be able to enter and update student marks.

**FR-37:** The system shall calculate course results based on the configured grading rules.

**FR-38:** Authorized staff shall be able to review and publish results.

**FR-39:** Students shall be able to view published results.

**FR-40:** Students shall be able to view their semester GPA and cumulative CGPA.

**Note:** The grading scale, assessment weighting, GPA calculation, and result approval workflow must be finalized before implementation.

## 3.8 Notice and Announcement Management

**FR-41:** Authorized administrative users shall be able to create, edit, and publish university-wide notices.

**FR-42:** Teachers shall be able to publish notices for their assigned course offerings.

**FR-43:** Students shall be able to view relevant notices.

**FR-44:** Notices shall contain a title, description, publication date, and optional attachment.

## 3.9 Reports and Dashboard

**FR-45:** Administrative users shall have access to an overview dashboard.

The dashboard may display:

- Total students
- Total teachers
- Total departments
- Total courses
- Active academic year
- Current semester
- Daily attendance summary
- Recent announcements

**FR-46:** Teachers shall have a dashboard showing:

- Assigned courses
- Total enrolled students
- Upcoming assessments
- Recent notices

**FR-47:** Students shall have a dashboard showing:

- Personal academic information
- Current semester
- Enrolled courses
- Total enrolled credits
- Attendance percentage
- Latest published results
- Recent announcements

**FR-48:** Authorized administrative users shall be able to generate attendance and academic reports.

---

# 4. User Interface and Frontend Requirements

This section defines the initial frontend design requirements.

## 4.1 Common Interface

All portals should share a consistent visual identity.

The common layout should include:

- University logo and system name.
- Sidebar navigation.
- Top navigation bar.
- User profile menu.
- Notification area.
- Main content area.
- Breadcrumb navigation where appropriate.

The layout should be responsive and usable on desktop, tablet, and mobile devices.

## 4.2 Administrative Portal — Proposed Screens

| Screen | Main UI Components |
|---|---|
| Admin Dashboard | Statistics cards, attendance overview, recent activities |
| User Management | User table, search, filters, create/edit user |
| Student Management | Student table, filters, student profile |
| Teacher Management | Teacher table, filters, teacher profile |
| Department Management | Department list, create/edit form |
| Program Management | Program list, create/edit form |
| Academic Year | Academic year table, status, date management |
| Semester Management | Semester list, academic year selection |
| Course Catalogue | Course table, course details, credit information |
| Course Offerings | Semester selection, course assignment, teacher assignment |
| Enrollment Management | Student selection, course enrollment |
| Attendance Management | Date selection, attendance table, attendance summary |
| Result Management | Course selection, assessment and marks management |
| Notice Management | Notice list, create/edit notice |
| Reports | Attendance reports, academic reports |
| Role & Permission Management | Role list, permission assignment |

## 4.3 Teacher Portal — Proposed Screens

| Screen | Main UI Components |
|---|---|
| Teacher Dashboard | Assigned courses, student count, recent notices |
| My Courses | Course cards or course table |
| Course Details | Course information, semester, credits |
| Student List | Enrolled student table, search and filters |
| Assessment Management | Assessment list, create/edit assessment |
| Marks Entry | Student list, marks input, save action |
| Results | Course result overview |
| Notices | Course notices, create notice |

## 4.4 Student Portal — Proposed Screens

| Screen | Main UI Components |
|---|---|
| Student Dashboard | Profile summary, attendance, GPA/CGPA, notices |
| My Profile | Personal and academic information |
| My Courses | Enrolled course cards or table |
| Course Details | Course title, code, credit, assigned teacher |
| Daily Attendance | Attendance status and attendance submission button |
| Attendance History | Attendance records by date |
| Academic Results | Semester results, course grades, GPA, CGPA |
| Notices | University and relevant academic notices |

---

# 5. User Roles and Permissions

The following table defines the initial access model.

| Feature | Admin / Authorized Staff | Teacher | Student |
|---|---|---|---|
| Manage users | Permission-based | No | No |
| Manage departments/programs | Permission-based | No | No |
| Manage academic years/semesters | Permission-based | View relevant data | View relevant data |
| Manage courses | Permission-based | View assigned courses | View enrolled courses |
| Assign teachers | Permission-based | No | No |
| Enroll students | Permission-based | No | No |
| View student information | Permission-based | Assigned students | Own profile |
| Submit daily attendance | No | No | Yes |
| View daily attendance | Authorized staff | View | Own history |
| Correct attendance | Permission-based | No | No |
| Manage assessments | Authorized staff where applicable | Assigned courses | No |
| Enter marks | Authorized staff where applicable | Assigned courses | No |
| Publish results | Permission-based | No, unless authorized | No |
| View published results | Authorized staff | Relevant courses | Own results |
| Manage university notices | Permission-based | No | No |
| Manage course notices | No, unless authorized | Assigned courses | View relevant notices |
| View reports | Permission-based | Relevant course reports | Own academic data |

The exact permissions should be configurable through the administrative portal.

---

# 6. Main Data Entities

The initial database design is expected to include the following entities.

| Entity | Purpose |
|---|---|
| users | Authentication and user account information |
| roles | User role definitions |
| permissions | Individual system permissions |
| students | Student-specific information |
| teachers | Teacher-specific information |
| departments | University departments |
| programs | Academic programs |
| academic_years | Academic year records |
| semesters | Semester information |
| courses | Permanent course catalogue |
| course_offerings | Courses offered in specific semesters |
| course_enrollments | Student enrollment records |
| attendances | Daily attendance records |
| assessments | Course assessment definitions |
| results | Student assessment and course results |
| notices | University and course announcements |
| audit_logs | Records of important administrative actions |

These entities represent the initial domain model. Their exact attributes, relationships, and constraints will be finalized during database design.

---

# 7. Non-Functional Requirements

## 7.1 Security

- Passwords must be stored securely using hashing.
- Authentication must be required for protected pages.
- Role and permission checks must be enforced on the backend.
- Users must not access another user's restricted academic information.
- Important administrative actions should be recorded in audit logs.
- Input validation must be implemented on both frontend and backend.

## 7.2 Performance

- Tables should support pagination.
- Search and filters should work efficiently.
- The application should avoid unnecessary database queries.
- Dashboard statistics should load efficiently.

## 7.3 Usability

- The interface should be consistent across all portals.
- Forms should provide clear validation messages.
- Tables should support readable data presentation.
- Important actions should provide success and error feedback.
- Empty states should be displayed when no records are available.

## 7.4 Responsiveness

The application should support:

- Desktop computers
- Tablets
- Mobile devices

## 7.5 Maintainability

- The frontend should use reusable React components.
- Common layouts should be shared where appropriate.
- Backend business logic should remain separate from presentation logic.
- The system should support future modules without requiring major architectural changes.

---

# 8. MVP Scope

The first development version should prioritize the following features.

**Phase 1 — Foundation**
- Authentication
- Role-based dashboards
- User and profile management
- Department and program management

**Phase 2 — Academic Management**
- Academic year management
- Semester management
- Course catalogue
- Course offerings
- Teacher assignment
- Student enrollment

**Phase 3 — Attendance**
- Daily attendance submission
- Attendance history
- Administrative attendance overview
- Attendance correction
- Attendance percentage

**Phase 4 — Academic Results**
- Assessment creation
- Marks entry
- Result calculation
- Result publication
- Student GPA and CGPA display

**Phase 5 — Communication and Reporting**
- University notices
- Course notices
- Dashboard summaries
- Attendance reports
- Academic reports
- Audit logs and security improvements

---

# 9. Features Outside the Initial MVP

The following features are not included in the initial scope and may be considered for future versions:

- Course-wise attendance
- Online examination system
- Learning Management System (LMS)
- Assignment submission and file management
- Fee and financial management
- Library management
- Hostel and transportation management
- Parent portal
- Mobile application
- Advanced analytics and predictive reporting

---

# 10. Open Questions and Decisions

The following requirements need clarification before final implementation.

1. **Academic structure:** Will the university use a fixed semester system, trimester system, or configurable academic terms?
2. **Student enrollment:** Will students be enrolled individually by administrators or through bulk enrollment?
3. **Daily attendance:** What method will be used to verify attendance submission? Will it require a time window, a verification code, or another mechanism?
4. **Attendance policy:** How will late submissions and attendance corrections be handled?
5. **Grading policy:** What grading scale and GPA calculation rules will be used?
6. **Result publication:** Will results require approval by the Academic Office before publication?
7. **Teacher permissions:** Can teachers edit marks after submission, or will changes require administrative approval?
8. **Notifications:** Should notices trigger in-app notifications or email notifications?
9. **Administrative roles:** Which responsibilities belong to Academic Office, HR, and Super Admin?
10. **Academic progression:** Should the system automatically promote students to the next semester or require administrative approval?

---

# 11. Conclusion

The proposed University Academic Management System will provide a centralized platform for managing essential university academic operations.

The initial version will focus on administrative management, teacher academic activities, student self-service, daily attendance, academic results, and announcements.

This SRS is an initial draft intended to guide frontend design, system architecture, and subsequent requirement refinement. Requirements may be updated as the project develops and implementation decisions are finalized.