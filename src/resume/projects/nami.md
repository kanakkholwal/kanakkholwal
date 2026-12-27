---
id: "nami"
title: "Project Nami"
href: "https://github.com/kanakkholwal/nami"
dates: "Mar 2024"
active: false
order: 100
status: "Archived"
category: "Early work"
description: "A travel platform prototype where guides add places, agencies post trips and travellers search both."
technologies:
  - "Next.js"
  - "MongoDB"
  - "NextAuth.js"
  - "Cloudinary"
  - "Tailwind CSS"
links:
  - label: "Source"
    url: "https://github.com/kanakkholwal/nami"
    icon: "github"
---

## Overview

Project Nami was a three-day build in March 2024: a travel platform with three kinds of users, each with their own dashboard. I wanted to see how far I could get with role-based flows in the Next.js App Router and server actions over a weekend.

## Highlights

- **Three roles:** Travellers, local guides and travel agencies each get a separate dashboard after sign-in.
- **Guides add places:** A form to add locations with tags, a description, nearby places and photos.
- **Agencies post trips:** Agencies create trips with details and available seats.
- **Nearby media:** Travellers search places by name or tag, find trips, and see photos and videos posted within 1 km of where they are, using a MongoDB geo query.
- **Auth and media:** Email sign-up with verification and password reset, with image and video uploads stored on Cloudinary.
