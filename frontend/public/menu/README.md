# Menu photos

Put your dish photos in this folder and reference them from the menu data.

## How to add a photo to a menu item
1. Drop an image here, e.g. `zinger-burger.jpg` (square-ish works best,
   ~800×800px, JPG or WebP, ideally under ~200 KB each).
2. Open `frontend/src/App.jsx`, find the item in the `MENU` array, and set its
   `img` field to the public path:

   ```js
   { id:'m7', cat:'burgers', n:'Zinger Burger', ..., icon:'🍔', img:'/menu/zinger-burger.jpg' },
   ```

Files in `public/` are served from the site root, so `public/menu/zinger-burger.jpg`
is referenced as `/menu/zinger-burger.jpg`. If an image is missing or fails to
load, the card automatically falls back to the emoji — nothing breaks.

You can also point `img` at a full URL from a source you're licensed to use.

## Where to get images (legally)
- **Best:** your own photos of your actual dishes.
- **Free stock (check the license):** Unsplash, Pexels, Pixabay.
- **Paid stock:** Shutterstock, Adobe Stock, iStock.

Do **not** use images pulled from Google image search or other restaurants'
marketing — those are copyrighted and using them on a live commercial site can
expose you to legal claims.
