# 📺 TubeNode — YouTube Clone Backend API

A full-featured **YouTube-like backend REST API** built with **Node.js**, **Express**, **MongoDB**, and **Cloudinary**. Supports user authentication, video uploads, comments, likes, playlists, subscriptions, tweets, and a channel dashboard.

---

##  Features

-  **JWT Authentication** — Secure login/logout with access tokens and HTTP-only cookies
-  **Video Management** — Upload, update, delete, and toggle publish status of videos
-  **Cloudinary Integration** — Automatic upload of videos and thumbnails to the cloud
-  **Comments** — Add, update, and delete comments on videos
-  **Likes** — Toggle likes on videos, comments, and tweets
-  **Playlists** — Create playlists and add/remove videos
-  **Subscriptions** — Subscribe/unsubscribe to channels
-  **Tweets** — Short text posts (like Twitter/X)
-  **Dashboard** — Channel stats (total views, subscribers, videos, likes)

---

##  Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | Runtime environment |
| Express.js v5 | Web framework |
| MongoDB | Database |
| Mongoose | MongoDB ODM |
| Cloudinary | Cloud media storage |
| JWT | Authentication tokens |
| Bcrypt | Password hashing |
| Multer | File upload handling |
| Nodemon | Development auto-restart |

---

##  Project Structure

```
tubenode/
├── public/
│   └── temp/              # Temporary file storage for uploads
├── src/
│   ├── controllers/       # Business logic for each route
│   │   ├── user.controller.js
│   │   ├── video.controller.js
│   │   ├── comment.controller.js
│   │   ├── like.controller.js
│   │   ├── playlist.controller.js
│   │   ├── subscription.controller.js
│   │   ├── tweet.controller.js
│   │   └── dashboard.controller.js
│   ├── db/
│   │   └── index.js       # MongoDB connection
│   ├── middlewares/
│   │   ├── auth.middleware.js   # JWT verification
│   │   └── multer.middleware.js # File upload config
│   ├── models/
│   │   ├── user.model.js
│   │   ├── video.model.js
│   │   ├── comment.model.js
│   │   ├── like.model.js
│   │   ├── playlist.model.js
│   │   ├── subscription.model.js
│   │   └── tweet.model.js
│   ├── routes/
│   │   ├── healthcheck.routes.js
│   │   ├── user.routes.js
│   │   ├── video.routes.js
│   │   ├── comment.routes.js
│   │   ├── like.routes.js
│   │   ├── playlist.routes.js
│   │   ├── subscription.routes.js
│   │   ├── tweet.routes.js
│   │   └── dashboard.routes.js
│   ├── utils/
│   │   ├── ApiError.js
│   │   ├── ApiResponse.js
│   │   ├── asyncHandler.js
│   │   └── cloudinary.js
│   ├── app.js             # Express app setup
│   └── server.js          # Entry point
├── .env                   # Environment variables (DO NOT COMMIT)
├── .gitignore
└── package.json
```

---

##  Installation & Setup

