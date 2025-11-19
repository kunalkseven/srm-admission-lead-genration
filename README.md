# SRM University Admission 2026 - Lead Generation Website

A modern, SEO-optimized, and conversion-focused website template for university admission and lead generation. Built with React, TypeScript, Tailwind CSS, and Supabase.

---

## Features

### Lead Generation
- **Two lead capture forms:** Hero section + Career Support section
- **Supabase integration:** All leads automatically stored in PostgreSQL database
- **Lead tracking:** View, filter, and manage leads by status, program, date
- **Form validation:** Required fields with real-time feedback
- **Success messages:** Clear confirmation after submission

### Content Sections
1. **Hero Section** - Headline, urgency messaging, lead capture form
2. **Stats** - Key metrics (students, courses, rankings, partnerships)
3. **Programs** - Display degree programs with specializations
4. **Benefits** - Why choose this institution
5. **Skills** - Industry-relevant skills students will gain
6. **Career Support** - Post-graduation services + callback form
7. **Footer** - Contact info, quick links, social media

### SEO & Conversions
- Semantic HTML structure
- Mobile-responsive design
- Fast performance (builds in 6.7s)
- Built-in keywords for SRM Admission 2026
- Conversion-optimized CTAs and forms

---

## Project Structure

```
src/
├── components/
│   ├── Hero.tsx              # Main hero section with lead form
│   ├── Stats.tsx             # Key statistics display
│   ├── Programs.tsx          # Degree programs showcase
│   ├── Benefits.tsx          # Why choose us section
│   ├── Skills.tsx            # Industry skills grid
│   ├── CareerSupport.tsx     # Career services + callback form
│   └── Footer.tsx            # Footer with contact info
├── services/
│   └── supabase.ts           # Supabase client & lead submission
├── App.tsx                   # Main app component
├── index.css                 # Global Tailwind styles
└── main.tsx                  # React entry point

docs/
├── BOLT_AI_PROMPT.md         # Complete Bolt.ai prompt for content generation
├── LEAD_GENERATION_SETUP.md  # Lead capture & database setup guide
└── README.md                 # This file
```

---

## Getting Started

### Prerequisites
- Node.js 16+
- Supabase account (database already set up)
- Environment variables configured

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Environment Setup

Create `.env` file with Supabase credentials:
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_anon_key
```

These are auto-populated in your Supabase project.

---

## Database Schema

### Leads Table
Stores all student inquiries and callback requests.

| Column | Type | Description |
|--------|------|-------------|
| `id` | UUID | Unique identifier |
| `full_name` | TEXT | Student's name |
| `email` | TEXT | Email address |
| `phone` | TEXT | Phone number |
| `program` | TEXT | Program interest |
| `city` | TEXT | City/Location |
| `source` | TEXT | Where lead came from |
| `status` | TEXT | Lead status (new, contacted, enrolled) |
| `created_at` | TIMESTAMP | Submission time |

### Queries

**Get all leads:**
```sql
SELECT * FROM leads ORDER BY created_at DESC;
```

**Leads by program:**
```sql
SELECT program, COUNT(*) FROM leads GROUP BY program;
```

**Today's leads:**
```sql
SELECT * FROM leads WHERE DATE(created_at) = TODAY();
```

**Update lead status:**
```sql
UPDATE leads SET status = 'contacted' WHERE id = '...';
```

---

## Lead Capture Flows

### Hero Section Form
- Location: Top of page (prominently visible)
- Fields: Name, Email, Phone, Program
- Source: `hero_form`
- Purpose: Primary lead capture (highest conversion)

**Form Handler:** `src/components/Hero.tsx`

### Callback Form
- Location: Career Support section (bottom)
- Fields: Name, Phone only (lower friction)
- Source: `career_support_form`
- Purpose: Secondary engagement (callback requests)

**Form Handler:** `src/components/CareerSupport.tsx`

### Database Service
- File: `src/services/supabase.ts`
- Function: `submitLead(lead: Lead)`
- Error handling: Try/catch with user feedback

---

## SEO Keywords

### Primary
- SRM Admission 2026
- Apply for SRM University
- Online degree programs
- SRMJEEE 2026
- Top private university India

### Secondary
- Best online BBA
- Online engineering degree
- Affordable private university
- Placement oriented programs
- UGC approved degrees

### Long-tail
- How to apply for SRM Admission 2026
- SRM admission process step by step
- SRM JEEE exam date 2026
- SRM online learning platform

---

## Content Customization

### Using Bolt.ai Prompt

This project includes a comprehensive Bolt.ai prompt (`BOLT_AI_PROMPT.md`) that generates SEO-optimized content for:

1. **Hero Section** - Urgency messaging, CTAs, form text
2. **Stats** - Key metrics specific to your institution
3. **Programs** - Course descriptions, specializations
4. **Benefits** - Why choose messaging
5. **Skills** - Industry-relevant skills
6. **Testimonials** - Alumni success stories
7. **FAQ** - Common admissions questions
8. **Admission Timeline** - Important dates
9. **Scholarships** - Available options

### Steps to Use Bolt.ai Prompt

1. Copy content from `BOLT_AI_PROMPT.md`
2. Paste into Bolt.ai with your institutional details
3. Generate optimized content sections
4. Update corresponding React components
5. Test forms work correctly
6. Deploy and monitor conversions

---

## Form Submission Flow

```
User fills form
    ↓
Click Submit
    ↓
