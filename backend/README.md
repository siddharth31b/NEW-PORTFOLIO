# Portfolio Backend API

A comprehensive Node.js/Express backend for Siddharth Belgahe's portfolio website.

## Features

- **Contact Form API** - Handle contact form submissions with email notifications
- **Project Management** - CRUD operations for portfolio projects
- **File Upload** - Handle resume and project file uploads
- **Email Service** - Automated email responses and notifications
- **Database Integration** - MongoDB with Mongoose ODM
- **Security** - Rate limiting, CORS, and input validation

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **Nodemailer** - Email service
- **Multer** - File upload handling
- **Helmet** - Security middleware

## Installation

1. **Clone and navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```

4. **Configure your .env file**
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/portfolio
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-app-password
   EMAIL_FROM=your-email@gmail.com
   EMAIL_TO=your-receiving-email@gmail.com
   ```

5. **Start MongoDB** (Make sure MongoDB is running)

6. **Start the server**
   ```bash
   # Development
   npm run dev

   # Production
   npm start
   ```

## API Endpoints

### Contact Form
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all messages (Admin)
- `GET /api/contact/:id` - Get single message (Admin)
- `PUT /api/contact/:id/read` - Mark as read (Admin)
- `DELETE /api/contact/:id` - Delete message (Admin)

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/featured` - Get featured projects
- `GET /api/projects/categories` - Get project categories
- `GET /api/projects/:id` - Get single project
- `POST /api/projects` - Create project (Admin)
- `PUT /api/projects/:id` - Update project (Admin)
- `DELETE /api/projects/:id` - Delete project (Admin)

## Usage Examples

### Submit Contact Form
```javascript
// Frontend JavaScript
const submitContact = async (formData) => {
  const response = await fetch('http://localhost:5000/api/contact', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(formData)
  });
  
  const result = await response.json();
  return result;
};
```

### Get Projects
```javascript
// Frontend JavaScript
const getProjects = async () => {
  const response = await fetch('http://localhost:5000/api/projects');
  const data = await response.json();
  return data.data;
};
```

## Database Schema

### Contact Messages
- name (required)
- email (required)
- subject (required)
- message (required)
- isRead (default: false)
- timestamps

### Projects
- title (required)
- description (required)
- technologies (array)
- imageUrl
- projectUrl
- githubUrl
- category
- featured (default: false)
- order
- timestamps

## Security Features

- Rate limiting (100 requests per 15 minutes)
- CORS configuration
- Input validation
- Helmet security headers
- File upload restrictions

## Email Configuration

1. **Gmail Setup**:
   - Enable 2-factor authentication
   - Generate app password
   - Use app password in EMAIL_PASS

2. **Other Providers**:
   - Update EMAIL_HOST and EMAIL_PORT accordingly

## File Upload

- Max file size: 5MB
- Supported formats: images, PDFs
- Uploads stored in `/uploads` directory

## Testing

Test the API using tools like:
- Postman
- Thunder Client (VS Code extension)
- Frontend integration

## Deployment

### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel --prod`

### Heroku
1. Install Heroku CLI
2. Create Procfile: `web: node server.js`
3. Deploy using Heroku CLI

### DigitalOcean
1. Use Docker container
2. Set up MongoDB Atlas
3. Configure environment variables

## Troubleshooting

### Common Issues
1. **MongoDB connection**: Ensure MongoDB is running
2. **Email not sending**: Check email credentials
3. **CORS errors**: Update FRONTEND_URL in .env
4. **File upload issues**: Check upload directory permissions

## Support

For issues or questions, please create an issue or contact through the portfolio contact form.
