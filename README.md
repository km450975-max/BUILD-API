# NGO Donation Management System - RESTful API

## Project Information

**Project Name:** NGO Donation Management System  
**Author:** Kamal Kumar Mandal  
**Student ID:** 2410412050  
**Technology Stack:** Node.js, Express.js  
**Storage:** In-memory (JavaScript arrays/objects)

## Overview

This is a RESTful API for managing NGO donation operations. The API provides endpoints for managing donors, beneficiaries, campaigns, donations, and announcements. The system uses in-memory storage (JavaScript arrays and objects) for data persistence during development and testing.

## Project Structure

```
Build API/
│
├── server.js                 # Main server file
├── package.json              # Project dependencies
├── .gitignore               # Git ignore file
├── README.md                # Documentation
│
├── routes/                  # API route definitions
│   ├── donorRoutes.js
│   ├── beneficiaryRoutes.js
│   ├── campaignRoutes.js
│   ├── donationRoutes.js
│   └── announcementRoutes.js
│
├── controllers/             # Business logic controllers
│   ├── donorController.js
│   ├── beneficiaryController.js
│   ├── campaignController.js
│   ├── donationController.js
│   └── announcementController.js
│
└── data/                    # In-memory data storage
    └── storage.js
```

## Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start the Server**
   ```bash
   npm start
   ```
   
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

3. **Server will run on:** `http://localhost:5000`

## API Endpoints

### Base URL
```
http://localhost:5000/api
```

---

## 1. Donors API

### Get All Donors
- **Endpoint:** `GET /api/donors`
- **Description:** Retrieve all donors
- **Response:**
  ```json
  {
    "success": true,
    "count": 2,
    "data": [
      {
        "id": 1,
        "name": "John Doe",
        "email": "john.doe@example.com",
        "phone": "+1234567890",
        "address": "123 Main St, City, Country",
        "donationHistory": [],
        "createdAt": "2024-01-01T00:00:00.000Z",
        "updatedAt": "2024-01-01T00:00:00.000Z"
      }
    ]
  }
  ```

### Get Single Donor by ID
- **Endpoint:** `GET /api/donors/:id`
- **Description:** Retrieve a specific donor by ID
- **Example:** `GET /api/donors/1`
- **Response:**
  ```json
  {
    "success": true,
    "data": {
      "id": 1,
      "name": "John Doe",
      "email": "john.doe@example.com",
      "phone": "+1234567890",
      "address": "123 Main St, City, Country",
      "donationHistory": [],
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  }
  ```

### Create New Donor
- **Endpoint:** `POST /api/donors`
- **Description:** Create a new donor
- **Request Body:**
  ```json
  {
    "name": "Jane Doe",
    "email": "jane.doe@example.com",
    "phone": "+1234567894",
    "address": "789 Maple St, City, Country"
  }
  ```
- **Response:**
  ```json
  {
    "success": true,
    "message": "Donor created successfully",
    "data": {
      "id": 3,
      "name": "Jane Doe",
      "email": "jane.doe@example.com",
      "phone": "+1234567894",
      "address": "789 Maple St, City, Country",
      "donationHistory": [],
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  }
  ```

### Update Donor
- **Endpoint:** `PUT /api/donors/:id`
- **Description:** Update an existing donor
- **Example:** `PUT /api/donors/1`
- **Request Body:**
  ```json
  {
    "name": "John Updated",
    "phone": "+1234567899"
  }
  ```
- **Response:**
  ```json
  {
    "success": true,
    "message": "Donor updated successfully",
    "data": {
      "id": 1,
      "name": "John Updated",
      "email": "john.doe@example.com",
      "phone": "+1234567899",
      "address": "123 Main St, City, Country",
      "donationHistory": [],
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T12:00:00.000Z"
    }
  }
  ```

### Delete Donor
- **Endpoint:** `DELETE /api/donors/:id`
- **Description:** Delete a donor
- **Example:** `DELETE /api/donors/1`
- **Response:**
  ```json
  {
    "success": true,
    "message": "Donor deleted successfully",
    "data": {
      "id": 1,
      "name": "John Doe",
      "email": "john.doe@example.com",
      "phone": "+1234567890",
      "address": "123 Main St, City, Country",
      "donationHistory": [],
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  }
  ```

---

## 2. Beneficiaries API

### Get All Beneficiaries
- **Endpoint:** `GET /api/beneficiaries`
- **Description:** Retrieve all beneficiaries

### Get Single Beneficiary by ID
- **Endpoint:** `GET /api/beneficiaries/:id`
- **Description:** Retrieve a specific beneficiary by ID

### Create New Beneficiary
- **Endpoint:** `POST /api/beneficiaries`
- **Request Body:**
  ```json
  {
    "name": "Alice Johnson",
    "email": "alice@example.com",
    "phone": "+1234567892",
    "address": "789 Pine Rd, City, Country",
    "program": "Education Support",
    "status": "Active"
  }
  ```

### Update Beneficiary
- **Endpoint:** `PUT /api/beneficiaries/:id`
- **Description:** Update an existing beneficiary

### Delete Beneficiary
- **Endpoint:** `DELETE /api/beneficiaries/:id`
- **Description:** Delete a beneficiary

