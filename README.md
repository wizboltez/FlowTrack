# FlowTrack

A minimal, effective task tracking Chrome Extension with workspaces, deadlines, and a sleek custom progress bar.

## ✨ Features
- **Workspaces:** Group your tasks by project. You can seamlessly add, rename (✏️), or delete (🗑️) entire workspaces.
- **Task Management:** Add to-dos with optional deadlines and detailed notes. Edit or delete tasks on the fly!
- **Progress Tracking:** A custom, pill-shaped progress bar updates in real-time as you check off tasks in each workspace.

## 🚀 Installation & Setup

### 1. Start the Backend Server
This extension requires a local backend server to save your workspaces and tasks.
1. Open your terminal and navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install the necessary dependencies (if you haven't already):
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   node server.js
   ```

### 2. Load the Extension in Chrome
1. Open Chrome and navigate to `chrome://extensions/`.
2. Turn on **Developer mode** using the toggle in the top right corner.
3. Click **Load unpacked** and select the `extension` folder from this project directory.
4. Pin the **FlowTrack** extension to your toolbar and click it to get started!

## 📸 Screenshots

| Workspaces View | Task View |
|:---:|:---:|
| <img src="screenshots/workspace_view.png" width="300" alt="Workspaces View" /> | <img src="screenshots/task_view.png" width="300" alt="Task View" /> |
