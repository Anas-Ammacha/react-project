# Backend Integration Guide

## On Backend Device - Quick Setup

### Step 1: Backend Configuration

**Add CORS in Program.cs:**
```csharp
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp", policy =>
    {
        policy.WithOrigins("http://localhost:3000")
              .AllowAnyHeader()
              .AllowAnyMethod()
              .AllowCredentials();
    });
});

app.UseCors("AllowReactApp");
```

**Run Backend:**
```bash
dotnet run
```
Note the URL (e.g., https://localhost:7000)

---

### Step 2: Frontend Setup

**1. Update BASE_URL in `src/config/api.config.js`:**
```javascript
BASE_URL: 'https://localhost:7000/api',  // Change to your backend URL
```

**2. Install & Run:**
```bash
cd d:\junior
npm install
npm start
```

---

### Step 3: SSL Certificate (if needed)
```bash
dotnet dev-certs https --trust
```

---

## API Services Ready to Use:

✅ authApi - Login/Register  
✅ clientApi - Client CRUD + Files  
✅ caseApi - Case CRUD + Files  
✅ courtSessionApi - Sessions CRUD  
✅ dashboardApi - Dashboard data  
✅ categoryApi - Categories  
✅ templateApi - Templates  

---

## Next: Update Components

Replace mock data with real API calls. Example:

```javascript
import { dashboardApi } from '../services/api';

useEffect(() => {
  const fetchData = async () => {
    const cases = await dashboardApi.getRecentCases();
    setCases(cases);
  };
  fetchData();
}, []);
```