---

## 3. Campaigns API

### Get All Campaigns
- **Endpoint:** `GET /api/campaigns`
- **Description:** Retrieve all campaigns

### Get Single Campaign by ID
- **Endpoint:** `GET /api/campaigns/:id`
- **Description:** Retrieve a specific campaign by ID

### Create New Campaign
- **Endpoint:** `POST /api/campaigns`
- **Request Body:**
  ```json
  {
    "title": "Education for All",
    "description": "Supporting education for underprivileged children",
    "goalAmount": 50000,
    "startDate": "2024-01-01T00:00:00.000Z",
    "endDate": "2024-04-01T00:00:00.000Z",
    "status": "Active"
  }
  ```

### Update Campaign
- **Endpoint:** `PUT /api/campaigns/:id`
- **Description:** Update an existing campaign

### Delete Campaign
- **Endpoint:** `DELETE /api/campaigns/:id`
- **Description:** Delete a campaign

---

## 4. Donations API

### Get All Donations
- **Endpoint:** `GET /api/donations`
- **Description:** Retrieve all donations

### Get Single Donation by ID
- **Endpoint:** `GET /api/donations/:id`
- **Description:** Retrieve a specific donation by ID

### Create New Donation
- **Endpoint:** `POST /api/donations`
- **Request Body:**
  ```json
  {
    "donorId": 1,
    "campaignId": 1,
    "amount": 5000,
    "type": "One-time",
    "status": "Completed",
    "notes": "Education support donation"
  }
  ```
- **Note:** Creating a donation automatically updates the campaign's `currentAmount`

### Update Donation
- **Endpoint:** `PUT /api/donations/:id`
- **Description:** Update an existing donation

### Delete Donation
- **Endpoint:** `DELETE /api/donations/:id`
- **Description:** Delete a donation
- **Note:** Deleting a donation automatically updates the campaign's `currentAmount`

---

## 5. Announcements API

### Get All Announcements
- **Endpoint:** `GET /api/announcements`
- **Description:** Retrieve all announcements

### Get Single Announcement by ID
- **Endpoint:** `GET /api/announcements/:id`
- **Description:** Retrieve a specific announcement by ID

### Create New Announcement
- **Endpoint:** `POST /api/announcements`
- **Request Body:**
  ```json
  {
    "title": "New Campaign Launch",
    "content": "We are excited to announce our new Education for All campaign!",
    "category": "Campaign",
    "status": "Published"
  }
  ```

### Update Announcement
- **Endpoint:** `PUT /api/announcements/:id`
- **Description:** Update an existing announcement

### Delete Announcement
- **Endpoint:** `DELETE /api/announcements/:id`
- **Description:** Delete an announcement

---

## Error Handling

All endpoints return consistent error responses:

### 400 Bad Request
```json
{
  "success": false,
  "message": "Please provide name, email, and phone"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Donor with ID 999 not found"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Error fetching donors",
  "error": "Error message details"
}
```

---

## Testing with Postman

### Sample Postman Collection

1. **Get All Donors**
   - Method: `GET`
   - URL: `http://localhost:5000/api/donors`

2. **Create Donor**
   - Method: `POST`
   - URL: `http://localhost:5000/api/donors`
   - Headers: `Content-Type: application/json`
   - Body (raw JSON):
     ```json
     {
       "name": "Test Donor",
       "email": "test@example.com",
       "phone": "+1234567890",
       "address": "Test Address"
     }
     ```

3. **Get Single Donor**
   - Method: `GET`
   - URL: `http://localhost:5000/api/donors/1`

4. **Update Donor**
   - Method: `PUT`
   - URL: `http://localhost:5000/api/donors/1`
   - Headers: `Content-Type: application/json`
   - Body (raw JSON):
     ```json
     {
       "name": "Updated Name"
     }
     ```

5. **Delete Donor**
   - Method: `DELETE`
   - URL: `http://localhost:5000/api/donors/1`

---

## Features

✅ **CRUD Operations** - Full Create, Read, Update, Delete support for all entities  
✅ **RESTful Design** - Follows REST API best practices  
✅ **Error Handling** - Comprehensive error handling with meaningful messages  
✅ **Input Validation** - Validates required fields and data types  
✅ **Express Router** - Clean route organization using Express Router  
✅ **Modular Structure** - Separated routes, controllers, and data storage  
✅ **CORS Support** - Cross-origin resource sharing enabled  
✅ **JSON Responses** - Consistent JSON response format  

---

## Notes

- **In-Memory Storage:** Data is stored in JavaScript arrays/objects and will be lost when the server restarts
- **ID Generation:** IDs are auto-incremented using a counter system
- **Campaign Updates:** Donations automatically update campaign `currentAmount` when created, updated, or deleted
- **Email Uniqueness:** Donor and beneficiary emails must be unique

---

## Dependencies

- **express** - Web framework for Node.js
- **cors** - Cross-origin resource sharing middleware
- **dotenv** - Environment variable management

## Development Dependencies

- **nodemon** - Auto-reload server during development

---

## Author

**Kamal Kumar Mandal**  
Student ID: 2410412050

---

## License

ISC

