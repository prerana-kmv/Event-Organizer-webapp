// Runtime placeholders for types used across the app. These are not strict checks
// but provide named exports to prevent import errors after removing TypeScript.

export const EventStatus = {
  DRAFT: 'draft',
  PUBLISHED: 'published'
}

export const EventType = {
  INDIVIDUAL: 'individual',
  TEAM: 'team'
}

// No runtime enforcement; the app expects plain JS objects for events/registrations
export default {}
