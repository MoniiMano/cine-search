# 🔑 How to Get Your OMDB API Key

## Quick Steps:

1. **Visit OMDB API Website**
   - Go to: https://www.omdbapi.com/apikey.aspx

2. **Choose FREE Plan**
   - Select "FREE! (1,000 daily limit)"
   - Enter your email address
   - Click "Submit"

3. **Check Your Email**
   - Open the activation email from OMDB
   - Click the activation link
   - Your API key will be shown on the page

4. **Add to Your Project**
   - Open the `.env` file in the project root
   - Replace `your_api_key_here` with your actual API key:
   ```
   VITE_OMDB_API_KEY=YOUR_ACTUAL_KEY_HERE
   ```

5. **Restart Development Server**
   ```bash
   # Stop the current server (Ctrl+C)
   # Start again
   npm run dev
   ```

## Example:
If your API key is `abc123xyz`, your `.env` file should look like:
```
VITE_OMDB_API_KEY=abc123xyz
```

## Troubleshooting:

**401 Error?**
- Make sure you activated the key via email
- Check that the key is correct in `.env`
- Restart the dev server after adding the key

**Still not working?**
- Wait 5-10 minutes after activation
- Try a different browser
- Check OMDB website status

---

**Note:** The FREE plan gives you 1,000 requests per day, which is perfect for development and testing!
