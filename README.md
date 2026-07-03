# React To-Do App

## Project Description

 a simple To-Do application built with React that demonstrates the core React fundamentals including JSX, functional components, props, useState, useEffect, conditional rendering, and list rendering.

## Features

- Add new tasks
- Delete tasks
- Display total number of tasks
- Show a message when there are no tasks
- Update the browser tab title with the task count


# React Fundamentals Notes

## JSX
JSX allows developers to write HTML-like syntax inside JavaScript. React converts JSX into JavaScript that browsers can understand.

## Functional Components
Functional components are JavaScript functions that return JSX. They are the recommended way to build React applications.

## Props
Props (properties) are used to pass data from a parent component to a child component. Props are read-only.

## useState
The `useState` Hook allows functional components to store and update data (state). Updating state causes the component to re-render.

## useEffect
The `useEffect` Hook runs code after a component renders. In this project, it updates the browser tab title whenever the number of tasks changes.

## Conditional Rendering
Conditional rendering displays different content depending on a condition. This project displays **"No tasks yet."** when the task list is empty.

## List Rendering
List rendering uses the `map()` method to display multiple items. Each item must have a unique `key` prop for React to efficiently update the UI.

---

## Technologies Used

- React
- Vite
- JavaScript
- CSS