# Quick Start Guide - SRM Admission 2026 Lead Generation Website

## In 5 Minutes

### What You Have
✅ **Beautiful landing page** with 7 sections
✅ **Two lead capture forms** (Hero + Callback)
✅ **Supabase database** storing all leads
✅ **SEO-optimized** structure and keywords
✅ **Mobile responsive** design
✅ **Production-ready** code

---

## Step 1: Verify Everything Works (1 min)

**Check 1: Database is connected**
```bash
# Test form submission - open browser console (F12)
# Fill the Hero form and submit
# Check Supabase dashboard at: https://supabase.com/dashboard
# Go to SQL Editor → SELECT * FROM leads;
```

**Check 2: Build is successful**
```bash
npm run build  # Should show ✓ built successfully
```

---

## Step 2: Customize Content (2-3 min)

### Quick Content Updates

**1. Hero Headline** (`src/components/Hero.tsx` line 16)
```jsx
// Change this:
<h1>Online Bachelor's Degree Programs</h1>

// To this:
<h1>SRM Admission 2026 – Apply for Top Programs Now</h1>
```

**2. Hero Subheading** (line 20-22)
```jsx
// Change to:
<p>"Join India's #12 ranked university with 98% placement rate.
    Flexible online learning for working professionals and students."</p>
```

**3. Stats** (`src/components/Stats.tsx` lines 12-15)
```jsx
// Update with real numbers:
{ icon: Users, value: '85,000+', label: 'Active Students' },
{ icon: BookOpen, value: '150+', label: 'Programs' },
{ icon: Trophy, value: '#12 NIRF', label: 'Ranking' },
{ icon: Briefcase, value: '600+', label: 'Hiring Partners' },
```

**4. Programs** (`src/components/Programs.tsx`)
- Update program names and specializations
- Change colors if desired (blue, green, orange, purple)
- Add/remove programs as needed

**5. Benefits** (`src/components/Benefits.tsx`)
- Update benefit descriptions
- Personalize for your institution

**See `BOLT_AI_PROMPT.md` for all customizable sections**

---

## Step 3: Monitor Leads (1 min setup)

### View Leads in Real-Time

**Option 1: Supabase Dashboard** (Easiest)
1. Go to https://supabase.com/dashboard
2. Select your project
3. Click "Table Editor"
4. Select "leads" table
5. See all submitted forms with name, email, phone, program

**Option 2: SQL Query**
```sql
-- View today's leads
SELECT * FROM leads WHERE DATE(created_at) = TODAY();

-- View leads by program
SELECT program, COUNT(*) FROM leads GROUP BY program;

-- View specific lead status
SELECT * FROM leads WHERE status = 'new';
```

**Option 3: Export to Google Sheets** (Recommended for follow-ups)
1. Supabase Dashboard → leads table
2. Click "Export" → "CSV"
3. Open in Google Sheets
4. Share with sales team
5. Add "Follow-up Status" column

---

## Step 4: Deploy to Production (Optional)

### One-Click Deploy

**To Netlify:**
1. Push code to GitHub
2. Go to https://app.netlify.com
3. Click "New site from Git"
4. Select your repo
5. Deploy (takes 1 min)

**To Vercel:**
1. Push code to GitHub
2. Go to https://vercel.com
3. Import project
4. Deploy (takes 1 min)

**Environment Variables:**
- Add `.env` variables in hosting platform settings
- Netlify: Site settings → Build & deploy → Environment
- Vercel: Settings → Environment Variables

---

## Step 5: Track Performance (Daily)

### Metrics to Monitor

**Daily Dashboard Check:**
```
Total Leads This Week: ___
Leads by Program:
  - BBA: ___
  - BCA: ___
  - B.Com: ___
  - Other: ___

Conversion Rate: ___ % (leads / visitors)
Lead Source: Hero Form (___) vs Callback (___)"
```

**SQL Query for Daily Report:**
```sql
SELECT
  DATE(created_at) as date,
  COUNT(*) as total,
  SUM(CASE WHEN source='hero_form' THEN 1 ELSE 0 END) as hero_form,
  SUM(CASE WHEN source='career_support_form' THEN 1 ELSE 0 END) as callback
FROM leads
WHERE created_at > NOW() - INTERVAL '7 days'
GROUP BY DATE(created_at)
ORDER BY date DESC;
```

---

## Common Customizations

### Change Color Scheme

**Find these in components:**
- `from-blue-600` → change to `from-green-600`, `from-indigo-600`, etc.
- `yellow-400` → change accent color
- `text-blue-900` → change text color on backgrounds

**All files using colors:**
- `src/components/Hero.tsx`
- `src/components/Stats.tsx`
- `src/components/Programs.tsx`
- `src/components/Benefits.tsx`
- `src/components/CareerSupport.tsx`

