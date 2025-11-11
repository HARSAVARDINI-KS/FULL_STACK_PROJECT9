# Getting Started with Create React App

React Core Concepts Demo
========================

This small React + TypeScript app demonstrates:

- Components and JSX
- Props and State with `useState`
- Composition (Header, Button, Counter, Display)
- Controlled Forms (`onChange`, `onSubmit`)
- Common Events (`onClick`, `onMouseEnter`, `onKeyDown`, `onScroll`)

Quickstart
----------

```bash
cd react-core-concepts
npm start
```

Open `http://localhost:3000` to view it in the browser.

Build for production:

```bash
npm run build
```

Project Structure
-----------------

- `src/components/Header.tsx`: Simple header using props
- `src/components/Button.tsx`: Reusable button showing props + local state
- `src/components/Counter.tsx`: `Counter` and `Display` components
- `src/components/UserForm.tsx`: Controlled form example
- `src/components/EventsDemo.tsx`: Mouse/keyboard/scroll events
- `src/App.tsx`: Wires all examples together

Learning Notes
--------------

- JSX must return a single root (or use Fragments `<>...</>`)
- Props are read-only inputs to a component
- State changes trigger re-renders
- Controlled inputs bind `value` to state and update via `onChange`
- Pass handler references, not calls: `onClick={handleClick}`

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.\
You will also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can’t go back!**

If you aren’t satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you’re on your own.

You don’t have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn’t feel obligated to use this feature. However we understand that this tool wouldn’t be useful if you couldn’t customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).
