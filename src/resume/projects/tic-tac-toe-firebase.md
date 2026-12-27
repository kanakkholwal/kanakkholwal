---
id: "tic-tac-toe-firebase"
title: "Tic-Tac-Toe with Firebase"
href: "https://tic-tac-toe-nextjs.vercel.app"
dates: "Dec 2022 - Apr 2023"
active: false
order: 100
status: "Archived"
category: "Early work"
description: "An early full-stack Next.js tic-tac-toe with Firebase sign-up and login and a start on inviting an opponent by email."
technologies:
  - "Next.js"
  - "Firebase Auth"
  - "Firestore"
  - "Firebase Admin"
  - "SCSS"
links:
  - label: "Source"
    url: "https://github.com/kanakkholwal/tic-tac-toe"
    icon: "github"
  - label: "Website"
    url: "https://tic-tac-toe-nextjs.vercel.app"
    icon: "globe"
---

## Overview

One of my first full-stack projects: a tic-tac-toe game on Next.js with real accounts. I used it to learn Firebase Auth, Firestore and API routes end to end. The game board works; the multiplayer side was only partly built.

## Highlights

- **Accounts:** Sign up, log in and log out through Firebase Auth, with API routes using the Admin SDK to check sessions.
- **Game board:** Win and draw detection across all eight lines, with turn tracking.
- **Opponent invites:** An API route creates a waiting game for both players by email in Firestore; turning that into live rooms was the next step I never finished.
