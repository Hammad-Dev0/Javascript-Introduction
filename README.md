# 📘 JavaScript DOM Manipulation Demo

A simple and beginner-friendly project demonstrating how to use **JavaScript DOM (Document Object Model)** to interact with HTML elements. This project covers basic concepts like event handling, style changes, attribute manipulation, and class toggling using **vanilla JavaScript** and **Tailwind CSS**.

---

## 🚀 Features

### 1. Change Font Size

* Click button to dynamically change paragraph font size.
* Demonstrates:

  * `querySelector`
  * `addEventListener`
  * Inline styling via `.style`

---

### 2. Change Text Color

* Button click changes text color to blue.
* Demonstrates:

  * DOM selection
  * CSS manipulation through JavaScript

---

### 3. Bulb ON/OFF (Image Toggle)

* Simulates a real-world bulb switch.

* Click **Turn Off** → shows OFF image

* Click **Turn On** → shows ON image

* Demonstrates:

  * Changing HTML attributes (`src`)
  * Real-time UI updates

---

### 4. Toggle Text Color (Class Toggle)

* Button toggles Tailwind class (`text-blue-500`)
* Demonstrates:

  * `classList.toggle()`
  * Cleaner approach vs inline styles

---

## 🛠️ Technologies Used

* HTML5
* JavaScript (ES6)
* Tailwind CSS (CDN)

---

## 📂 Project Structure

```
project-folder/
│
├── index.html
├── js/
│   └── script.js
├── images/
│   ├── on.gif
│   └── off.gif
└── README.md
```

---

## 📌 How to Run

1. Download or clone the repository
2. Make sure folder structure is correct
3. Open `index.html` in your browser

---

## 💡 Learning Concepts

* DOM Selection (`querySelector`)
* Event Handling (`click events`)
* Inline Styling vs Class-based Styling
* Attribute Manipulation (`src`)
* Clean UI interaction with minimal JS

---

## ⚡ Code Highlights

### Change Font Size

```js
btn1.addEventListener('click', () => {
  para1.style.fontSize = '12px';
});
```

### Change Text Color

```js
btn2.addEventListener('click', () => {
  document.querySelector('#para-2').style.color = 'blue';
});
```

### Image Toggle

```js
bulbOn.addEventListener('click', () => {
  image.src = 'images/on.gif';
});
```

### Class Toggle

```js
btn3.addEventListener('click', () => {
  para3.classList.toggle('text-blue-500');
});
```

---

## 🎯 Future Improvements

* Add smooth transitions/animations
* Convert to reusable functions
* Add dark/light mode toggle
* Use React for component-based structure

---

## 👨‍💻 Author

**Hammad Dev**

---

## ⭐ Support

If you found this helpful, consider giving it a ⭐ and sharing with others!

---
