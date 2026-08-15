# Changelog

All notable changes to the Daffodil Hostel Management System are tracked in this file.

## [v1.0.0] - Release

First stable release of the project. This version is functionally complete for the core hostel workflow: a student can create an account, sign in, book a room, edit their profile, and read hostel notices, while an admin can manage rooms, residents, and notices.

### Added
- Email/password and Google authentication on the sign in page
- Forgot password flow with a Firebase reset email
- Student registration with an auto-created Firestore profile
- Dashboard with live room status, account summary, and hostel notices
- Room booking page with real-time seat availability and transaction-safe booking
- Booking cancellation from the room booking page
- Editable student profile (name, phone, department, student ID)
- Admin panel for adding rooms, publishing notices, and viewing all residents
- Responsive sidebar navigation with a mobile toggle menu
- Orange branded UI theme applied across every page

### Notes
- This is the version tagged as `v1.0.0` in the repository.
