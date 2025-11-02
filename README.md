# 📸 Wallpaper Gallery App (React Native + Web)

A responsive **Wallpaper Gallery UI** built using **React Native** and **Tailwind CSS (NativeWind)**.  
This project is designed to run seamlessly on both **Android** and **Web** using Expo.

---

## ✨ Features

- Modern two-column wallpaper gallery layout  
- Responsive design for both web and mobile  
- Stylish header with profile section  
- Download button (UI only – not yet integrated)  
- Scrollable feed with image cards and shadows  

---

## 🧰 Tech Stack

- **Framework:** React Native + Expo  
- **Styling:** Tailwind CSS (NativeWind)  
- **Language:** JavaScript (ES6)  
- **Platform Support:** Android & Web  

---

## 📁 Folder Structure

📦 wallpaper-gallery-app
 ┣ 📜 App.js
 ┣ 📜 global.css
 ┣ 📜 package.json
 ┣ 📜 README.md
 ┗ 📂 assets

---

## 🚀 Getting Started

```
### 1️⃣ Clone the Repository
git clone https://github.com/RuthlessG-CYBER/Wallify_App.git
cd wallpaper-gallery-app

### 2️⃣ Install Dependencies
pnpm install

### 3️⃣ Start the Development Server
For web:
pnpm run web

For Android (via emulator or Expo Go):
pnpm expo start
```

---

## 🧩 Project Explanation

### Layout Overview
- **Header:** Profile section with user image and navigation text  
- **Body:** Two-column image grid using `ScrollView`  
- **Buttons:** Each image card has a “Download” button (for UI demonstration)  

### Styling
- All styling uses **Tailwind classes** powered by **NativeWind**.  
- Make sure your `global.css` is correctly linked.  

---

## Notes

- The **Download** button currently has **no functionality** — it’s for design demonstration only.
- To make it functional, you can later integrate **FileSystem API** or **expo-media-library** to save images.

---

## 📸 Preview

| Platform | Screenshot |
|-----------|-------------|
| Web | <img width="500" height="1000" alt="Wallify" src="https://github.com/user-attachments/assets/7019754f-052c-4605-bb78-fc391c4fd6d5" /> |
| Android | <img width="200" height="500" alt="Wallify" src="https://github.com/user-attachments/assets/471b2133-346b-4e45-b59b-d100a270de4a" /> |

---

## 🧑‍💻 Author


**Soumya Panda**  
📍 Built with ❤️ using React Native & Tailwind CSS  

---
