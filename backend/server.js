const express = require("express");
const cors = require("cors");
const fs = require("fs");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const app = express();
app.use(cors());
app.use(express.json());

// JWT Secret key (in production, use environment variable)
const JWT_SECRET = "a-string-secret-at-least-256-bits-long";
const TOKEN_EXPIRY = "5m";

// File paths
const POST_FILE = "./data/posts.json";
const USER_FILE = "./data/users.json";

// Generic helpers
const readData = (file) => {
  try {
    return JSON.parse(fs.readFileSync(file, "utf-8"));
  } catch (err) {
    return [];
  }
};

const writeData = (file, data) => {
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
};

// Initialize data files if they don't exist
const initializeDataFiles = () => {
  if (!fs.existsSync("./data")) {
    fs.mkdirSync("./data");
  }
  
  const users = readData(USER_FILE);
  if (users.length === 0) {
    // Create a default admin user with hashed password
    const defaultUser = {
      id: 1,
      username: "admin",
      password: bcrypt.hashSync("admin123", 10),
      email: "admin@example.com",
      role: "admin"
    };
    writeData(USER_FILE, [defaultUser]);
  } else {
    // Migrate existing plain text passwords to hashed ones
    let needsUpdate = false;
    const updatedUsers = users.map(user => {
      // Check if password is not hashed (doesn't start with $2b$)
      if (user.password && !user.password.startsWith('$2b$')) {
        needsUpdate = true;
        console.log(`Migrating user ${user.username} from plain text to hashed password`);
        return {
          ...user,
          password: bcrypt.hashSync(user.password, 10)
        };
      }
      return user;
    });
    
    if (needsUpdate) {
      writeData(USER_FILE, updatedUsers);
      console.log("Password migration completed!");
    }
  }
};

// =======================
// AUTHENTICATION MIDDLEWARE
// =======================

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({ message: "Access token required" });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: "Invalid or expired token" });
    }
    req.user = user;
    next();
  });
};

// Middleware to check user role
const authorizeRole = (allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: "User not authenticated" });
    }
    
    if (allowedRoles.includes(req.user.role)) {
      next();
    } else {
      res.status(403).json({ message: "Insufficient permissions" });
    }
  };
};

// =======================
// AUTHENTICATION API
// =======================

// POST /api/login - User login
app.post("/api/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    
    if (!username || !password) {
      return res.status(400).json({ message: "Username and password are required" });
    }
    
    const users = readData(USER_FILE);
    const user = users.find(u => u.username === username);
    
    if (!user) {
      return res.status(401).json({ message: "Invalid username or password" });
    }
    
    // Support both plain text and hashed passwords
    let validPassword = false;
    
    // Check if password is hashed (starts with $2b$)
    const isHashed = user.password && user.password.startsWith('$2b$');
    
    if (isHashed) {
      // Compare with bcrypt for hashed passwords
      validPassword = bcrypt.compareSync(password, user.password);
    } else {
      // Direct comparison for plain text passwords
      validPassword = (password === user.password);
      
      // Automatically migrate plain password to hash
      if (validPassword) {
        user.password = bcrypt.hashSync(password, 10);
        const updatedUsers = users.map(u => 
          u.id === user.id ? user : u
        );
        writeData(USER_FILE, updatedUsers);
        console.log(`Migrated user ${username} to hashed password`);
      }
    }
    
    if (!validPassword) {
      return res.status(401).json({ message: "Invalid username or password" });
    }
    
    // Generate JWT token
    const token = jwt.sign(
      { 
        id: user.id, 
        username: user.username, 
        email: user.email,
        role: user.role 
      },
      JWT_SECRET,
      { expiresIn: TOKEN_EXPIRY }
    );
    
    // Return user info and token (excluding password)
    const { password: _, ...userWithoutPassword } = user;
    res.json({
      message: "Login successful",
      token,
      user: userWithoutPassword,
      expiresIn: TOKEN_EXPIRY
    });
  } catch (error) {
    res.status(500).json({ message: "Login failed", error: error.message });
  }
});

