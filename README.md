# Zászlókvíz

A Hungarian-language PWA for learning national flags: <https://malloc9.github.io/flags/>

Pick a continent or the whole world, choose a round length, and match each flag to one of four countries.
It works offline after the first visit. Settings and best scores stay on the device.

## Development

```bash
npm install
npm run dev
npm test
npm run build
```

Every push to `main` is tested, built and deployed to GitHub Pages.

Country names and continents live in `src/countries.ts`; the quiz rules are in `src/quiz.ts`.

Flags come from [flag-icons](https://github.com/lipis/flag-icons) (MIT, see `public/flags/LICENSE.txt`).
The typeface is [Bricolage Grotesque](https://github.com/ateliertriay/bricolage) (SIL Open Font License).
