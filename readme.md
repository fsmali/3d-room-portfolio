# 🧊 3D Interactive Portfolio (Three.js)

An interactive 3D portfolio built with Three.js where users can explore a stylized isometric room and interact with different sections such as **About**, **Projects**, **GitHub**, and **LinkedIn**.
## 🌐 Portfolio
Check out my portfolio here: [My Portfolio](## 🌐 Portfolio
Check out my portfolio here: [My Portfolio](https://your-portfolio-link.com))

---

## 🚀 Features

- 🧭 Interactive 3D scene using **Three.js**
- 🎯 Raycasting-based interaction system
- 🖱️ Clickable areas inside the 3D environment
- 📂 Popup UI for About and Projects sections
- 🔗 External navigation to GitHub and LinkedIn
- 📱 Responsive canvas with orbit controls
- ⚡ Optimized GLB model using **DRACO compression**

---

## 🧠 How It Works

The application uses a **raycasting system** to detect user interaction inside the 3D scene.

### Interaction Flow

1. Mouse position is tracked in normalized device coordinates
2. A ray is cast from the camera through the mouse
3. The ray checks intersections with invisible "hitbox" meshes
4. Based on the clicked object:
   - `about-plane` → opens About popup
   - `projects-plane` → opens Projects panel
   - `github-plane` → opens GitHub profile
   - `linkedin-plane` → opens LinkedIn profile

---

## 🏗️ Project Structure

```
.
├── index.html
├── style.css
├── script.js
├── isoroom.glb
├── iso.jpg
└── draco/
```

---

## 🧩 Technologies Used

- Three.js
- JavaScript (ES Modules)
- HTML5 / CSS3
- GLTF + DRACO compression

---

## 🎮 Controls

- **Mouse Drag** → Rotate camera
- **Scroll** → Zoom in/out
- **Click (3D labels)**:
  - About → Opens popup
  - Projects → Opens project list
  - GitHub → Opens GitHub profile
  - LinkedIn → Opens LinkedIn profile

---

## 🔗 External Links

- GitHub: https://github.com/fsmali
- LinkedIn: https://www.linkedin.com/in/ali-dede/

---

## ⚙️ Setup & Run

1. Install dependencies (if using a bundler like Vite):

   ```bash
   npm install
   ```

2. Run development server:

   ```bash
   npm run dev
   ```

3. Open in browser:

   ```
   http://localhost:5173
   ```

---

## 🧱 Key Concepts

- **Raycaster** → Detects which 3D object is under the mouse
- **Hitbox Meshes** → Invisible planes used for interaction
- **Separation of Concerns**:
  - Three.js → interaction layer
  - HTML/CSS → UI layer

---

## ✨ Future Improvements

- Smooth UI animations (GSAP / CSS transitions)
- Project detail pages
- Mobile interaction optimization
- Sound / ambient effects
- Dynamic lighting

---

## 👨‍💻 Author

**Ali**
Junior Full-Stack Developer
Focused on building interactive web experiences with Three.js

---

## 📄 License

This project is open-source and available under the MIT License.
