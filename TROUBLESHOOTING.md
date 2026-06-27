# Troubleshooting Guide

Common issues and solutions for the Agentic RAG System.

## Backend Issues

### Issue: "Module not found" errors

**Solution:**
1. Ensure virtual environment is activated
2. Reinstall dependencies:
   ```bash
   pip install --upgrade pip
   pip install -r requirements.txt
   ```

### Issue: Django won't start - "GROQ_API_KEY not configured"

**Solution:**
1. Create `.env` file in backend directory:
   ```bash
   cp .env.example .env
   ```
2. Add your Groq API key:
   ```
   GROQ_API_KEY=your-key-here
   ```
3. Get a free key from https://console.groq.com
4. Restart Django server

### Issue: Database errors

**Solution:**
```bash
# Remove old database
rm db.sqlite3

# Run migrations
python manage.py migrate

# Restart server
python manage.py runserver
```

### Issue: Permission denied when uploading files

**Solution:**
```bash
# Ensure media directory exists and is writable
mkdir -p media/documents
chmod 755 media
```

### Issue: Port 8000 already in use

**Solution:**
```bash
# Use a different port
python manage.py runserver 8001

# Or kill the process using port 8000
# On macOS/Linux:
lsof -ti:8000 | xargs kill -9

# On Windows:
netstat -ano | findstr :8000
taskkill /PID <PID> /F
```

## Frontend Issues

### Issue: Module not found - npm errors

**Solution:**
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

### Issue: Port 5173 already in use

**Solution:**
```bash
# Use a different port
npm run dev -- --port 5174
```

### Issue: Cannot connect to backend

**Symptoms:**
- "Backend offline" message in UI
- Network errors in browser console

**Solutions:**
1. Check if Django is running:
   ```bash
   # Backend should be at http://127.0.0.1:8000
   curl http://127.0.0.1:8000/api/
   ```

2. Check CORS configuration in `.env`:
   ```
   CORS_ALLOWED_ORIGINS=http://127.0.0.1:5173,http://localhost:5173
   ```

3. Check browser console for actual error messages
4. Clear browser cache and reload

### Issue: API responses not working

**Solution:**
1. Check network tab in browser DevTools
2. Verify API endpoint URLs
3. Check backend logs for errors
4. Ensure request timeout isn't too short

## PDF Upload Issues

### Issue: "File too large" error

**Solution:**
- Max file size is 50MB by default
- To change:
  ```
  # In backend/.env
  MAX_FILE_SIZE_MB=100
  ```

### Issue: "File must be a valid PDF" error

**Solutions:**
1. Ensure file is actually a PDF (not renamed)
2. Try opening PDF in another application
3. Re-save PDF with different tool
4. Check file size and corruption

### Issue: PDF uploads but questions return no answers

**Solutions:**
1. PDF may have no extractable text
2. Try text-based PDF (not scanned images)
3. Check vector database:
   ```bash
   # Check if vector_db folder exists
   ls -la vector_db/
   ```
4. Re-index the PDF

## RAG/Chat Issues

### Issue: Getting "I don't know" for all questions

**Solutions:**
1. Upload a PDF first (questions only work with indexed documents)
2. Check if PDF has extractable text
3. Try rephrasing the question
4. Increase `Top K` retrieval results

### Issue: Slow response times

**Solutions:**
1. Reduce `Top K` value (retrieve fewer chunks)
2. Check available system memory
3. Close other applications
4. Check network connectivity

### Issue: LLM errors or timeouts

**Solutions:**
1. Check internet connection
2. Verify Groq API key is valid
3. Check Groq status: https://status.groq.com
4. Check available Groq quota
5. Try simpler questions

## Performance Issues

### Issue: High memory usage

**Solutions:**
1. Reduce `Top K` retrieval results
2. Clear chat history
3. Restart the application
4. Close browser tabs

### Issue: Slow PDF indexing

**Solutions:**
1. This is expected for large PDFs (>50 pages)
2. Ensure you have adequate disk space
3. Check available RAM
4. Try a smaller PDF first

## Environment & Configuration Issues

### Issue: "SECRET_KEY" warning in logs

**Solution:**
In production, set a secure key in `.env`:
```
SECRET_KEY=your-very-long-random-string-here
```

### Issue: Database locked error

**Solution:**
```bash
# Remove lock file
rm db.sqlite3-wal
rm db.sqlite3-shm

# Restart server
python manage.py runserver
```

## Logging & Debugging

### Enable debug logging:

**Backend:**
```python
# In settings.py, set:
DJANGO_LOG_LEVEL=DEBUG

# Check logs in:
backend/logs/rag_backend.log
```

**Frontend:**
1. Open browser DevTools (F12)
2. Check Console tab for errors
3. Check Network tab for API calls

### Common log locations:
- Django: `backend/logs/rag_backend.log`
- Vector DB: Check stdout/stderr
- Frontend: Browser console

## Getting Help

1. Check this troubleshooting guide
2. Review README.md for setup instructions
3. Check backend logs for error details
4. Check browser console for frontend errors
5. Create an issue with:
   - What you were doing
   - Error message
   - System information
   - Steps to reproduce

## Environment Information

When reporting issues, include:

```bash
# Python version
python --version

# Node version
node --version
npm --version

# Operating system
uname -a  # macOS/Linux
wmic os get caption  # Windows

# Check if ports are available
netstat -tuln | grep 8000
netstat -tuln | grep 5173
```

## Emergency Fixes

### Reset everything:
```bash
# Backend
cd backend
rm -rf db.sqlite3 vector_db logs
python manage.py migrate
python manage.py runserver

# Frontend (in another terminal)
cd frontend
npm run dev
```

### Remove all cached data:
```bash
# Backend
rm -rf __pycache__ *.pyc .pytest_cache

# Frontend
rm -rf node_modules dist .nuxt
npm install
npm run build
```

---

If issues persist, collect the information above and create a detailed GitHub issue!
