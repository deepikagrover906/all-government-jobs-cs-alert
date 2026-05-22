# All Government Jobs & CS Alert

## Current State
No existing project. Starting fresh.

## Requested Changes (Diff)

### Add
- A full government jobs and CS (Common Service Center) alert website
- Top navigation/header with site name "All Government Jobs & CS Alert"
- Tab-based navigation with 9+ tabs:
  1. CSC (Common Service Centers)
  2. Sarkari Jobs
  3. Govt Scheme
  4. Admit Cards
  5. Results
  6. Offline Form
  7. Admission
  8. Haryana Jobs
  9. Center Jobs
  - Also: Answer Keys, Scholarships (as additional tabs or sub-sections)
- Each tab shows a list of job/alert cards with:
  - Title
  - Post name / category
  - Last date to apply
  - "Apply Now" / "Download" / "View" button links
  - Status badge (New, Active, Closed)
- A marquee/ticker at the top showing latest alerts
- A "Latest Updates" section on the homepage
- Responsive layout for mobile and desktop
- Search/filter functionality
- Footer with useful links and disclaimer

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan
1. Backend: Store job listings with fields for title, category, post date, last date, link, status, tab/category name
2. Backend: Support querying listings by category/tab
3. Backend: Support adding and retrieving announcements/alerts
4. Frontend: Header with site branding and marquee ticker
5. Frontend: Full tab system (CSC, Sarkari Jobs, Govt Scheme, Admit Cards, Results, Offline Form, Admission, Haryana Jobs, Center Jobs, Answer Keys, Scholarships)
6. Frontend: Each tab renders a table/card list of job entries with apply/download buttons
7. Frontend: Search bar to filter across all listings
8. Frontend: "New" badge on recent entries
9. Frontend: Footer with disclaimer
10. Frontend: Mobile-responsive layout
