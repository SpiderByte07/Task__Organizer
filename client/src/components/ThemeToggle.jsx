import React from 'react';
import { BsMoonStarsFill, BsSunFill } from 'react-icons/bs';
import './ThemeToggle.css'; // Import the new styles

// This component takes the same props as your old button
function ThemeToggle({ toggleTheme, currentTheme }) {
  return (
    <label className="theme-switch" htmlFor="theme-toggle">
      <input
        type="checkbox"
        id="theme-toggle"
        onChange={toggleTheme}
        // The switch is "on" (checked) when the theme is dark
        checked={currentTheme === 'dark'}
      />
      <span className="slider">
        <BsSunFill className="icon sun" />
        <BsMoonStarsFill className="icon moon" />
      </span>
    </label>
  );
}

export default ThemeToggle;