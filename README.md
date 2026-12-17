# ShopSphere — Responsive E-Commerce Storefront

A polished, responsive storefront built with **HTML5, CSS3 and vanilla JavaScript**. This project demonstrates common e-commerce interactions without requiring a framework, backend or build tools.

## Live demo
Open `index.html` in your browser, or publish the repository with GitHub Pages.

## Features
- Responsive storefront layout for desktop, tablet and mobile
- Product catalogue with category filters
- Live product search and sorting by price or name
- Add-to-cart, quantity controls and remove-item actions
- Wishlist with saved state
- Cart and wishlist persistence using `localStorage`
- Cart subtotal and demo checkout
- Checkout form validation using native browser validation
- Newsletter form interaction
- Accessible labels, live status messages and keyboard-friendly controls

## Tech stack
- HTML5
- CSS3 (Grid, Flexbox, media queries, transitions)
- JavaScript (ES6+, DOM manipulation, events, arrays)
- Browser LocalStorage API

## Run locally
1. Download or clone this repository.
2. Open the project folder.
3. Double-click `index.html`, or use the VS Code Live Server extension.

No installation or build command is required.

## Project structure
```text
shopsphere/
├── index.html
├── styles.css
├── script.js
└── README.md
```

## Test checklist
- [ ] Search for a product by its name.
- [ ] Filter products by each category.
- [ ] Sort products from low to high and high to low.
- [ ] Add the same product more than once and check its quantity.
- [ ] Increase and decrease quantities; remove an item.
- [ ] Refresh the page and confirm cart data persists.
- [ ] Add and remove wishlist items; refresh and verify persistence.
- [ ] Try submitting checkout with missing or invalid details.
- [ ] Complete a demo checkout and confirm the cart clears.
- [ ] Test the mobile navigation and layout at narrow widths.

## Important notes
- This is a frontend portfolio/demo project. It does not connect to a real inventory, payment gateway, authentication system or order-management backend.
- Product photos are loaded from Unsplash and require an internet connection.
- Checkout is simulated. No real payment or order is created.

## Future enhancements
- Connect a REST API and database.
- Add user authentication and order history.
- Integrate a secure payment provider in a backend environment.
- Add automated UI tests with Playwright or Selenium.

---
Created as a frontend development portfolio project.
