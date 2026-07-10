# Color Palette Finder

A browser-only color-season finder. Upload a face photo, then the app detects facial landmarks and suggests a seasonal color palette.

## Deploy to Vercel

1. Push this folder to a Git repository.
2. In Vercel, select **Add New → Project** and import the repository.
3. Leave the framework preset as **Other**. No build command or output directory is needed.
4. Click **Deploy**.

The app is a static site and is served directly from `index.html`. It loads face detection models from jsDelivr at runtime, so visitors need an internet connection when using the analysis feature.

## Local use

Open `index.html` in a modern browser. For the closest local preview to production, run it through any static web server.
