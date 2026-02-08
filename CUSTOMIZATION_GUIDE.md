# Quick Customization Guide for Your OJT Portfolio

## ⚡ Essential Updates (Must Do Before Submission)

### 1. Personal Information
**File:** `src/components/Hero.jsx`
- Line 8: Replace `"Your Name"` with your actual name
- Example: `Hi, I'm <span className="highlight">Juan Dela Cruz</span>`

**File:** `src/components/About.jsx`
- Update your course details
- Add your professional email
- Add link to your CV/Resume PDF

### 2. LinkedIn Profile (REQUIRED!)
**File:** `src/components/Contact.jsx`
- Line 46-47: Update LinkedIn URL
- Line 72: Update LinkedIn link in social buttons
- Replace `yourprofile` with your actual LinkedIn username

Example:
```jsx
<a href="https://linkedin.com/in/juandelacruz" ...>
```

### 3. Add Your Formal Photo
**File:** `src/components/About.jsx`
- Save your formal photo in `public/images/` folder as `profile.jpg`
- Line 12-14: Replace placeholder with:
```jsx
<img src="/images/profile.jpg" alt="Your Name" className="profile-image" />
```

### 4. Upload Your Resume/CV
- Save your CV as PDF in `public/documents/resume.pdf`
- **File:** `src/components/About.jsx`, Line 30
- Update: `<a href="/documents/resume.pdf" download className="cv-link">Download PDF</a>`

### 5. Update Contact Email
**Files to update:**
- `src/components/About.jsx` (Line 29)
- `src/components/Contact.jsx` (Lines 46, 72)

Replace `your.email@example.com` with your actual professional email.

---

## 🎨 Adding Your Design Work

### Upload Your Work Files
1. Create folders in `public/`:
   - `public/images/works/` - for your design images
   - `public/documents/` - for downloadable PDFs

2. Save your work:
   - Event posters as: `event-poster-1.jpg`, `event-poster-2.jpg`
   - Social media graphics: `social-1.jpg`, `social-2.jpg`
   - Booklets: `booklet-cover.jpg`, `booklet-sample.pdf`

### Update Sample Works Section
**File:** `src/components/Projects.jsx`

Replace placeholder works with your actual projects. Example:

```jsx
{
  title: 'Library Reading Month Poster',
  description: 'Promotional poster for the annual Reading Month celebration featuring colorful book illustrations and event details.',
  type: 'Poster Design',
  tools: ['Adobe Photoshop', 'Illustrator'],
  category: 'Promotional Design',
  image: '/images/works/reading-month-poster.jpg'
}
```

---

## ✏️ Customizing Your Information

### If You Want Different Skills
**File:** `src/components/Skills.jsx`
- Lines 5-22: Modify the skills arrays
- Add or remove skills as needed
- Keep categories relevant to your work

### Updating Internship Details
**File:** `src/components/Internship.jsx`
- All internship information is already filled for Valenzuela City Library
- Only update if your dates or tasks are different

---

## 🚀 Before You Deploy

### Checklist:
- [ ] Updated your name in Hero section
- [ ] Added your formal photo
- [ ] Uploaded your CV/Resume PDF
- [ ] Updated all email addresses
- [ ] **ADDED YOUR LINKEDIN PROFILE URL**
- [ ] Uploaded actual work samples
- [ ] Updated Sample Works descriptions
- [ ] Tested contact form
- [ ] Checked all links work
- [ ] Viewed on mobile device

---

## 📝 Testing Your Portfolio

1. Run development server:
   ```bash
   npm run dev
   ```

2. Open http://localhost:5173/

3. Test:
   - Click all navigation links
   - Try contact form
   - Click LinkedIn and social media links
   - Download your CV
   - View on mobile (press F12, toggle device toolbar)

---

## 🌐 Deploying Online

### Using Vercel (Easiest):
1. Create account at https://vercel.com
2. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```
3. Deploy:
   ```bash
   npm run build
   vercel
   ```
4. Follow prompts
5. Copy the URL for your LinkedIn profile!

---

## ❓ Common Issues

**Portfolio looks broken?**
- Make sure dev server is running (`npm run dev`)
- Check browser console for errors (F12)

**Images not showing?**
- Files must be in `public/` folder
- Use paths starting with `/` (e.g., `/images/photo.jpg`)
- Check file names match exactly (case-sensitive)

**Contact form not working?**
- Consider using EmailJS, Formspree, or similar service
- Update form submission handler in Contact.jsx

---

## 📞 Need Help?

1. Check the main README.md
2. Review React documentation: https://react.dev
3. Check Vite docs: https://vitejs.dev

---

**Good luck with your OJT submission! 🎓**
