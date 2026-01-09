# Playwright UI & API Automation Framework

This framework automates UI testing for DemoQA Books Store and API testing for ReqRes.

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create `.env` file:**
   Create a `.env` file in the root directory with your credentials:
   ```
   DEMOQA_USERNAME=XXXXXX
   DEMOQA_PASSWORD=XXXXXXXX
   ```
   
   **Note:** The `.env` file is already in `.gitignore` to keep credentials secure. Never commit this file to version control.

## Test Structure

### UI Tests (`tests/ui/demoqa.spec.js`)
Automates the following workflow on DemoQA Books Store:
1. Navigate to https://demoqa.com/
2. Navigate to Books Store Application
3. Login with credentials (loaded from `.env`)
4. Validate username and logout button
5. Click on bookstore button
6. Search for "Learning JavaScript Design Patterns"
7. Validate search result
8. Extract and save Title, Author, and Publisher to `output/book-details.txt`
9. Logout

### API Tests (`tests/api/reqres.spec.js`)
Automates the following API operations on ReqRes:
1. Create a user and validate HTTP status code (201)
2. Fetch and store userId
3. Get created user details and validate
4. Update user's name and validate
5. Delete userId

## Running Tests

### Run all tests:
```bash
npm test
```

### Run UI tests only:
```bash
npm run test:ui
```

### Run API tests only:
```bash
npm run test:api
```

### Run with specific browser:
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
npx playwright test --project=api

```

## Output Files

- Book details are saved to: `output/book-details.txt`

## Security Notes

- Credentials are stored in `.env` file (not committed to git)
- The `.env` file is masked/hidden from version control
- Always use environment variables for sensitive data

## Important Notes

1. **Manual User Registration**: Before running UI tests, you need to manually create a user account on DemoQA Books Store with the credentials specified in `.env`.

2. **ReqRes API**: The ReqRes API is a mock API service. Created users are not persisted, so the "Get created user" test uses a known user ID (ID: 2) for validation purposes.

