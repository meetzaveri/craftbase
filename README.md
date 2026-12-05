# Craftbase

[![npm version](https://img.shields.io/npm/v/craftbase)](https://www.npmjs.com/package/craftbase)

Craftbase is a minimal online whiteboard. You open it and start drawing instantly. There is no signup and no setup required.

**Try it:** [craftbase.org](https://craftbase.org)

![Craftbase demo](./src/assets/craftbase-demo.gif)


## History and motivation

I released the first alpha of Craftbase in 2022. You can see the [LinkedIn post](https://lnkd.in/p/dewZWSsY) from back then.

My early motivation came from [Excalidraw](https://excalidraw.com), [tldraw](https://www.tldraw.com) and [Whimsical](https://whimsical.com). Using them is what got me started on building my own whiteboard. Also taking bit of inspiration from [jsbin](https://jsbin.com/), like how you can debug and brainstorm with web apps, share it with peers and once you are done, you can just literally exit and throw it away. Just like that , in craftbase, you can brainstorm your ideas on canvas to understand either software architecture, working model of a specific technology or start impromptu discussions , share with others and instead of throwing away, given that its infinite canvas, you can erase it or draw somewhere else on other space in the board.

Recently, with advent of coding agents, I am reviving it back again and maintaining it. Flying under the radar, but to let you know, I use it for my daily work, whether its for annotating on software's UI/UX (like you can take screenshot of a web page, drag it on craftbase board, draw/annotate on it and report back to the team), understanding the working model of some component or brainstorming with customer prospects.

## How it's built

![Architecture](./src/assets/craftbase_frontend_architecture.png)

P.S. *this architecture diagram is infact drawn on craftbase board* :)

The canvas is rendered with [two.js](https://github.com/jonobr1/two.js), a 2D drawing library by [Jono Brandel](https://github.com/jonobr1). Two.js draws the scene. React handles the UI and state around it.

The main component is the `Board`. It owns the canvas, the sidebar and the floating toolbar. Rendering goes through this chain:

```
Board (global state) → Canvas → ElementsRenderer → Component Element (event handler for each element) → Component Factory
```

`Canvas` has the rendering logic and the input handling (mouse, drag, zoom, pan). Each element type (shape, arrow, pencil stroke) has two parts:

- **Factory.** Produces the element's template definition. Lives in `src/factory/`.
- **Element.** A React component that mounts the element into the scene and attaches its event listeners. Lives in `src/components/elements/`.

State is shared through React Context (`BoardContext`). There is no global store.

**Stack:** React, TypeScript, Vite, Two.js, Apollo Client and Hasura (GraphQL).

## Use it in your React app

Craftbase is also shipped as an npm package. You can embed the whiteboard in your own React app with the `<Craftbase />` component.

```sh
npm install craftbase
```

```tsx
import { useRef, useState } from 'react'
import { Craftbase } from 'craftbase'
import type { CraftbaseData, CraftbaseHandle } from 'craftbase'
import 'craftbase/style.css'

export function Whiteboard() {
    const [data, setData] = useState<CraftbaseData>()
    const board = useRef<CraftbaseHandle>(null)

    return <Craftbase initialData={data} onChange={setData} ref={board} />
}
```

The board is 600px tall and full width by default. Change it with the `width` and `height` props. It needs `react` and `react-dom` 18 or 19. For props, saving and loading data and the full API, see the [package docs on npm](https://www.npmjs.com/package/craftbase?activeTab=readme).

## Running it locally

This repo is the frontend. The backend is in [craftbase-hasura](https://github.com/craftbase-org/craftbase-hasura). You need both running to use the full app locally.

### Backend

Follow the setup steps in the [craftbase-hasura README](https://github.com/craftbase-org/craftbase-hasura).

### Frontend

Install dependencies:

```bash
yarn
```

Create a `.env` file in the project root. Copy the contents of `.envexample` into it.

Start the dev server:

```bash
yarn start
```

The app runs at [http://localhost:5180](http://localhost:5180) and hot-reloads as you edit.

Other scripts:

```bash
yarn build       # production build into ./dist
yarn preview     # serve the production build locally
yarn typecheck   # tsc --noEmit
yarn test        # unit tests (vitest)
yarn test:e2e    # end-to-end tests (playwright)
```

## Contributing
I work on this mostly on weekends. So expect the occasional bug. If you hit one, or want a feature, [open an issue](https://github.com/craftbase-org/craftbase/issues).