// POST /api/register - User registration
app.post("/api/register", async (req, res) => {
  try {
    const { username, password, email, role = "user" } = req.body;
    
    if (!username || !password || !email) {
      return res.status(400).json({ message: "Username, password, and email are required" });
    }
    
    const users = readData(USER_FILE);
    
    // Check if username already exists
    if (users.find(u => u.username === username)) {
      return res.status(400).json({ message: "Username already exists" });
    }
    
    // Check if email already exists
    if (users.find(u => u.email === email)) {
      return res.status(400).json({ message: "Email already exists" });
    }
    
    const lastId = users.length ? users[users.length - 1].id : 0;
    const hashedPassword = bcrypt.hashSync(password, 10);
    
    const newUser = {
      id: lastId + 1,
      username,
      password: hashedPassword,
      email,
      role: role || "user",
      createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    writeData(USER_FILE, users);
    
    // Generate token for new user
    const token = jwt.sign(
      { 
        id: newUser.id, 
        username: newUser.username, 
        email: newUser.email,
        role: newUser.role 
      },
      JWT_SECRET,
      { expiresIn: TOKEN_EXPIRY }
    );
    
    const { password: _, ...userWithoutPassword } = newUser;
    res.status(201).json({
      message: "Registration successful",
      token,
      user: userWithoutPassword
    });
  } catch (error) {
    res.status(500).json({ message: "Registration failed", error: error.message });
  }
});

// POST /api/logout - User logout (client-side token removal)
app.post("/api/logout", (req, res) => {
  res.json({ message: "Logout successful", status: "ok" });
});

// GET /api/verify - Verify token and get user info
app.get("/api/verify", authenticateToken, (req, res) => {
  res.json({ 
    valid: true, 
    user: req.user 
  });
});

// =======================
// PROTECTED POSTS API
// =======================

// GET all posts (public)
app.get("/posts", (req, res) => {
  res.json(readData(POST_FILE));
});

// GET single post (public)
app.get("/posts/:id", (req, res) => {
  const posts = readData(POST_FILE);
  const post = posts.find(p => p.id === parseInt(req.params.id));
  
  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }
  
  res.json(post);
});

// POST create post (requires authentication)
app.post("/posts", authenticateToken, (req, res) => {
  const posts = readData(POST_FILE);
  
  const lastId = posts.length ? posts[posts.length - 1].id : 0;
  
  const newPost = {
    id: lastId + 1,
    ...req.body,
    author: req.user.username,
    authorId: req.user.id,
    createdAt: new Date().toISOString()
  };
  
  posts.push(newPost);
  writeData(POST_FILE, posts);
  
  res.status(201).json(newPost);
});

// PUT update post (authenticated users can update their own posts only)
app.put("/posts/:id", authenticateToken, (req, res) => {
  let posts = readData(POST_FILE);
  const id = parseInt(req.params.id);
  let found = false;
  let isAuthorized = false;
  
  posts = posts.map((p) => {
    if (p.id === id) {
      found = true;
      // Check if user is author or admin
      if (p.authorId === req.user.id || req.user.role === 'admin') {
        isAuthorized = true;
        return { ...p, ...req.body, updatedAt: new Date().toISOString() };
      }
      return p;
    }
    return p;
  });
  
  if (!found) {
    return res.status(404).json({ message: "Post not found" });
  }
  
  if (!isAuthorized) {
    return res.status(403).json({ message: "You can only edit your own posts" });
  }
  
  writeData(POST_FILE, posts);
  res.json({ message: "Post Updated" });
});

// DELETE post - ANY AUTHENTICATED USER CAN DELETE ANY POST
app.delete("/posts/:id", authenticateToken, (req, res) => {
  let posts = readData(POST_FILE);
  const id = parseInt(req.params.id);
  const postToDelete = posts.find(p => p.id === id);
  
  if (!postToDelete) {
    return res.status(404).json({ message: "Post not found" });
  }
  
  // Allow ANY authenticated user to delete ANY post
  // No authorization check needed - all logged-in users can delete
  
  const newPosts = posts.filter((p) => p.id !== id);
  writeData(POST_FILE, newPosts);
  res.json({ 
    message: "Post Deleted Successfully",
    deletedBy: req.user.username,
    deletedPost: postToDelete
  });
});

// =======================
// PROTECTED USERS API (admin only)
// =======================

// GET all users (admin only)
app.get("/users", authenticateToken, (req, res) => {
  const users = readData(USER_FILE);
  // Remove passwords from response
  const usersWithoutPasswords = users.map(({ password, ...user }) => user);
  res.json(usersWithoutPasswords);
});

// GET single user (admin or self)
app.get("/users/:id", authenticateToken, (req, res) => {
  const users = readData(USER_FILE);
  const userId = parseInt(req.params.id);
  const user = users.find(u => u.id === userId);
  
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  
  // Allow access if admin or requesting own data
  if (req.user.role !== 'admin' && req.user.id !== userId) {
    return res.status(403).json({ message: "Access denied" });
  }
  
  const { password, ...userWithoutPassword } = user;
  res.json(userWithoutPassword);
});

