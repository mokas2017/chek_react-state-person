# React Checkpoint: Class Component + Timer

This project follows the Create React App (CRA) structure and scripts and implements the required features:

- App.js converted to a class-based component
- `state` includes a `person` object `{ fullName, bio, imgSrc, profession }`
- `shows` boolean to toggle visibility of the profile
- A live field shows the time interval since the component was mounted (via lifecycle + `setInterval`)
- Well-commented code to explain each part

## How to run

```bash
# From the project root
npm install
npm start
```

- App runs at http://localhost:3000
- Build with `npm run build`

## File Highlights
- `src/App.js`: Class-based component with state, toggle button, and mount timer
- `src/index.js`: React 18 `createRoot` bootstrap
- `src/App.css`: Minimal styling

## Notes
- This repo uses `react-scripts@5` to mirror CRA. If you prefer Vite or Next.js, you can migrate easily later.