Form validation
    ↓
Loading state (disabled button)
    ↓
submitLead() function called
    ↓
Supabase INSERT
    ↓
Lead stored in database
    ↓
Success message shown
    ↓
Form cleared for next submission
```

**Error Handling:**
- Network errors: User-friendly message
- Validation errors: Field highlighting
- Server errors: Retry option

---

## Performance & Analytics

### Build Stats
- HTML: 0.48 KB (gzipped: 0.31 KB)
- CSS: 18.94 KB (gzipped: 3.86 KB)
- JS: 300.46 KB (gzipped: 87.66 KB)
- Total: ~92 KB gzipped

### Core Web Vitals
- Optimized for LCP (Largest Contentful Paint)
- Mobile-first responsive design
- Smooth transitions and interactions

### Lead Metrics
Monitor in Supabase dashboard:
- Total leads generated
- Leads by program
- Leads by day/week
- Conversion rate (leads/visitors)
- Lead source distribution

---

## Customization Guide

### Update Hero Headline
File: `src/components/Hero.tsx` (line 16)
```jsx
<h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight">
  Secure Your Admission for 2026 – Apply Now
</h1>
```

### Add New Program
File: `src/components/Programs.tsx`
```jsx
const programs = [
  {
    icon: Briefcase,
    title: 'New Program',
    subtitle: 'Description',
    // ... add to array
  }
];
```

### Modify Stats
File: `src/components/Stats.tsx`
```jsx
const stats = [
  { icon: Users, value: '85,000+', label: 'Active Students' },
  // ... update values
];
```

### Change Colors
- Primary Blue: `from-blue-600` (change to `from-indigo-600`, `from-cyan-600`, etc.)
- Accent Yellow: `yellow-400` (change as needed)
- Background: `bg-blue-100` (update throughout)

---

## Conversion Optimization Tips

### 1. Urgency
- Keep countdown timer updated
- Use "Limited Seats" messaging
- Add "Closing Soon" badges

### 2. Trust
- Display NIRF ranking
- Show certification logos
- Include "98% Placement" stat
- Add alumni success stories

### 3. Forms
- Keep forms short (max 4 fields for main form)
- Use clear placeholder text
- Show loading state during submission
- Celebrate success with clear message

### 4. CTAs
- Use action words: "Apply", "Get Guidance", "Request Callback"
- Make buttons large and visible
- Use contrasting colors
- Place CTAs strategically

### 5. Social Proof
- "Join 85,000+ students"
- "Trusted by Fortune 500 companies"
- "Ranked #12 by NIRF"

---

## Testing

### Form Testing
1. Open browser DevTools (F12)
2. Fill both forms with test data
3. Verify leads appear in Supabase within 30 seconds
4. Check that leads have correct source tags
5. Test error states (empty fields, etc.)

### Supabase Testing
```sql
-- Check latest leads
SELECT * FROM leads ORDER BY created_at DESC LIMIT 10;

-- Count leads by source
SELECT source, COUNT(*) FROM leads GROUP BY source;

-- Check today's leads
SELECT COUNT(*) FROM leads WHERE DATE(created_at) = CURRENT_DATE;
```

---

## Deployment

### Deploy to Production
```bash
npm run build
# Deployment files in `dist/` folder
```

### Hosting Options
- **Netlify** (automatic from git)
- **Vercel** (automatic from git)
- **Firebase Hosting**
- **AWS Amplify**
- **Your own server**

### Post-Deployment
1. Test all forms in production
2. Check lead submissions in Supabase
3. Monitor Google Analytics
4. Set up email alerts for new leads
5. Test on mobile devices

---

## Documentation

For detailed setup instructions, see:
- **Lead Generation Setup:** `LEAD_GENERATION_SETUP.md`
- **Bolt.ai Prompt:** `BOLT_AI_PROMPT.md`
- **Supabase Docs:** https://supabase.com/docs

---

## Support & Troubleshooting

### Forms not submitting?
1. Check `.env` has correct Supabase credentials
2. Verify `leads` table exists in Supabase
3. Check browser console for errors (F12)
4. Test internet connection

### Leads not appearing?
1. Check RLS policies in Supabase
2. Verify table has correct permissions
3. Try submitting again
4. Check Supabase activity logs

### Performance issues?
1. Check Supabase project performance
2. Optimize images
3. Consider CDN for static assets
4. Monitor database query speed

---

## License

This project is provided as-is for educational and commercial use.

---

## Technologies Used

- **Frontend:** React 18, TypeScript, Tailwind CSS
- **Icons:** Lucide React
- **Database:** Supabase (PostgreSQL)
- **Build Tool:** Vite
- **Linting:** ESLint
- **Styling:** Tailwind CSS + PostCSS

---

## Next Steps

1. Review `BOLT_AI_PROMPT.md` for content structure
2. Customize copy for your institution
3. Test all forms in development
4. Deploy to production
5. Monitor leads in Supabase
6. Optimize based on performance data
7. Set up automated follow-ups
8. Scale marketing campaigns

---

## Questions?

Refer to the documentation files:
- `BOLT_AI_PROMPT.md` - Content generation & SEO strategy
- `LEAD_GENERATION_SETUP.md` - Database & lead management

---

**Last Updated:** November 11, 2025
**Status:** Production Ready
**Version:** 1.0.0
#   s r m - a d m i s s i o n - l e a d - g e n r a t i o n  
 