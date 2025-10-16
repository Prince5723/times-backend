# TIME Magazine Backend API

**Production URL:** https://times-backend-2fhb.onrender.com  

**getTimeStories:** https://times-backend-2fhb.onrender.com/getTimeStories

**getImages:** https://times-backend-2fhb.onrender.com/getImages  

A Node.js backend service that scrapes TIME magazine's website to extract the latest stories and images, providing a REST API for consumption by frontend applications.

## 🚀 Features

- **Web Scraping**: Fetches latest articles and images from time.com
- **REST API**: Clean JSON endpoints for stories and images
- **Health Check**: Built-in health monitoring endpoint
- **CORS Enabled**: Cross-origin requests supported
- **Error Handling**: Comprehensive error handling and logging

## 📁 Project Structure

```
backend/
├── server.js          # Main HTTP server
├── time-scraper.js    # Web scraping logic
├── utils.js           # Utility functions
└── README.md          # This file
```

## 🛠️ Installation

1. **Prerequisites**
   - Node.js (v14 or higher)

2. **Clone and Setup**
   ```bash
   cd backend
   ```

## 🚀 Running the Server

### Local Development
```bash
node server.js
```

The server will start on `http://localhost:3000`

## 📡 API Endpoints

### Health Check
```http
GET /
```
**Response:**
```json
{
  "status": "healthy",
  "timestamp": "2025-01-27T10:30:45.123Z",
  "uptime": 3600.5,
  "version": "1.0.0",
  "endpoints": [
    "GET /getTimeStories - Get top 6 article titles and links",
    "GET /getImages - Get first 3 article images"
  ]
}
```

### Get Stories
```http
GET /getTimeStories
```
**Response:**
```json
[
  {
    "title": "Article Title Here",
    "link": "https://time.com/123456/article-slug/"
  },
  // ... up to 6 stories
]
```

### Get Images
```http
GET /getImages
```
**Response:**
```json
[
  "https://time.com/path/to/image1.jpg",
  "https://time.com/path/to/image2.jpg",
  "https://time.com/path/to/image3.jpg"
]
```

## 🔧 Configuration

### Scraping Configuration
- **Target URL**: `https://time.com`
- **Max Stories**: 6 articles
- **Max Images**: 3 images
- **Request Timeout**: Built-in Node.js timeouts

## 🏗️ Architecture

### Core Components

1. **server.js**
   - HTTP server setup
   - Route handling
   - CORS configuration
   - Error handling

2. **time-scraper.js**
   - HTML fetching from time.com
   - Story extraction using regex patterns
   - Image extraction and URL processing
   - Data cleaning and validation

3. **utils.js**
   - HTML entity decoding
   - Text sanitization utilities

### Data Flow
```
time.com → fetchTimeHTML() → extractStories()/extractImages() → JSON API → Frontend
```

## 🐛 Error Handling

The API includes comprehensive error handling:

- **500 Errors**: Scraping failures, network issues
- **404 Errors**: Invalid endpoints
- **JSON Responses**: All errors return structured JSON
- **Logging**: Console logging for debugging

**Error Response Format:**
```json
{
  "error": "Error description",
  "message": "Detailed error message"
}
```

## 🔒 Security Considerations

- **CORS**: Configured for cross-origin requests
- **Input Validation**: HTML content sanitization
- **HTTPS**: Use HTTPS in production environments
