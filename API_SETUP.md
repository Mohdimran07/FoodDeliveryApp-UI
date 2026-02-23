# 🔗 API URL Configuration Guide

## Problem

If your backend works in Postman but not in the app, it's likely an **API URL configuration issue**.

---

## Solution

### Step 1: Find Your Machine's IP Address

**Windows:**
1. Open Command Prompt
2. Run: `ipconfig`
3. Look for "IPv4 Address" under your network adapter
4. Example: `192.168.1.100`

**Mac/Linux:**
1. Open Terminal
2. Run: `ifconfig`
3. Look for "inet" address
4. Example: `192.168.1.100`

### Step 2: Update API URL in Frontend

Edit: `src/services/apiClient.ts`

**Line 7:**
```typescript
const API_BASE_URL = "http://192.168.1.100:5000/api"; // Change to YOUR IP
```

Replace `192.168.1.100` with your actual machine IP address.

---

## Different Scenarios

### Scenario 1: Testing on Physical Device or Expo App

**Use your machine's local IP:**
```typescript
const API_BASE_URL = "http://192.168.1.100:5000/api";
```

### Scenario 2: Testing on Android Emulator

**Use the special emulator IP:**
```typescript
const API_BASE_URL = "http://10.0.2.2:5000/api";
```

### Scenario 3: Testing on iOS Simulator (Mac)

**Use your machine's local IP:**
```typescript
const API_BASE_URL = "http://192.168.1.100:5000/api";
```

### Scenario 4: Production Server

**Use your server domain:**
```typescript
const API_BASE_URL = "https://api.yourdomain.com";
```

---

## Verification Steps

### 1. Check Backend is Running
```bash
npm run dev
# Should show: "Server running on port 5000"
```

### 2. Test Endpoint in Terminal

Replace `192.168.1.100` with your actual IP:

```bash
curl -X GET http://192.168.1.100:5000/api/restaurants
```

Should return restaurant data.

### 3. Check Logs in Terminal

When you make a request from the app, you should see logs:

**In app terminal (Expo):**
```
API Request: {
  url: /auth/register
  method: post
  baseURL: http://192.168.1.100:5000/api
  hasToken: false
}
```

**In backend terminal:**
```
POST /api/auth/register 201 5ms
```

### 4. Network Connectivity

Make sure:
- ✅ Backend and app on same Wi-Fi network
- ✅ Firewall not blocking port 5000
- ✅ No VPN blocking local network
- ✅ Correct IP address used

---

## Troubleshooting

### "Cannot reach server" Error

**Solution:**
1. Verify backend is running: `npm run dev`
2. Check IP address is correct
3. Test with curl command above
4. Check firewall settings

### "Network Error" in App

**Solution:**
1. Verify you're on same Wi-Fi as backend
2. Ping your machine: `ping 192.168.1.100`
3. Try updating the timeout in apiClient:
   ```typescript
   timeout: 30000, // 30 seconds
   ```

### Connection Timeout

**Solution:**
1. Increase timeout value
2. Move closer to router (Wi-Fi signal)
3. Restart both backend and app

### 401 Unauthorized

**Solution:**
1. Make sure you're logged in first
2. Token is stored in AsyncStorage
3. Check browser DevTools → Application → AsyncStorage

---

## Debug Mode

To see all network requests and responses, check console logs:

**Register:**
```
authServices Register: { name, email, password, phone }
API Request: { url, method, baseURL, hasToken }
Register Response: { token, user }
Token saved to AsyncStorage
```

**Login:**
```
authServices Login: { email, password }
API Request: { url, method, baseURL, hasToken }
Login Response: { token, user }
Token saved to AsyncStorage
```

**Error:**
```
API Error: { status, message, data }
Register Error: Error details
```

---

## Quick Fix Checklist

- [ ] Backend running on port 5000
- [ ] MongoDB connected
- [ ] Found machine's IP address
- [ ] Updated apiClient.ts with correct IP
- [ ] Tested endpoint with curl
- [ ] App on same network as backend
- [ ] Firewall allows port 5000
- [ ] Check console logs for errors

---

## Still Not Working?

1. **Restart everything:**
   ```bash
   # Terminal 1: Backend
   npm run dev
   
   # Terminal 2: Frontend
   npx expo start -c
   ```

2. **Clear cache:**
   ```bash
   npx expo start --clear
   ```

3. **Check network:**
   - Ping backend: `ping 192.168.1.100`
   - Test curl: `curl http://192.168.1.100:5000/api/restaurants`

4. **View detailed logs:**
   - Check Expo terminal for request logs
   - Check backend terminal for server logs
   - Check network tab if using web version
