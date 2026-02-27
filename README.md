# TMF Compliance Checker

ASIC compliance screening tool for The Motley Fool Australia's marketing team. Scans draft copy against ASIC RG 234 and AFSL requirements, then suggests Raising Response-informed rewrites that fix compliance issues while keeping the copy persuasive.

**This is a pre-screening tool, not legal advice.** All HIGH severity issues should go through formal legal review.

---

## Deployment to Vercel (5 minutes)

### Prerequisites

- A GitHub account
- A Vercel account (free tier works — sign up at vercel.com)
- An Anthropic API key (from console.anthropic.com)

### Steps

1. **Push this project to a private GitHub repo**

   ```bash
   cd compliance-tool
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/your-org/tmf-compliance-checker.git
   git push -u origin main
   ```

2. **Import in Vercel**

   - Go to vercel.com/new
   - Import your GitHub repo
   - Vercel will auto-detect Next.js — no config changes needed

3. **Set environment variables**

   In Vercel dashboard → Settings → Environment Variables, add:

   | Variable | Value |
   |---|---|
   | `ANTHROPIC_API_KEY` | Your Anthropic API key (sk-ant-...) |
   | `TEAM_PASSWORD` | A shared password for your AU marketing team |

4. **Deploy**

   Click Deploy. Vercel will build and give you a URL like `tmf-compliance-checker.vercel.app`.

5. **Share with the team**

   Send the URL and the team password to your AU marketing team. That's it.

---

## Local Development

```bash
npm install

# Create .env.local with your keys
cp .env.example .env.local
# Edit .env.local with your actual values

npm run dev
# Open http://localhost:3000
```

---

## Project Structure

```
compliance-tool/
├── app/
│   ├── api/check/route.js    # API proxy (keeps Anthropic key server-side)
│   ├── globals.css            # Styles
│   ├── layout.jsx             # Root layout
│   └── page.jsx               # Main UI (password gate + checker)
├── lib/
│   ├── regions/
│   │   └── au.js              # ASIC rules for Australia
│   └── system-prompt.js       # Builds the Claude system prompt
├── .env.example               # Environment variable template
├── next.config.js
├── package.json
└── README.md
```

---

## Adding a New Region (Future)

The compliance rules are modularised by region. To add Canada or UK:

1. Create `lib/regions/ca.js` (or `uk.js`) following the same export structure as `au.js`
   - Export `regionConfig`, `rules`, and `requiredElements`
   - Replace ASIC rules with CSA (Canada) or FCA (UK) equivalents

2. Register the new region in `lib/system-prompt.js`:
   ```js
   import { rules as caRules } from "./regions/ca.js";
   const regionRules = {
     au: auRules,
     ca: caRules,  // Add this
   };
   ```

3. Add a region selector to the UI in `app/page.jsx` and pass `region` to the API call

The Raising Response rewrite layer stays the same across all regions — only the compliance rules change.

---

## Updating Compliance Rules

ASIC rules live in `lib/regions/au.js`. If regulations change:

1. Edit the `rules` export in that file
2. Commit, push, and Vercel auto-deploys

No rebuild or redeployment steps needed beyond the git push.

---

## Cost

- **Vercel**: Free tier handles this easily (serverless functions, low traffic)
- **Anthropic API**: Each compliance check costs roughly $0.02-0.05 USD depending on copy length (uses Claude Sonnet). A team of 5 running 10 checks/day would cost ~$5-10/month.

---

## Security Notes

- The Anthropic API key is stored as a Vercel environment variable and never exposed to the browser
- The password gate is a simple team-wide shared password, verified server-side
- No user data is stored — copy is sent to Claude for analysis and the result is returned. Nothing is logged or persisted
- For stricter access control, consider adding Vercel's built-in password protection (Pro plan) or integrating with your company's SSO
