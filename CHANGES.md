# ArtVista – changes from the resume builder

Run (two terminals):
1. `cd server && npm install && npm start`        -> json-server on http://localhost:3000
2. `cd rBuilder && npm install && npm run dev`    -> React app

Routes: / (Home), /shop, /artwork/:id, /wishlist, /cart, /checkout, /login, /register, /about

Notes
- Artworks/artists/users/orders live in server/db.json (json-server).
- Cart, wishlist and login are kept in localStorage (src/context/StoreContext.jsx).
- Auth is a demo: passwords are stored in plain text in db.json. Replace with a real backend (hashing + JWT) before going live.
- Payment form is a UI only; card details are validated but never stored or sent.
- Artwork images are generated SVGs in public/art/. Replace with real images and update "image" in db.json.