### Prerequisites
Make sure you have the following installed on your system:
- [Node.js](https://nodejs.org/) (v18 or higher)
- [MongoDB](https://www.mongodb.com/try/download/community) (running locally) OR a [MongoDB Atlas](https://www.mongodb.com/atlas) connection string
- A free [Cloudinary](https://cloudinary.com/) account

---

### Step 1 — Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/tubenode.git
cd tubenode
```

---

### Step 2 — Install Dependencies

```bash
npm install
```

---

### Step 3 — Create Your `.env` File

Create a file named `.env` in the root of the project and add these variables:

```env
# Server
PORT=8000
CORS_ORIGIN=*

# MongoDB — use localhost for local DB, or your Atlas connection string
MONGODB_URI=mongodb://localhost:27017/tubenode

# Cloudinary — get these from your Cloudinary dashboard
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# JWT — use any long random strings for security
ACCESS_TOKEN_SECRET=your_access_token_secret_key_here
ACCESS_TOKEN_EXPIRY=1d
REFRESH_TOKEN_SECRET=your_refresh_token_secret_key_here
REFRESH_TOKEN_EXPIRY=10d
```

>  **Never commit your `.env` file to GitHub!** Make sure `.env` is listed in your `.gitignore`.

---

### Step 4 — Create the Temp Folder

Multer needs a temporary folder to store uploaded files before they are sent to Cloudinary:

```bash
mkdir -p public/temp
```

---

### Step 5 — Start the Server

**For development (with auto-restart on file changes):**
```bash
npm run dev
```

**For production:**
```bash
npm start
```

You should see this in your terminal:
```
MongoDB Connected !! DB HOST: localhost
 Server is running at http://localhost:8000
```

---

##  API Endpoints

> Base URL: `http://localhost:8000/api/v1`
> 
>  = Requires `Authorization: Bearer <accessToken>` header

---

###  Users `/api/v1/users`

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/register` |  | Register a new user |
| POST | `/login` |  | Login and get access token |
| POST | `/logout` |  | Logout current user |
| GET | `/current-user` |  | Get logged-in user's details |
| POST | `/change-password` |  | Change your password |
| PATCH | `/update-account` |  | Update fullName and email |
| PATCH | `/avatar` |  | Update profile avatar |
| GET | `/c/:username` |  | Get any channel's public profile |
| GET | `/history` |  | Get your watch history |

---

### 🎬 Videos `/api/v1/videos`

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/` |  | Get all published videos |
| POST | `/?title=...&description=...` |  | Upload a new video (form-data) |
| GET | `/:videoId` |  | Get a single video by ID |
| PATCH | `/:videoId` |  | Update video title/description |
| DELETE | `/:videoId` |  | Delete a video |
| PATCH | `/toggle/publish/:videoId` |  | Toggle publish/unpublish |

---

### 💬 Comments `/api/v1/comments`

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/:videoId` |  | Get all comments for a video |
| POST | `/:videoId` |  | Add a comment to a video |
| PATCH | `/c/:commentId` |  | Update a comment |
| DELETE | `/c/:commentId` |  | Delete a comment |

---

###  Likes `/api/v1/likes`

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/toggle/v/:videoId` |  | Like/Unlike a video |
| POST | `/toggle/c/:commentId` |  | Like/Unlike a comment |
| POST | `/toggle/t/:tweetId` |  | Like/Unlike a tweet |
| GET | `/videos` |  | Get all liked videos |

---

###  Tweets `/api/v1/tweets`

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/` |  | Create a tweet |
| GET | `/user/:userId` |  | Get all tweets by a user |
| PATCH | `/:tweetId` |  | Update a tweet |
| DELETE | `/:tweetId` |  | Delete a tweet |

---

###  Subscriptions `/api/v1/subscriptions`

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/c/:channelId` |  | Subscribe/Unsubscribe to a channel |
| GET | `/c/:channelId` |  | Get all subscribers of a channel |
| GET | `/u/:userId` |  | Get all channels a user subscribed to |

---

###  Playlists `/api/v1/playlists`

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/` |  | Create a new playlist |
| GET | `/:playlistId` |  | Get a playlist by ID |
| GET | `/user/:userId` |  | Get all playlists of a user |
| PATCH | `/add/:videoId/:playlistId` |  | Add a video to a playlist |
| PATCH | `/remove/:videoId/:playlistId` |  | Remove a video from a playlist |
| DELETE | `/:playlistId` |  | Delete a playlist |

---

###  Dashboard `/api/v1/dashboard`

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/stats` |  | Get channel stats (views, subs, videos, likes) |
| GET | `/videos` |  | Get all videos uploaded by you |

---

### 🏥 Healthcheck `/api/v1/healthcheck`

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/` |  | Check if server is running |

---

##  Testing with Postman

1. Register a user using `POST /api/v1/users/register`
2. Login using `POST /api/v1/users/login` and copy the `accessToken` from the response
3. For all  protected routes, go to the **Auth** tab in Postman, select **Bearer Token**, and paste your `accessToken`
4. To upload a video, use `POST /api/v1/videos?title=MyTitle&description=MyDesc` with `form-data` body containing `videoFile` (File type) and `thumbnail` (File type)

---

##  Pushing to GitHub

### Step 1 — Create a `.gitignore` file

Create a `.gitignore` file in the root of the project with this content:

```gitignore
node_modules/
.env
public/temp/*
!public/temp/.gitkeep
*.log
dist/
```

### Step 2 — Create a `.gitkeep` in the temp folder

```bash
echo. > public/temp/.gitkeep
```

### Step 3 — Initialize Git and make the first commit

```bash
git init
git add .
git commit -m "Initial commit — TubeNode backend API"
```

### Step 4 — Create a new repository on GitHub

1. Go to [github.com](https://github.com) and log in
2. Click the **`+`** button in the top right → **New repository**
3. Name it `tubenode`
4. Set it to **Public** or **Private** (your choice)
5. **DO NOT** check "Add a README file" (we already have one)
6. Click **Create repository**

### Step 5 — Link and push your code

GitHub will show you these commands after creating the repo. Run them in your terminal:

```bash
git remote add origin https://github.com/YOUR_USERNAME/tubenode.git
git branch -M main
git push -u origin main
```

 Your project is now live on GitHub!

---

##  Security Notes

- **Never push your `.env` file** — it contains your secret keys and Cloudinary credentials
- Passwords are hashed using **bcrypt** before being stored in the database
- JWTs are signed with a secret key and expire after **1 day** (access token) / **10 days** (refresh token)
- File uploads are validated and stored on Cloudinary — no files are permanently stored on the server

---

##  Author

DARSHAN SALUNKE — [GitHub](https://github.com/treee27) | [LinkedIn](https://www.linkedin.com/in/darshsalunke)
Built with ❤️ using Node.js, Express, MongoDB, and Cloudinary.

---

##  License

This project is licensed under the **ISC License**.
