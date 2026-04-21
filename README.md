# FoodBridge - Smart Food Waste Redistribution

FoodBridge is a frontend prototype for reducing food waste by connecting restaurants with surplus food to NGOs and shelters.

The project demonstrates how data structures and algorithms can support:
- smarter donor-to-receiver matching
- shortest route calculation
- optimized redistribution decisions

## Features

- Modern landing page with project workflow and algorithm highlights
- Role-based login modals for:
  - Restaurant
  - NGO / Receiver
  - Admin
- Dynamic dashboard views by role
- Restaurant panel for listing surplus food
- NGO panel for accepting available food offers
- Admin panel for network/activity monitoring
- Demo credentials prefilled in login modals

## Algorithms Included

Core algorithm logic is provided in [algorithms.js](algorithms.js):
- Greedy-style matching placeholder (`greedyMatch`)
- Dijkstra shortest path (`shortestPath`) on a sample weighted graph

Basic food listing and matching flow is available in [app.js](app.js).

## Project Structure

- [index.html](index.html) - Main FoodBridge landing page + unified dashboard UI
- [login.html](login.html) - Alternate dashboard/login style page
- [app.js](app.js) - Basic add/list/match interactions
- [algorithms.js](algorithms.js) - Graph + matching algorithm logic
- [style.css](style.css) - Shared basic styles

## Tech Stack

- HTML5
- CSS3
- JavaScript (Vanilla)

## Run Locally

No build step is required.

1. Clone or download the repository.
2. Open the project folder.
3. Open [index.html](index.html) in your browser.

Optional:
- Open [login.html](login.html) to view the alternate interface.

## Demo Login Credentials

From [index.html](index.html):
- Restaurant: `restaurant@demo.com` / `demo123`
- NGO: `ngo@demo.com` / `demo123`
- Admin: `admin@foodbridge.com` / `admin123`

## Notes

- This is currently a frontend/demo implementation.
- Data is in-memory and resets on refresh.
- `greedyMatch` is intentionally simplified and can be extended with real matching criteria (distance, expiry priority, demand score, etc.).

## Future Improvements

- Backend API integration (Node.js/Express + database)
- Real-time updates and notifications
- Authentication and role-based authorization
- Geo-based routing with real map APIs
- Persistent food inventory and delivery history

## License

This project is for educational/demo purposes.