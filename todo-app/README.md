# Todo App - Cloud Deployment Project

A full-stack todo list application with CRUD operations, built with React frontend and Node.js/Express backend, using MongoDB database.

## 🏗️ Architecture

- **Frontend**: React with hooks, Axios for API calls
- **Backend**: Node.js with Express.js, RESTful API
- **Database**: MongoDB with Mongoose ODM
- **Deployment**:
  - Frontend: Vercel
  - Backend: Render.com
  - Database: MongoDB Atlas

## 🚀 Features

- ✅ Create new todos with title, description, and priority
- ✅ View all todos with sorting (incomplete first, then by priority)
- ✅ Update todo details and completion status
- ✅ Delete todos with confirmation
- ✅ Responsive design with modern UI
- ✅ Error handling and loading states
- ✅ Security features (rate limiting, helmet, CORS)

## 📁 Project Structure

```
todo-app/
├── backend/
│   ├── server.js          # Main server file with API routes
│   ├── package.json       # Backend dependencies
│   └── .env              # Environment variables
├── frontend/
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── TodoForm.js
│   │   │   ├── TodoList.js
│   │   │   └── TodoItem.js
│   │   ├── App.js         # Main App component
│   │   ├── App.css        # Styles
│   │   └── index.js       # React entry point
│   ├── public/
│   │   └── index.html     # HTML template
│   ├── package.json       # Frontend dependencies
│   └── .env              # Frontend environment variables
└── README.md             # This file
```

## 🛠️ Local Development Setup

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- Git

### Backend Setup

1. Navigate to backend directory:

   ```bash
   cd backend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Set up environment variables in `.env`:

   ```
   MONGODB_URI=mongodb://localhost:27017/todoapp
   PORT=5000
   NODE_ENV=development
   ```

4. Start the backend server:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Navigate to frontend directory:

   ```bash
   cd frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Set up environment variables in `.env`:

   ```
   REACT_APP_API_URL=http://localhost:5000
   ```

4. Start the React development server:
   ```bash
   npm start
   ```

### Testing Locally

- Backend will run on: http://localhost:5000
- Frontend will run on: http://localhost:3000
- Test API endpoints using browser or Postman

## 🌐 API Endpoints

| Method | Endpoint         | Description     |
| ------ | ---------------- | --------------- |
| GET    | `/api/todos`     | Get all todos   |
| GET    | `/api/todos/:id` | Get single todo |
| POST   | `/api/todos`     | Create new todo |
| PUT    | `/api/todos/:id` | Update todo     |
| DELETE | `/api/todos/:id` | Delete todo     |
| GET    | `/api/health`    | Health check    |

## 📊 Database Schema

```javascript
{
  "_id": "ObjectId",
  "title": "String (required, max 200 chars)",
  "description": "String (optional, max 500 chars)",
  "completed": "Boolean (default: false)",
  "priority": "String (low/medium/high, default: medium)",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## 🚀 Deployment Instructions

### 1. Database Setup (MongoDB Atlas)

1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Create database user and get connection string
4. Update MONGODB_URI in backend environment variables

### 2. Backend Deployment (Render.com)

1. Push code to GitHub repository
2. Create account at [Render.com](https://render.com)
3. Create new Web Service from GitHub repo (backend folder)
4. Set environment variables in Render dashboard
5. Deploy and get backend URL

### 3. Frontend Deployment (Vercel)

1. Create account at [Vercel](https://vercel.com)
2. Import project from GitHub (frontend folder)
3. Set REACT_APP_API_URL to your Render backend URL
4. Deploy and get frontend URL

## 🧪 Testing the Deployed App

1. Visit your deployed frontend URL
2. Test all CRUD operations:
   - Create a new todo
   - Mark todo as complete/incomplete
   - Edit todo details
   - Delete todo
3. Verify data persistence by refreshing the page

## 📝 Deployment Checklist

- [ ] MongoDB Atlas cluster created and configured
- [ ] Backend deployed to Render.com
- [ ] Frontend deployed to Vercel
- [ ] Environment variables configured correctly
- [ ] CORS settings updated for production
- [ ] All CRUD operations working
- [ ] Data persisting correctly

## 🔧 Technologies Used

- **Frontend**: React 18, Axios, CSS3
- **Backend**: Node.js, Express.js, Mongoose
- **Database**: MongoDB
- **Security**: Helmet, CORS, Rate Limiting
- **Deployment**: Vercel (Frontend), Render.com (Backend), MongoDB Atlas (Database)

## 📈 Future Enhancements

- User authentication and authorization
- Todo categories and tags
- Due dates and reminders
- File attachments
- Collaborative todos
- Mobile app version

## 🐛 Troubleshooting

### Common Issues

1. **CORS Errors**: Ensure backend CORS is configured for frontend domain
2. **Database Connection**: Check MongoDB URI and network access
3. **API Errors**: Verify environment variables are set correctly
4. **Build Failures**: Check package versions and dependencies

### Error Logs

- Check Render.com logs for backend issues
- Check Vercel deployment logs for frontend issues
- Use browser developer tools for client-side debugging

## 📞 Support

If you encounter any issues during setup or deployment, check the logs and error messages for specific details.

---

**Author**: [Your Name]  
**Date**: September 2025  
**Version**: 1.0.0