### Add New Form Field

**In Hero form** (`src/components/Hero.tsx`):
```jsx
// Add state
const [formData, setFormData] = useState({
  fullName: '',
  email: '',
  phone: '',
  program: '',
  city: '',  // NEW FIELD
});

// Add input
<input
  type="text"
  name="city"
  placeholder="City"
  value={formData.city}
  onChange={handleChange}
  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
/>

// Update submitLead call
await submitLead({
  ...lead data...,
  city: formData.city,
});
```

### Update CTA Button Text

**Hero Button** (`src/components/Hero.tsx` line 40-41)
```jsx
// Change from:
<button>Apply Now</button>

// To:
<button>Secure Your Seat Now</button>
```

**Callback Button** (`src/components/CareerSupport.tsx`)
```jsx
<button>{loading ? 'Calling Soon...' : 'Get My Callback'}</button>
```

---

## Testing Checklist

Before going live, test:

- [ ] Hero form submits successfully
- [ ] Callback form submits successfully
- [ ] Leads appear in Supabase within 30 seconds
- [ ] Form shows success message
- [ ] Form clears after submission
- [ ] Error handling works (try invalid email)
- [ ] Mobile view looks good
- [ ] All buttons clickable
- [ ] All text readable (contrast OK)
- [ ] Page loads fast

---

## Common Issues & Fixes

**Problem: Form not submitting**
```
1. Check browser console (F12 → Console)
2. Verify VITE_SUPABASE_URL in .env
3. Verify VITE_SUPABASE_ANON_KEY in .env
4. Restart dev server: npm run dev
```

**Problem: Leads not appearing in Supabase**
```
1. Check leads table exists: SELECT * FROM leads;
2. Verify RLS policy allows inserts
3. Wait 30+ seconds after submission
4. Try with different browser
```

**Problem: Page looks different on mobile**
```
1. Check Tailwind classes in JSX
2. Test in browser DevTools (F12 → Toggle device)
3. Verify responsive grid classes (md:, lg:)
4. Check padding/margins
```

**Problem: Slow form submission**
```
1. Check internet connection
2. Check Supabase dashboard for query errors
3. Check browser network tab (F12 → Network)
4. Contact Supabase support if persists
```

---

## File Structure Quick Reference

```
src/
├── components/
│   ├── Hero.tsx ← Main form + headline
│   ├── Stats.tsx ← Key metrics
│   ├── Programs.tsx ← Course offerings
│   ├── Benefits.tsx ← Why choose us
│   ├── Skills.tsx ← Student outcomes
│   ├── CareerSupport.tsx ← Callback form
│   └── Footer.tsx ← Contact info
├── services/
│   └── supabase.ts ← Database connection
├── App.tsx ← Main page layout
└── index.css ← Tailwind styles
```

---

## Next Steps

1. **Customize Content** (using BOLT_AI_PROMPT.md)
2. **Test Forms** (fill both forms, check Supabase)
3. **Deploy** (to Netlify/Vercel)
4. **Monitor Leads** (daily dashboard check)
5. **Optimize** (A/B test headlines, CTAs)
6. **Scale** (run paid ads, SEO campaigns)

---

## Getting Help

### Documentation Files
- **README.md** - Full project overview
- **BOLT_AI_PROMPT.md** - Content generation guide (2,000+ words)
- **LEAD_GENERATION_SETUP.md** - Database setup & queries

### Quick Links
- Supabase Dashboard: https://supabase.com/dashboard
- Project Docs: Inside your Supabase project
- Tailwind Docs: https://tailwindcss.com/docs
- React Docs: https://react.dev

---

## Success Metrics

Track these weekly:
- **Total Leads:** Aim for 10+ per week
- **Program Interest:** Which programs get most leads?
- **Lead Quality:** How many have valid email/phone?
- **Conversion Rate:** Leads / site visitors × 100
- **Time to Submit:** Average time from landing to form submission

---

## Pro Tips

1. **Update countdown timer** weekly with real dates
2. **Add social proof** - "Join 85,000+ students"
3. **Use urgency** - "Seats filling fast" messaging
4. **Keep forms short** - Max 4-5 fields
5. **Test on mobile** - 70% traffic is mobile
6. **Monitor bounce rate** - Should be <60%
7. **A/B test CTAs** - "Apply Now" vs "Get Started"
8. **Follow up quickly** - Contact leads within 24 hours

---

## You're All Set!

Your website is:
✅ Built and tested
✅ Database connected
✅ Ready to generate leads
✅ Mobile optimized
✅ SEO ready

**Next:** Customize content using BOLT_AI_PROMPT.md

**Questions?** Check the documentation files or reach out to your development team.

---

**Last Updated:** November 11, 2025
**Status:** Ready to Use
**Estimated Time:** 5 minutes to get started
