# **Scarlett 18i8 Visual Routing Dashboard**

A minimalist, interactive web application designed to visualize and manage physical hardware loopbacks and mixer settings for the Focusrite Scarlett 18i8 (3rd Gen) audio interface.

## **🚀 Features**

* **Interactive Mixer Boards:** Real-time visualization of fader levels, mutes, and solos for Zoom feeds, sampling loops, and safe headphone monitoring.  
* **Hardware Wiring Diagram:** A precision-drawn SVG schematic of the Front and Rear panels, showing exact physical cable paths for loopback routing.  
* **Landscape PDF Export:** Generates professional, multi-page landscape documents of your entire setup for studio reference.  
* **Input Configuration:** Dedicated dashboard for managing Preamp modes (AIR, PAD, LINE/INST).  
* **Dark Mode Support:** Optimized for low-light studio environments.

## **🛠 Setup Overview**

This project documents two primary hardware loopbacks:

1. **Zoom Mic Loop:** Routes physical XLR mics through Output 3 into Input 1 for isolated meeting audio.  
2. **System Sample Loop:** Routes Mac System Audio through Output 4 into Rear Input 5 for high-quality browser/app sampling.

## **📂 Project Structure**

* FocusriteRouter.jsx: The core React application containing all logic, styling (Tailwind), and hardware SVGs.  
* README.md: Project documentation.

## **📖 How to Use**

1. **Interactive Mode:** Toggle between Output Mixes and Input Settings to verify your Focusrite Control configuration.  
2. **Safe Monitoring:** Use the "Safe Monitoring" checklist to ensure you aren't hearing delayed echoes in your headphones.  
3. **Save for Later:** Click "Save PDF" to download a hard copy of your settings.

*Created as part of the AI Projects initiative.*
