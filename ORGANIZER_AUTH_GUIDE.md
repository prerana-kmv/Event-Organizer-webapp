# Organizer Authentication Guide

## Overview
The Event Organizer app now supports **multi-organizer authentication**, allowing multiple organizers to create and manage their own events independently.

## Features Implemented ✅

### 1. **Direct Authentication Access**
- Clicking "Organizer Mode" button goes directly to the login/signup page
- No passkey required - streamlined access for organizers

### 2. **Login/Signup System**
- Organizers can:
  - **Sign up** with name, email, and password (6+ characters)
  - **Login** with existing credentials
- Email validation and duplicate prevention
- Secure session management

### 3. **Event Ownership**
- Each event is associated with an `organizerId`
- Organizers only see and manage their own events
- Empty state shown when organizer has no events yet

### 4. **Data Persistence**
- All data stored in localStorage:
  - `eo_organizers_v1`: Organizer accounts
  - `eo_org_v1`: Active session
  - `eo_events_v1`: Events with organizerId
  - `eo_regs_v1`: Event registrations

## User Flow

### For New Organizers:
1. Click "Organizer Mode" button in navbar
2. Click "Sign Up" tab
3. Fill in:
   - Name
   - Email
   - Password (minimum 6 characters)
4. Click "Sign Up"
5. Automatically logged in and see Organizer Panel
6. Create events - they'll be associated with your account

### For Existing Organizers:
1. Click "Organizer Mode" button in navbar
2. Stay on "Login" tab
3. Enter email and password
4. Click "Login"
5. See only your own events in the panel

## Testing the Feature

### Test Case 1: New Organizer Signup
```
1. Start fresh (or clear localStorage)
2. Click "Organizer Mode"
3. Sign up as:
   - Name: "John Doe"
   - Email: "john@example.com"
   - Password: "password123"
5. Create an event (e.g., "Tech Talk")
6. Verify event appears in your panel
```

### Test Case 2: Multiple Organizers
```
1. Create event as organizer A (from Test Case 1)
2. Log out (refresh page)
3. Click "Organizer Mode" again
4. Sign up as organizer B:
   - Name: "Jane Smith"
   - Email: "jane@example.com"
   - Password: "securepass"
5. Verify you DON'T see organizer A's events
6. Create your own event
7. Log out and log back in as organizer A
8. Verify you only see your original event
```

### Test Case 3: Event Isolation
```
1. As organizer A, create 2 draft events
2. Publish 1 event
3. Log out
4. Log in as organizer B
5. Verify organizer B sees empty state
6. Create event as organizer B
7. Verify organizer B only sees their event
```

## Technical Details

### Modified Files:
- **src/types.ts**: Added `Organizer` type, enhanced `OrganizerSession` with `organizerId`
- **src/services/mockApi.ts**: Added `signupOrganizer()`, `loginOrganizer()`, `getOrganizerSession()`, `AuthResponse` interface
- **src/pages/OrganizerAuth.tsx**: NEW - Login/signup page with form validation
- **src/pages/Dashboard.tsx**: Added routing to OrganizerAuth after passkey success
- **src/components/OrganizerPanel.tsx**: Filters events by `organizerId`, shows empty state
- **src/components/CreateEventForm.tsx**: Accepts `organizerId` prop, includes it in event creation
- **src/components/Button.tsx**: Added `type` prop for form submission

### Key State Management:
```typescript
// Session stored in localStorage
interface OrganizerSession {
  active: boolean
  issuedAt: string
  organizerId?: string
  organizerName?: string
}

// Events filtered by organizerId
const myEvents = events.filter(e => e.organizerId === organizerId)
```

## Security Notes

⚠️ **This is a mock implementation for development:**
- Passwords are stored in plain text in localStorage
- No server-side validation
- Sessions don't expire
- Passkey is hardcoded

**For production, you MUST:**
- Use proper backend authentication (JWT, OAuth)
- Hash passwords (bcrypt, argon2)
- Implement session expiration
- Add rate limiting
- Use HTTPS
- Store sensitive data server-side

## Future Enhancements

Potential improvements:
- [ ] Email verification
- [ ] Password reset flow
- [ ] Profile management page
- [ ] Event analytics for organizers
- [ ] Co-organizer support (multiple organizers per event)
- [ ] Organizer dashboard with statistics
- [ ] Event registration notifications
- [ ] Export registration data

---

**Ready to test!** 🚀 Start the dev server with `npm run dev` and try creating multiple organizer accounts.
