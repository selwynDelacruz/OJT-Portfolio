# OJT Student Online Portfolio

A professional online portfolio showcasing my On-the-Job Training (OJT) experience as a Creative Intern at Valenzuela City Library. This portfolio is designed to meet the requirements for IT student internship documentation and is linked to my professional LinkedIn account.

## Portfolio Contents

This portfolio contains all required sections for OJT submission:

### 1. **Home Page / Landing Page**
- Brief background (name, course, year level)
- Formal photo placeholder
- Professional introduction

### 2. **About Me**
- Comprehensive skills summary including:
  - Communication and collaboration skills
  - Problem-solving abilities
  - Creative and technical proficiencies
- Resume/CV download link
- Course and contact information

### 3. **Skills Section**
- **Design Software:** Adobe Photoshop, Illustrator, Canva, Figma, InDesign
- **Creative Skills:** Poster design, social media graphics, layout design
- **Technical Skills:** Photo editing, vector graphics, print design
- **Soft Skills:** Communication, teamwork, time management

### 4. **Internship Information**
- **Company:** Valenzuela City Library
- **Location:** Valenzuela City, Metro Manila
- **Duration:** June 2025 - November 2025 (6 months)
- **Position:** Creative Intern
- **Detailed job description and assigned tasks**
- **Key achievements during internship**

### 5. **Sample Works / Outputs**
Showcase of actual work completed during the internship:
- Pubmats for library events
- Social media graphics and content
- Promotional posters
- Program booklets
- Announcement materials
- Infographics

*Note: Placeholders are provided for actual files, screenshots, and links*

### 6. **Contact Page**
- Professional email address
- LinkedIn profile link
- Contact form for inquiries
- Social media links

## Internship Experience Summary

**Creative Intern** at **Valenzuela City Library**  
*June 2025 - November 2025*

During my 6-month internship, I was responsible for creating various promotional and informational materials including:
- Pubmats and promotional materials for library events
- Social media graphics for Facebook and Instagram
- Poster designs for reading programs and announcements
- Booklet layouts for library guides and event programs
- Announcement posters for library updates
- Infographics for library services

**Key Achievements:**
- Completed 50+ design projects
- Improved library's social media visual presence
- Received positive feedback from staff and management
- Developed a comprehensive design portfolio

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone or download this repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server:
```bash
npm run dev
```

The site will be available at `http://localhost:5173/`

### Build for Production

Create an optimized production build:
```bash
npm run build
```

Preview the production build locally:
```bash
npm run preview
```

## Customization Guide

To personalize this portfolio with your information:

### 1. **Update Personal Information**
- **[Hero.jsx](src/components/Hero.jsx)**: Replace "Your Name" with your actual name
- **[About.jsx](src/components/About.jsx)**: 
  - Update course and year level
  - Add your email address
  - Upload your CV/Resume PDF and update the link
  - Add your formal photo (replace placeholder)

### 2. **Update Internship Details** (if different)
- **[Internship.jsx](src/components/Internship.jsx)**: 
  - Modify company details if needed
  - Update duration dates
  - Adjust job description to match your specific tasks

### 3. **Add Your Actual Work**
- **[Projects.jsx](src/components/Projects.jsx)** (SampleWorks):
  - Upload actual images of your designs
  - Add descriptions of your specific projects
  - Include links to online work if available
  - Add screenshots or PDFs of completed work

### 4. **Update Contact Information**
- **[Contact.jsx](src/components/Contact.jsx)**:
  - Add your professional email
  - **IMPORTANT:** Add your LinkedIn profile URL
  - Update social media links
  - Configure contact form (if using a backend service)

### 5. **Customize Design Colors** (optional)
- Modify CSS files to match your preferred color scheme
- Update gradient colors in Hero.css

## Adding Your LinkedIn Profile

**IMPORTANT:** This portfolio must be linked to your official LinkedIn account as per OJT requirements.

1. Update the LinkedIn URL in [Contact.jsx](src/components/Contact.jsx)
2. Add your LinkedIn profile to your resume/CV
3. Consider adding a LinkedIn badge to the footer

## How to Add Your Work Files

To showcase your actual internship outputs:

1. **Images:** Place design files in `public/images/` folder
2. **PDFs:** Place PDF files in `public/documents/` folder
3. **Update Sample Works:** Modify the `works` array in Projects.jsx with:
   ```javascript
   {
     title: 'Your Project Name',
     description: 'Description of the work',
     type: 'Project Type',
     tools: ['Tool1', 'Tool2'],
     category: 'Category',
     image: '/images/your-image.jpg', // Add this line
     file: '/documents/your-file.pdf' // Optional: for downloadable files
   }
   ```

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx/css         # Navigation bar
│   ├── Hero.jsx/css           # Home/Landing page
│   ├── About.jsx/css          # About Me section (Skills Summary, CV)
│   ├── Skills.jsx/css         # Technical & Soft Skills
│   ├── Internship.jsx/css     # Internship Information
│   ├── Projects.jsx/css       # Sample Works/Outputs (SampleWorks)
│   ├── Contact.jsx/css        # Contact Page
│   └── Footer.jsx/css         # Footer
├── App.jsx                    # Main app component
├── App.css                    # App styles
├── index.css                  # Global styles
└── main.jsx                   # Entry point
public/
├── images/                    # (Create this) For your design work images
└── documents/                 # (Create this) For CV and other PDFs
```

## OJT Submission Requirements ✓

This portfolio fulfills all required elements:

- ✅ **Home Page/Landing Page** with brief background and formal photo
- ✅ **About Me** section with skills summary and CV download
- ✅ **Internship Information** with company details and job description
- ✅ **Sample Works/Outputs** showcasing actual internship tasks
- ✅ **Contact Page** with professional email and contact form
- ✅ **LinkedIn Integration** (add your profile link)
- ✅ **Responsive Design** - works on all devices
- ✅ **Professional Appearance** suitable for employer viewing

## Technologies Used

- React 19.2.0
- Vite (Rolldown) 7.2.5
- CSS3 with custom styling
- ESLint for code quality

## Deployment

To deploy your portfolio online, consider these free hosting options:

1. **Vercel** (Recommended)
   ```bash
   npm run build
   # Deploy to Vercel
   ```

2. **Netlify**
3. **GitHub Pages**
4. **Render**

All support easy deployment of React/Vite applications.

## Tips for OJT Portfolio Success

1. **Use Professional Photos** - Formal attire for your profile photo
2. **Proofread Everything** - Check for spelling and grammar errors
3. **Keep It Updated** - Add new work as you complete it
4. **Mobile-Friendly** - Test on different devices
5. **LinkedIn Connection** - Make sure your LinkedIn profile is complete and professional
6. **Actual Work Samples** - Replace placeholders with real internship outputs
7. **Contact Form** - Ensure it works properly (consider EmailJS or similar service)

## Support

For technical issues or questions about customizing this portfolio, refer to:
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)

## License

This project is open source and available for personal and educational use.

---

**Created for:** OJT Student Portfolio Submission  
**Institution:** IT Program Internship Requirements  
**Internship Period:** June 2025 - November 2025

