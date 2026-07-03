# Drag & Drop

> A vanilla JavaScript drag-and-drop application built with the HTML Drag and Drop API that allows users to move items seamlessly between two containers.

---

## Demo

---

## Tech Stack

| Technology       | Usage                                    |
| ---------------- | ---------------------------------------- |
| HTML5            | Page structure and Drag & Drop API       |
| CSS3             | Styling, animations, visual feedback     |
| JavaScript (ES6) | Drag event handling and DOM manipulation |

---

## Features

- Drag items between two containers
- Built using the native HTML Drag & Drop API
- Visual feedback while dragging
- Highlight active drop zones
- Move items back and forth
- Responsive layout
- Smooth animations and transitions
- No external libraries

---

## Project Structure

```text
drag-and-drop/
├── index.html
├── style.css
└── script.js
```

---

## How It Works

1. Each draggable item uses the `draggable="true"` attribute.
2. When dragging begins, the selected item receives a `.dragging` class.
3. Drop zones listen for `dragover` events and call `preventDefault()` to allow dropping.
4. When the item is dropped, JavaScript finds the currently dragged element.
5. `appendChild()` moves the item into the new container.
6. The dragging styles are removed after the operation completes.

---

## Core JavaScript Concepts

### HTML Drag & Drop API

The browser provides built-in drag-and-drop functionality through native events.

```javascript
element.addEventListener("dragstart", ...)
```

---

### Event Lifecycle

This project demonstrates how multiple browser events work together:

- `dragstart`
- `dragover`
- `dragleave`
- `drop`
- `dragend`

Each event controls a different stage of the drag operation.

---

### DOM Manipulation

Moving an item requires only:

```javascript
parent.appendChild(element);
```

The existing DOM node is moved instead of duplicated.

---

### Event Handling

`preventDefault()` enables dropping inside valid containers.

Without it, the browser blocks the drop action.

---

## What I Learned

- How the HTML Drag & Drop API works
- Why `preventDefault()` is required during `dragover`
- How drag lifecycle events interact
- That `appendChild()` moves existing DOM elements
- How CSS classes improve user feedback during interactions

---

## License

MIT
