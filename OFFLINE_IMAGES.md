# TrendGroove Offline Images

The storefront originally used many external image URLs. To make the site work without internet, run `cache-images.bat` once while the computer has internet access and MySQL is running.

What it does:
- Downloads every product image referenced by the local `trendgroove.products` table into `frontend/public/product-images/`.
- Updates each product row's `image` value to `/product-images/<local-file>`.
- Downloads hard-coded image URLs found in the frontend source into `frontend/public/offline-images/` and replaces those source URLs with local paths.

After the cache completes, the browser no longer needs internet access for product/brand/source images.

Important:
- Keep the `frontend/public/product-images` and `frontend/public/offline-images` folders when moving the project.
- Run the script again whenever you add a new product image URL to MySQL.
