# Frontend Engineer Take-Home Assessment

**Angular + REST APIs**

## Time Expectation

90–120 minutes total. **Please do not exceed 2 hours.**

## Submission Format

Return your work as a single ZIP file.

---

## Objective

Build a small Angular application that demonstrates your understanding of:

- Angular fundamentals
- Consuming RESTful APIs
- Application structure and maintainability
- Error handling and user experience

This assessment is not focused on visual design. Prioritize correctness, clarity, and good engineering practices.

---

## Technical Requirements

- Angular version 15 or newer
- TypeScript
- Project may be generated using Angular CLI
- No authentication is required, but clean API interaction is expected

---

## API / Data Source

You may choose **ONE** of the following:

### Option 1: Mock API

Using:
- Angular In-Memory Web API, or
- JSON Server

### Option 2: Public REST API

A publicly available REST API (document which one you use)

### API Requirements

The API must support:
- Retrieving a list of items (GET)
- Retrieving a single item by ID (GET)

### Example Domains

Choose any reasonable option:
- Users
- Products
- Orders
- Tickets

---

## Application Requirements

### 1. List View

- Fetch and display a list of items from the API
- Display a loading indicator while data is being retrieved
- Handle and display API errors gracefully

### 2. Detail View

- Navigate from the list to a detail page
- Use Angular routing with route parameters
- Fetch item details from the API

### 3. Filtering or Search

- Implement a simple filter or search mechanism
- Client-side filtering is acceptable

---

## Angular Expectations

Your implementation should demonstrate:

- Clear separation between components and services
- Use of HttpClient for API communication
- RxJS usage (observables, pipe, operators)
- Angular routing
- TypeScript interfaces or models that represent API responses

---

## Optional Enhancements (Not Required)

You may include any of the following if time permits:

- HTTP interceptor (e.g., logging or simulated auth header)
- OnPush change detection
- Standalone components
- Basic unit tests

---

## Submission Requirements

Submit a ZIP file containing the full Angular project.

### Expected Structure

```
/project-root
  /src
  angular.json
  package.json
  README.md
```

---

## README.md Requirements

Your README must include:

- Instructions to run the application
- Angular version used
- Description of the API or mock data source
- Any assumptions or tradeoffs you made
- What you would improve if you had more time

---

## Notes

- Focus on code quality and structure rather than visual design
- There is no single "correct" solution
- Clear communication and thoughtful decisions are valued

**Thank you for your time and effort.**