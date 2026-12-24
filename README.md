# Social Connect

A responsive social media frontend for the Route Academy assignment, built by **Reham Mostafa Ragheb**. Users can create an account, sign in, share posts, talk in comments, manage their own content, update their profile photo, and change their password.

## Tech stack

React 19, Vite, JavaScript, Tailwind CSS 4, React Router DOM, Axios, React Hook Form, and Zod.

## Getting started

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
cp .env.example .env
npm run dev
```

Open the local URL shown by Vite. To make a production build:

```bash
npm run build
npm test
npm run preview
```

`VITE_API_URL` defaults to `https://route-posts.routemisr.com`. The sample `.env` shows the optional override. Never put private tokens in a Vite environment variable, since it is exposed to the browser. This app stores the signed in token in browser `localStorage` and sends it as `Authorization: Bearer <token>`.

## Features and routes

| Route | Purpose |
| --- | --- |
| `/register` | Create a real Route Posts account |
| `/login` | Sign in |
| `/` | Paginated home feed, composer, post actions |
| `/posts/:id` | Post details and comments |
| `/profile` | Authenticated user data, own posts, photo upload |
| `/settings` | Change password |

All content routes require a token. The application loads `/users/profile-data` on refresh. Post and comment edit/delete controls are shown only when the authenticated user's ID matches the content author's ID. The API documents owner authorization; live owner checks have not been tested here.

## API contracts

The implementation follows the [official Route Academy Postman documentation](https://documenter.getpostman.com/view/5709532/2sBXcBnNAq) and the [Route Posts overview](https://route-posts.routemisr.com/). Auth uses JSON bodies for `POST /users/signup`, `POST /users/signin`, and `PATCH /users/change-password`. Photo upload, post creation/updates, and comment creation/updates use `FormData`. API responses use `data` and paginated lists expose `meta.pagination.nextPage`. See `src/api/services.js` for the endpoint map.

API error responses are treated as untrusted. `src/api/errors.js` maps HTTP statuses to fixed, safe messages and never displays server supplied error text, which could echo passwords or tokens. Client side form validation uses fixed messages. Run `npm test` to check this behavior.

## Deployment

Push the project to GitHub and import it in Vercel as a Vite project. Build command: `npm run build`; output directory: `dist`. `vercel.json` rewrites client side routes to `index.html`, so direct visits to `/profile` and `/posts/:id` load the app. Set `VITE_API_URL` only if your API host differs.

## Verification and limitations

The public API documentation and unauthenticated live endpoint behavior were inspected. The live `/posts` request returned the documented 401 without a token. The production build, error sanitization tests, and desktop/mobile authentication layouts were checked. Registration is available in the app so the project owner can create her own account. **Registration, sign in, authenticated feed/profile data, photo upload, password change, and post/comment CRUD were not exercised with a real account.** No account credentials or token are included in source control. The app uses browser confirmation for deletion. Features outside this assignment, such as follow suggestions or notifications, are not included.

## Author

Reham Mostafa Ragheb
