# Auction House

An auction website built for Noroff Semester Project 2. Users register with a Noroff student email, list items for sale and bid on other listings with credits.

**Live demo:** [auctionhouze.netlify.app](https://auctionhouze.netlify.app/)

---

<img width="1006" height="609" alt="showcaseAuction" src="https://github.com/user-attachments/assets/b9b70bc8-fd31-4581-b392-8f22486ae53e" />


## Description

Auction House is a multi-page site built on the [Noroff Auction API](https://docs.noroff.dev/docs/v2/auction-house/listings). New users get 1000 credits when they register. Visitors who are not logged in can still browse and search listings.

- Register and log in with a `stud.noroff.no` email
- Browse and search all active listings without logging in
- Create, edit and delete your own listings with title, description, media gallery and end date
- Place bids on other users' listings and see the bid history
- Profile page with avatar, credit balance, your listings and your wins
- Placeholder image when a listing or avatar image is missing or fails to load
- Style guide page that documents colors, fonts and components

## Built With

- HTML and JavaScript (ES modules)
- [Tailwind CSS](https://tailwindcss.com)
- [Noroff Auction API](https://docs.noroff.dev/)
- [ESLint](https://eslint.org), [Prettier](https://prettier.io) and [Husky](https://typicode.github.io/husky/) with lint-staged

## Getting Started

### Installing

1. Clone the repo:

```bash
git clone https://github.com/evrlong/semester-project-2.git
cd semester-project-2
```

2. Install the dependencies (this also sets up the Husky Git hooks):

```bash
npm install
```

### Running

1. Build the CSS once:

```bash
npm run tailwind:build
```

2. While you work, rebuild the CSS automatically:

```bash
npm run tailwind:watch
```

3. Open `public/index.html` (or another HTML file in `public/`) in your browser, for example with the VS Code Live Server extension.

Other scripts:

- `npm run lint` / `npm run lint:fix`: lint the code and fix simple issues
- `npm run format` / `npm run format:check`: format and check with Prettier
- `npm test`: runs the lint check

Before each commit, Husky runs `lint-staged` to format and lint the changed files.

## Project Structure

```
public/
  *.html                # one HTML file per page
  assets/
    css/                # built Tailwind CSS and theme
    js/                 # one script per page
    js/shared/          # shared API, auth and rendering code
src/
  styles/tailwind.css   # Tailwind source
```

## Contributing

This is a school project, but suggestions are welcome. Open an issue or a pull request so the change can be reviewed.

## Contact

[My GitHub profile](https://github.com/evrlong)

## Acknowledgments

- Listing and user data from the [Noroff API](https://docs.noroff.dev/).
