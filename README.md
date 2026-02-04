# TaskMate – Task Manager App 📝

Hi! This is **TaskMate**, a simple task manager app I built to keep track of my daily to-dos. 

I built this project because I often forget small tasks, and most to-do apps out there have too many complicated features I don't need. I wanted to build something clean, simple, and functional that solves the problem of "where did I write that note down?".

## Features
Here is what the app can actually do:
*   **Add Tasks**: Write a task and add it to the list.
*   **Prioritize**: You can set tasks as **Low (Blue)**, **Medium (Orange)**, or **High (Red)** priority before adding them.
*   **Mark as Done**: Tap on a task to cross it out when you finish it.
*   **Delete Tasks**: Long-press on any task to remove it permanently.
*   **Persist Data**: Tasks are saved on your phone, so they are still there when you close and reopen the app.

## Tech Stack
*   React Native (using Expo)
*   JavaScript
*   AsyncStorage (for saving data locally)

## Screens / Demo
You can try running the app on your phone using Expo Go!

**[Link to Expo Go project - Insert Link Here]**

*(Here are some screenshots of the app running)*

| Home Screen | Adding a Task |
|:---:|:---:|
| ![Home Screen](path/to/screenshot1.png) | ![Add Task](path/to/screenshot2.png) |

## How to Run Locally
If you want to run this code on your own laptop, here are the steps. I assume you have Node.js installed.

1.  **Clone the repo** (or download the files).
2.  Open your terminal in the project folder.
3.  Install the dependencies:
    ```bash
    npm install
    ```
4.  Start the app:
    ```bash
    npx expo start
    ```
5.  Scan the QR code with the **Expo Go** app on your phone (Android/iOS).

## Challenges I Faced
Building this wasn't as easy as looking at a tutorial! I faced a few real headaches:

*   **State Management Bugs**: Managing the task state correctly when adding, deleting, and updating tasks was tricky. I spent extra time fixing bugs where the list wouldn't update immediately or would delete the wrong item.
*   **Saving Data**: Understanding how to use `AsyncStorage` with `useEffect` took me a while. At first, my tasks would disappear every time I refreshed the app, which was really frustrating until I figured out the logic for saving vs. loading.

## What I Learned
*   How to pass data between components using Props.
*   How `useState` and `useEffect` actually work in a real app, not just in theory.
*   Using `FlatList` is much better for scrolling lists than just using a simpler View.
*   Debugging real issues like "why is this button not working?" taught me a lot about reading error messages.

## Future Improvements
If I have more time, I'd like to add:
*   **Dark Mode**: Because everyone loves dark mode.
*   **Edit Task**: Currently you have to delete and re-add if you make a typo. I want to fix that.
*   **Notifications**: Reminders for high-priority tasks.

## Final Note
Thank you for checking out my project! It’s not perfect, but I learned a lot building it from scratch.

— **Prince Dubey**
So, that's it!
