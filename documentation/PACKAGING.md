# Packaging for ThemeForest ZIP

When creating the download package for ThemeForest buyers, **exclude** these folders/files:

```
node_modules/
.next/
out/
.vercel/
.env
.env.local
.git/
*.log
.DS_Store
```

## Quick ZIP command (macOS/Linux)

```bash
zip -r vizualgraphics-v1.0.0.zip . \
  -x "node_modules/*" \
  -x ".next/*" \
  -x "out/*" \
  -x ".git/*" \
  -x ".env*" \
  -x ".vercel/*"
```

## Windows PowerShell

```powershell
# Run from project root — excludes build cache and dependencies
$exclude = @('node_modules', '.next', 'out', '.git', '.vercel')
Get-ChildItem -Exclude $exclude | Compress-Archive -DestinationPath vizualgraphics-v1.0.0.zip
```

## What buyers receive

- Full source code (`src/`, `public/`, config files)
- `documentation/index.html` — installation guide
- `CHANGELOG.md` — version history
- `.env.example` — environment variable template
- `README.md` — quick start

Buyers run `npm install` then `npm run dev` on their machine.
