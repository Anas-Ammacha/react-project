# React Frontend Integration with .NET Backend

## Installation

First, install axios (if PowerShell execution policy blocked npm, run PowerShell as Administrator and execute):
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
npm install axios
```

## Project Structure

```
src/
├── config/
│   └── api.config.js          # API endpoints configuration
├── services/
│   ├── authService.js         # JWT token management
│   ├── axiosInstance.js       # Axios instance with interceptors
│   └── api/
│       ├── authApi.js         # Authentication endpoints
│       ├── clientApi.js       # Client CRUD operations
│       ├── caseApi.js         # Case CRUD operations
│       ├── courtSessionApi.js # Court session operations
│       ├── fileApi.js         # File upload/download
│       └── index.js           # Export all APIs
├── utils/
│   └── ProtectedRoute.js      # Route protection HOC
└── hooks/
    └── useAuth.js             # Authentication hook
```

## Configuration

### 1. Update API Base URL

Edit `src/config/api.config.js` and change the BASE_URL to match your backend:

```javascript
const API_CONFIG = {
  BASE_URL: 'https://localhost:7000/api', // Change port to your backend port
  // ...
};
```

### 2. Backend CORS is Already Configured
Your backend already allows `http://localhost:3000` ✓

## Usage Examples

### Login Component

```javascript
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authApi } from '../services/api';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await authApi.login({ email, password });
      console.log('Login successful:', response);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Login failed');
    }
  };

  return (
    <form onSubmit={handleLogin}>
      {error && <div className="alert alert-danger">{error}</div>}
      <input 
        type="email" 
        value={email} 
        onChange={(e) => setEmail(e.target.value)} 
        placeholder="Email"
      />
      <input 
        type="password" 
        value={password} 
        onChange={(e) => setPassword(e.target.value)} 
        placeholder="Password"
      />
      <button type="submit">Login</button>
    </form>
  );
}
```

### Using useAuth Hook

```javascript
import React from 'react';
import useAuth from '../hooks/useAuth';

function Dashboard() {
  const { user, isAuthenticated, logout } = useAuth();

  if (!isAuthenticated) {
    return <div>Please login</div>;
  }

  return (
    <div>
      <h1>Welcome {user?.name || user?.email}</h1>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

### Fetch Clients

```javascript
import React, { useState, useEffect } from 'react';
import { clientApi } from '../services/api';

function ClientList() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = async () => {
    try {
      setLoading(true);
      const data = await clientApi.getAll();
      setClients(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch clients');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await clientApi.delete(id);
      fetchClients(); // Refresh list
    } catch (err) {
      alert('Failed to delete client');
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2>Clients</h2>
      <ul>
        {clients.map(client => (
          <li key={client.id}>
            {client.name} - {client.email}
            <button onClick={() => handleDelete(client.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
```

### Create Client

```javascript
import React, { useState } from 'react';
import { clientApi } from '../services/api';

function AddClient() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const newClient = await clientApi.create(formData);
      console.log('Client created:', newClient);
      alert('Client added successfully!');
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Name"
        value={formData.name}
        onChange={(e) => setFormData({...formData, name: e.target.value})}
      />
      <input
        type="email"
        placeholder="Email"
        value={formData.email}
        onChange={(e) => setFormData({...formData, email: e.target.value})}
      />
      <button type="submit">Add Client</button>
    </form>
  );
}
```

### Upload File

```javascript
import React, { useState } from 'react';
import { fileApi } from '../services/api';

function FileUpload() {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleUpload = async () => {
    if (!file) return;

    try {
      setUploading(true);
      const metadata = {
        caseId: 123,
        clientId: 456,
        description: 'Legal document'
      };
      
      const response = await fileApi.upload(file, metadata);
      console.log('File uploaded:', response);
      alert('File uploaded successfully!');
    } catch (err) {
      alert('Upload failed: ' + err.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <input 
        type="file" 
        onChange={(e) => setFile(e.target.files[0])} 
      />
      <button onClick={handleUpload} disabled={uploading}>
        {uploading ? 'Uploading...' : 'Upload'}
      </button>
    </div>
  );
}
```

### Protected Routes in App.js

```javascript
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ProtectedRoute from './utils/ProtectedRoute';
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';
import Admin from './components/Admin';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/admin" 
          element={
            <ProtectedRoute allowedRoles={['Admin']}>
              <Admin />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </BrowserRouter>
  );
}
```

## API Methods Available

### Authentication (`authApi`)
- `login(credentials)` - Login user
- `register(userData)` - Register new user
- `logout()` - Logout user
- `refreshToken()` - Refresh JWT token
- `getCurrentUser()` - Get current user data
- `isAuthenticated()` - Check if user is authenticated

### Clients (`clientApi`)
- `getAll()` - Get all clients
- `getById(id)` - Get client by ID
- `create(clientData)` - Create new client
- `update(id, clientData)` - Update client
- `delete(id)` - Delete client
- `search(searchTerm)` - Search clients

### Cases (`caseApi`)
- `getAll()` - Get all cases
- `getById(id)` - Get case by ID
- `create(caseData)` - Create new case
- `update(id, caseData)` - Update case
- `delete(id)` - Delete case
- `getByClientId(clientId)` - Get cases for specific client

### Court Sessions (`courtSessionApi`)
- `getAll()` - Get all sessions
- `getById(id)` - Get session by ID
- `create(sessionData)` - Create new session
- `update(id, sessionData)` - Update session
- `delete(id)` - Delete session
- `getByCaseId(caseId)` - Get sessions for specific case
- `getUpcoming()` - Get upcoming sessions

### Files (`fileApi`)
- `upload(file, metadata)` - Upload file
- `download(fileId)` - Download file
- `delete(fileId)` - Delete file

## Error Handling

All API calls return promises and should be wrapped in try-catch:

```javascript
try {
  const data = await clientApi.getAll();
  // Success
} catch (error) {
  // Error handling
  console.error('Error:', error);
  // error.message contains the error message
  // error can be an object from backend with specific error details
}
```

## Authentication Flow

1. User logs in → JWT token stored in localStorage
2. All subsequent API calls automatically include the token
3. If token expires → Automatically refreshes using refresh token
4. If refresh fails → User redirected to login page

## Important Notes

1. **Install axios**: Run `npm install axios` first
2. **Update BASE_URL**: Change the API URL in `api.config.js` to match your backend
3. **HTTPS Certificate**: If using self-signed certificate, you may need to accept it in browser
4. **Backend Port**: Make sure your .NET backend is running on the correct port
5. **Token expiration**: JWT tokens are automatically validated and refreshed

## Testing the Connection

1. Start your .NET backend
2. Start React app: `npm start`
3. Open browser console (F12)
4. Try logging in - check Network tab for API calls
5. Look for requests to `https://localhost:7000/api/...`
