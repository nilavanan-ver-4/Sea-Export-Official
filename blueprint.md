## Project Overview

The project is a Next.js application that appears to be a website for a seafood business. It includes several pages such as a homepage, product page, contact page, and potentially an admin dashboard and order history page. The application uses React for the UI, with Next.js for server-side rendering and routing. Styling is handled with CSS modules and Tailwind CSS. GSAP and ScrollTrigger are used for animations, particularly in the gallery component.

## Project Features

- **Homepage (`pages/index.js`):** Likely contains a hero section and a gallery. The hero section features a background image with parallax effect, animated text content, and a decorative triangular border line at the bottom, ensured to be visible by adjusting positioning and layering.
- **Product Page (`pages/products.js`):** Displays products in a zig-zag layout, with images and details alternating sides. The product details section has a prominent left border, and individual detail lines are visually separated. Product images are displayed at equal sizes and cover their containers.
- **Contact Page (`/pages/contact.js`):** Designed based on the provided image. Includes a "Contact Us" heading, a descriptive paragraph, a contact information section with icons for address, phone, and email, and a "Send Message" form with fields for full name, email, and message. Styled using Tailwind CSS for layout and appearance.
- **Gallery Component (`components/Gallery.js`):** Displays a collection of images with animations.
  - **3D Parallax Effect:** Images move slightly on mouse hover, creating a sense of depth.
 - **Cinematic Slide Reveal:** Images slide in with a staggered effect on scroll.
- **Navbar Component (`/components/Navbar.js`):** Provides navigation links to the following pages:
  - Home (`/`)
  - About Us (`/about`)
  - Our Values (`/values`)
  - Our Main Products (`/products`)
  - Fische App (`/fische-app`)
  - Our Exports (`/exports`)
  - New Launches (with a dropdown for Launch 1 and Launch 2)
    - Launch 1 (`/launch/launch1`)
    - Launch 2 (`/launch/launch2`)
  - Contact Us (`/contact`)
  - Admin Dashboard (`/admin-dashboard`)
  - Logo (`/logo`)
  - Order History (`/order-history`)
- **Footer Component (`components/Footer.js`):** Displays footer content.
- **Admin Dashboard (`/pages/admin-dashboard.js`):** Placeholder page for administrative tasks.
- **Order History (`/pages/order-history.js`):** Placeholder page for displaying user order history.
- **Logo Page (`/pages/logo.js`):** Placeholder page for logo-related content.
- **Launch 1 Page (`/pages/launch/launch1.js`):** Placeholder page for the first launch sub-page.
- **Launch 2 Page (`/pages/launch/launch2.js`):** Placeholder page for the second launch sub-page.
- **About Us Page (`/pages/about.js`):** Designed based on the provided landing page image. Includes a section with a background, a large heading "Grow Your Business With Us Now?", a descriptive paragraph, two call-to-action buttons ("More Info" and "Sign Up"), placeholder social media icons, and a section with three circular image placeholders. Styled using Tailwind CSS.
- **Our Values Page (`/pages/values.js`):** Placeholder page for the Our Values section.
- **Fische App Page (`/pages/fische-app.js`):** Designed to visually represent a mobile app interface related to fish, based on the provided image. Includes a container styled like a mobile phone screen, sections for app content with placeholder fish images and text, and a box displaying a sample QR code (`/public/placeholder-qr-code.png`). Styled using Tailwind CSS.
- **Our Exports Page (`/pages/exports.js`):** Implemented with a swipeable interface using the Swiper library. Displays multiple slides, each with a layout resembling a product page template, including placeholder content for images, titles, descriptions, and details. Styled using Tailwind CSS. Includes background elements (abstract shapes, rocket, wavy graphic) similar to the New Launches page.
- **New Launches Page (`/pages/new-launches.js`):** Designed as a landing page with a "Boost Your Startup" theme, featuring a prominent heading, text, button, and placeholder background elements (abstract shapes, rocket, wavy graphic).
- **API Route (`/pages/api/hello.js`):** A basic example API route.

## Plan for Current Change