// POST create user (admin only)
app.post("/users", authenticateToken, authorizeRole(['admin']), (req, res) => {
  const users = readData(USER_FILE);
  
  const { username, password, email, role = "user" } = req.body;
  
  if (!username || !password || !email) {
    return res.status(400).json({ message: "Username, password, and email are required" });
  }
  
  // Check if username already exists
  if (users.find(u => u.username === username)) {
    return res.status(400).json({ message: "Username already exists" });
  }
  
  const lastId = users.length ? users[users.length - 1].id : 0;
  const hashedPassword = bcrypt.hashSync(password, 10);
  
  const newUser = {
    id: lastId + 1,
    username,
    password: hashedPassword,
    email,
    role: role || "user",
    createdAt: new Date().toISOString()
  };
  
  users.push(newUser);
  writeData(USER_FILE, users);
  
  const { password: _, ...userWithoutPassword } = newUser;
  res.status(201).json(userWithoutPassword);
});

// PUT update user (admin or self)
app.put("/users/:id", authenticateToken, (req, res) => {
  let users = readData(USER_FILE);
  const userId = parseInt(req.params.id);
  let found = false;
  let isAuthorized = false;
  
  users = users.map((u) => {
    if (u.id === userId) {
      found = true;
      // Allow update if admin or updating own data
      if (req.user.role === 'admin' || req.user.id === userId) {
        isAuthorized = true;
        const updatedUser = { ...u, ...req.body, updatedAt: new Date().toISOString() };
        
        // If password is being updated, hash it
        if (req.body.password) {
          updatedUser.password = bcrypt.hashSync(req.body.password, 10);
        }
        
        return updatedUser;
      }
      return u;
    }
    return u;
  });
  
  if (!found) {
    return res.status(404).json({ message: "User not found" });
  }
  
  if (!isAuthorized) {
    return res.status(403).json({ message: "You can only edit your own account" });
  }
  
  writeData(USER_FILE, users);
  
  // Return user without password
  const updatedUser = users.find(u => u.id === userId);
  const { password, ...userWithoutPassword } = updatedUser;
  res.json({ message: "User Updated", user: userWithoutPassword });
});

// DELETE user (admin only)
app.delete("/users/:id", authenticateToken, authorizeRole(['admin']), (req, res) => {
  let users = readData(USER_FILE);
  const userId = parseInt(req.params.id);
  
  // Prevent admin from deleting themselves
  if (userId === req.user.id) {
    return res.status(400).json({ message: "Cannot delete your own account" });
  }
  
  const newUsers = users.filter((u) => u.id !== userId);
  
  if (users.length === newUsers.length) {
    return res.status(404).json({ message: "User not found" });
  }
  
  writeData(USER_FILE, newUsers);
  res.json({ message: "User Deleted" });
});

// =======================
// ADDITIONAL PROTECTED ROUTES
// =======================

// GET current user profile (requires authentication)
app.get("/api/profile", authenticateToken, (req, res) => {
  const users = readData(USER_FILE);
  const user = users.find(u => u.id === req.user.id);
  
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  
  const { password, ...userWithoutPassword } = user;
  res.json(userWithoutPassword);
});

// PUT update current user profile (requires authentication)
app.put("/api/profile", authenticateToken, (req, res) => {
  let users = readData(USER_FILE);
  let found = false;
  
  users = users.map((u) => {
    if (u.id === req.user.id) {
      found = true;
      const updatedUser = { ...u, ...req.body, updatedAt: new Date().toISOString() };
      
      // If password is being updated, hash it
      if (req.body.password) {
        updatedUser.password = bcrypt.hashSync(req.body.password, 10);
      }
      
      return updatedUser;
    }
    return u;
  });
  
  if (!found) {
    return res.status(404).json({ message: "User not found" });
  }
  
  writeData(USER_FILE, users);
  
  const updatedUser = users.find(u => u.id === req.user.id);
  const { password, ...userWithoutPassword } = updatedUser;
  res.json({ message: "Profile updated", user: userWithoutPassword });
});

// =======================

// Initialize data files
initializeDataFiles();

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:5000`);
  console.log(`Default admin credentials: username: admin, password: admin123`);
  console.log(`Note: System automatically migrates plain text passwords to hashed format`);
});