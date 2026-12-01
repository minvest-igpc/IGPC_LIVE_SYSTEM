# Install exact dashboards

Write access is confirmed. Full HTML files are large for a single API push from the assistant.

## Option A - GitHub web upload (fastest)
1. Download the 3 HTML files from the chat (if download works) OR copy from the assistant's artifacts.
2. Go to: https://github.com/minvest-igpc/IGPC_LIVE_SYSTEM/upload/main/public
3. Upload: pcv.html, layers-f08.html, w1-w10.html
4. Commit to main

## Option B - Local git (if you have the files)
```bash
cd IGPC_LIVE_SYSTEM
# place pcv.html layers-f08.html w1-w10.html into public/
git add public/pcv.html public/layers-f08.html public/w1-w10.html
git commit -m "Install exact PCV, Layers+F08, W1-W10 dashboards"
git push
```

## Live URLs after deploy
- /pcv.html
- /layers-f08.html
- /w1-w10.html
