# 🎲 Tenzies

Tenzies is a fun and interactive dice game built using **React**.  
The objective of the game is to roll the dice until **all dice show the same number**. Players can click on individual dice to **hold** their value between rolls.

This project is a great example of **React state management, hooks, and interactive UI design**.

---

## Game Rules

- The game starts with **10 dice**, each showing a random value (1–6)
- Click on a die to **hold** it (freeze its value)
- Click **Roll** to roll only the unheld dice
- The game is won when:
  - All dice have the **same value**
  - All dice are **held**
- After winning, click **New Game** to play again

---

## Features

- Interactive dice rolling gameplay
- Built using **React Hooks**
- Confetti animation on winning 🎉
- Keyboard focus for accessibility after winning
- Screen reader support using ARIA live regions
- Random dice generation with unique IDs

---

## Technologies Used

- React.js
- JavaScript (ES6+)
- CSS
- nanoid (for unique IDs)
- react-confetti (win animation)

---

## Project Structure
Tenzies
|__tenzies
|____ src
    |__ components
      |__ Die.jsx
    |__ App.jsx
    |__ index.css
    |__ main.jsx

---

##  How the Game Works

### State Management
- `dice` – Array of dice objects with:
  - `value` (1–6)
  - `isHeld` (true/false)
  - `id` (unique identifier)

### Core Logic
- `rollDice()` rolls only unheld dice
- `hold(id)` toggles the hold state of a die
- Game win condition checks if:
  - All dice have the same value
  - All dice are held

---
## Screenshots
*<img width="500" height="500" alt="Image121 (2)" src="https://github.com/user-attachments/assets/8b013b9d-687a-439e-9e8f-cc129cbf9bef" />


## React Concepts Used

- `useState` – Manage dice state
- `useEffect` – Detect win condition and focus button
- `useRef` – Programmatically focus the button
- Conditional rendering
- Component-based architecture

---

## How to Run the Project

1. Clone the repository:
   ```bash
   git clone https://github.com/Damu987/Tenzies.git
2. Navigate to the project directory: cd tenzies
   * Install dependencies: npm install
   * Start the development server: npm run dev
   * Open in your browser:`http://localhost:5173`

## Learning Outcomes

* React state and derived state
* Handling user interactions
* Using hooks effectively
* Accessibility best practices
* Building interactive games with React
* 
## Future Improvements

* Add roll counter
* Add timer
* Save best score
* Mobile responsiveness
* Difficulty levels

 ## Author

Damini S
Frontend Developer (Fresher)

 ## Acknowledgements

 * Scrimba React Course
 * React Documentation
 * Open-source React Community


---



