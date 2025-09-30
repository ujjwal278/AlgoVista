# AlgoVista — Algorithm Visualizer

An interactive frontend project built with React.js that visualizes classic algorithms in a step-by-step, animated way. Perfect for learners, educators, or anyone who wants to see how algorithms really work under the hood.

---

## 🚀 Features

- **Sorting Algorithms**: Bubble Sort, Selection Sort, Insertion Sort, Merge Sort, Quick Sort  
- **Searching Algorithms**: Linear Search, Binary Search  
- **Animated Visuals**: See each swap, comparison, or merge happen in real time  
- **Adjustable Speed**: Control animation speed to match your learning pace  
- **Responsive Design**: Works well on desktop and tablet layouts  

---

## 🧩 Project Structure

AlgoVista/
│
├── client/ # Frontend React application
│ ├── public/
│ ├── src/
│ │ ├── components/ # UI / visualization components
│ │ ├── algorithms/ # Algorithm logic files (sorting, searching, etc.)
│ │ ├── styles/ # CSS / styling files
│ │ ├── App.js
│ │ └── index.js
│ └── package.json
│
├── server/ # (if you have a backend API — optional)
│ ├── routes/
│ ├── controllers/
│ └── package.json
│
├── .gitignore
└── README.md


---

## 🛠 Installation & Usage

To run the project locally:

```bash
# Clone the repository
git clone https://github.com/ujjwal278/AlgoVista.git

# Move into project directory
cd AlgoVista/client

# Install dependencies
npm install

# Start the app
npm start
