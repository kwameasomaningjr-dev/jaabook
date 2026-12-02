# JAABOOK: Project Document

Prepared by Elite Algorithm Dev Group for the JAABOOK client

## 1. Overview

JAABOOK is a simple online bookstore where the client sells his own published books, both physical copies and digital copies (ebooks/PDFs). There are no online payments and no customer accounts. A customer browses the books, adds them to a cart, fills in a short order form and sends the order to the client on WhatsApp. The client then confirms, collects payment and delivers the books himself.

## 2. Goals

- Give the client a clean, professional storefront for his books.
- Make ordering as easy as possible for customers on mobile phones.
- Keep the build and running costs low: no payment gateway, no database, no login system.

## 3. Scope

### In scope

- Home page with featured books
- Books catalogue with search and filter (All, Physical, Digital)
- Book detail page (cover, title, description, price, format)
- Shopping cart (stored in the visitor's browser)
- Guest checkout form that generates a WhatsApp order message
- About the author page and Contact page
- Mobile-first, responsive design
- Basic SEO and social sharing previews

### Out of scope

- Online payments (card or Mobile Money integration)
- Customer accounts and login
- Admin dashboard or CMS
- Automatic delivery of digital files
- Inventory tracking and order history

## 4. How an order works

1. The customer browses and adds books to the cart.
2. At checkout the customer enters name, phone number and, if the cart has any physical book, delivery location.
3. The customer taps Send Order on WhatsApp.
4. WhatsApp opens with a ready-made message to the client's number containing the order details and total.
5. The client replies, agrees payment and delivery with the customer, and delivers the physical or digital book.

### Sample WhatsApp message

Hello JAABOOK, I would like to order:

- 1 x Book Title (Physical) - GH₵00
- 1 x Book Title (Digital) - GH₵00

Total: GH₵00

Name: ... Phone: ... Delivery location: ... (physical books only)

## 5. Pages and features

- **Home:** hero section, featured books, short author intro, call to action.
- **Books:** grid of all books with format badges and a filter.
- **Book detail:** large cover, description, format, price, Add to Cart.
- **Cart and checkout:** edit quantities, remove items, order form, Send Order on WhatsApp.
- **About:** the author's story and published works.
- **Contact:** WhatsApp button, phone and social links.

## 6. Content management

There is no admin panel. All books live in a single data file (books.json) containing title, slug, price, format (physical, digital or both), cover image, description and availability. The client sends new books, price changes or corrections and Elite Algorithm Dev Group updates the file under the support agreement (SLA).

## 7. Technical approach

- **Type:** static website, no backend and no database.
- **Stack:** Next.js (static export) or Vite with React, Tailwind CSS.
- **Cart:** browser localStorage.
- **Orders:** WhatsApp click-to-chat link (wa.me) with a pre-filled, URL-encoded message.
- **Hosting:** Vercel or Netlify free tier, with a custom domain if the client wants one.
- **Images:** optimised book covers (WebP).

## 8. Non-functional requirements

- Works well on low-end phones and slow connections.
- Fast loading, with page weight kept small.
- Accessible: readable fonts, good contrast, large tap targets.
- Basic SEO: page titles, meta descriptions, Open Graph previews for sharing on WhatsApp and social media.

## 9. Deliverables

- Deployed live website
- Source code in a repository
- books.json template with the client's books loaded
- Short handover note on how to request book updates

## 10. Information needed from the client

- WhatsApp number for orders
- List of books: title, price, format, description and cover image
- Author bio and photo
- Preferred colours, logo (if any) and domain name
- Delivery areas or delivery notes for physical books

## 11. Maintenance

Book additions, price changes and small content edits are handled through the support and modification SLA. Larger changes, such as adding payments or an admin panel, are quoted separately.

## 12. Assumptions and risks

- The client confirms payment and handles delivery himself.
- Digital books are sent manually by the client after payment, so file links are not exposed on the website.
- Without an admin panel, every catalogue change goes through the developer.
