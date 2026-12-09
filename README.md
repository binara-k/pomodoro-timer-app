# Pomodoro Timer

A productivity timer built using HTML, CSS, and JavaScript, following the Pomodoro Technique. It helps users manage their time by alternating between focused work sessions and short breaks.

## Application Screenshot

![Pomodoro Timer Application](screenshots/pomodoro.png)

## Features

- **Customizable Focus Duration:** Set focus sessions from 1 to 180 minutes.
- **Customizable Break Duration:** Set break sessions from 1 to 60 minutes.
- **Start, Pause, and Reset:** Easily control the timer.
- **Automatic Session Switching:** Automatically switches between focus and break sessions.
- **Sound Notifications:** Plays a notification sound when a session ends.
- **Sound Control:** Enable or disable notification sounds.
- **Session Counter:** Tracks completed focus sessions.
- **Local Storage:** Saves custom durations, completed sessions, and sound preferences even after refreshing the browser.
- **Responsive Design:** Provides a user-friendly interface on different screen sizes.

## Technologies Used

- **HTML5** – Structures the timer interface.
- **CSS3** – Styles the layout, buttons, timer, and visual elements.
- **JavaScript (ES6)** – Implements countdown functionality, timer controls, and session management.
- **Web Audio API** – Generates notification sounds.
- **Local Storage API** – Stores user settings and completed session counts in the browser.
- **Font Awesome 6.5.0** – Provides icons for the timer controls.

## Project Structure

```text
pomodoro-timer-app/
│
├── index.html
├── style.css
├── script.js
├── screenshots/
│   └── pomodoro.png
└── README.md
```

## Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/binara-k/pomodoro-timer-app.git
```

### 2. Navigate to the Project Folder

```bash
cd pomodoro-timer-app
```

### 3. Run the Application

Open the `index.html` file in your web browser.

No additional installations or setup are required.

**Note:** An internet connection is required to load Font Awesome icons from the CDN.

## How to Use

1. Open the Pomodoro Timer in your web browser.
2. Set your preferred focus and break durations.
3. Click **Apply Settings** to save your preferences.
4. Click **Start** to begin the countdown.
5. Use **Pause** to pause the timer when needed.
6. Use **Reset** to restart the current session.
7. When a focus session finishes, the timer automatically switches to a break.
8. After the break finishes, a new focus session begins.
9. Enable or disable sound notifications using the checkbox.

## Learning Outcomes

This project helped me practise:

- Creating interactive web interfaces using HTML and CSS.
- Implementing countdown timers using JavaScript.
- Working with JavaScript functions, event listeners, and conditional statements.
- Managing application state using JavaScript variables.
- Using `setInterval()` and `clearInterval()` for timer functionality.
- Generating sounds using the Web Audio API.
- Storing and retrieving data using the Local Storage API.
- Updating webpage content dynamically using the DOM.

## Developer

**Binara Karunathilake**