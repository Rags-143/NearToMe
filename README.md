# NearToMe Services

Find People, Equipment and Vehicles Near You.

The app is a React + Vite frontend in `frontend/`. GitHub Pages publishes the built site from the repository root, including `index.html`.

## Local development

```powershell
cd frontend
npm install
npm run dev
```

Then open http://localhost:5173/.

## GitHub Pages

The live site is:

https://rags-143.github.io/NearToMe/

GitHub Pages is set to deploy from the `main` branch. The root `index.html` is the built app, so Pages can serve it.

To refresh the published site after code changes:

```powershell
cd frontend
$env:GITHUB_PAGES='true'
npm run build
cd ..
Copy-Item -Force frontend\dist\index.html .\index.html
Copy-Item -Force frontend\dist\index.html .\404.html
Copy-Item -Force frontend\dist\favicon.svg .\favicon.svg
Copy-Item -Force frontend\dist\icons.svg .\icons.svg
Remove-Item -Recurse -Force .\assets, .\images
Copy-Item -Recurse frontend\dist\assets .\assets
Copy-Item -Recurse frontend\dist\images .\images
```

Then commit and push to `main`.
