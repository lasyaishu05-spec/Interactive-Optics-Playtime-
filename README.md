# Interactive Virtual Science Lab

A generic, data-driven React application for performing interactive science lab activities via drag-and-drop. Built with React, Tailwind CSS, and the native Web Audio API.

## Features
- **Data-Driven Engine**: The core engine (`useLabEngine.js`) is completely agnostic to specific labs.
- **Drag & Drop**: Native HTML5 drag-and-drop with keyboard accessibility (click item, then click target).
- **Sound Effects**: Procedurally generated placeholder sounds using the Web Audio API. 
- **No-Code Lab Creation**: Add new labs simply by creating a configuration object.

## How to Add New Labs

You can add new labs **without modifying any core engine code**. Everything is driven by configuration files.

1. Open `src/labs/curvedSurfacesConfig.js` (or create a new config file and import it).
2. Define a new lab object conforming to the `LabSchema` (see `src/labs/schema.js`).
3. Add it to the `allLabs` array.

### Configuration Shape Example

```javascript
export const myNewLab = {
  id: "my-unique-lab-id",
  title: "My Awesome Lab",
  subject: "Chemistry",
  description: "Learn chemistry safely in the browser.",
  equipment: [
    { id: "beaker", name: "Beaker", icon: "Beaker", type: "container" },
    { id: "burner", name: "Bunsen Burner", icon: "Flame", type: "heat-source" }
  ],
  steps: [
    {
      id: "step-1",
      instruction: "Place the beaker on the burner.",
      requiredAction: { type: "drag-drop", itemId: "beaker", targetId: "burner" },
      onSuccess: { sound: "click", feedback: "Well done!", advanceTo: null },
      onFailure: { feedback: "Try dragging the beaker onto the burner." }
    }
  ],
  completionMessage: "You finished the lab!"
};
```

## Running Locally

```bash
npm install
npm run dev
```

## Custom Audio

The application currently synthesizes sounds using oscillators to provide an immediate out-of-the-box experience. To use real audio files:
1. Place your audio files (e.g., `pour.mp3`, `click.wav`) in the `public/sounds/` directory.
2. Update the `soundManager.loadSound` calls to load these files.
