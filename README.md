# Five Star Engineering (5S) — Official Website

Static multi-page corporate website for **Five Star Engineering** (Korangi Industrial Area, Karachi), built for **GitHub Pages** hosting.

## Pages
- `index.html` — Home overview, exact 5S PDF header banner, capabilities, project highlights, and key clients
- `about.html` — Company story (Est. 2015), CEO Nayyar Abbas's message, Core Values, Mission & Vision, Tools & Safety Equipment, and FBR/NTN verification
- `services.html` — Complete breakdown of FRP, Electrical, MS/SS Iron, Aluminum & Machining, HSG CNC Laser, Solar, Parking Shades, Boilers, Cooling Towers, Tanks, Trolleys, Windows, and Wooden Works
- `gallery.html` — Filterable project gallery with interactive Lightbox modal
- `clients.html` — Searchable directory of 35+ corporate & industrial clients + partner logos
- `contact.html` — Direct contact info, WhatsApp quote builder, and Google Maps location

## How to Add More Photos to the Gallery Later
1. Copy your new image file into `assets/images/gallery/` (e.g., `new-gate.jpg`).
2. Open `js/gallery-data.js` and add a new object inside `GALLERY_ITEMS`:
   ```js
   {
     src: "assets/images/gallery/new-gate.jpg",
     category: "cnc",
     title: "Custom CNC Gate",
     desc: "Short project description"
   },
   ```
3. Commit and push to GitHub — the gallery filter counts and lightbox update automatically.

## Hosting on GitHub Pages
1. Create a GitHub repository and push all files in this folder (`index.html`, `css/`, `js/`, `assets/`, etc.).
2. Go to **Repository Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch** → `main` → `/ (root)` and click **Save**.
4. Your live site will be published at `https://<username>.github.io/<repo-name>/`.
