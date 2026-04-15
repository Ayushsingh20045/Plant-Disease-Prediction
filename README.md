# 🌱 Plant Disease Detection using AI

An AI-powered web application that detects plant diseases from leaf images using Deep Learning.

Users can upload a plant leaf image and the system predicts the disease name along with confidence percentage.

---

# 🚀 Tech Stack

### Frontend
- React.js
- Tailwind CSS
- Axios
- React Router

### Backend
- Node.js
- Express.js
- Multer

### ML Server
- FastAPI
- TensorFlow (CNN Model)
- NumPy
- Pillow

---

# 🧠 Supported Plants

| Plant | Diseases Detected |
|------|-------------------|
| Potato | Early Blight, Late Blight, Healthy |
| Pepper | Bacterial Spot, Healthy |
| Maize | Common Rust, Gray Leaf Spot, Northern Leaf Blight, Healthy |
| Rice | Bacterial Blight, Blast, Brown Spot, Tungro, Healthy |

---

# 📁 Project Structure

plant-disease-detection
│
├── frontend          # React UI
│
├── backend           # Node.js API
│
├── fastapi           # ML prediction server
│
├── models            # trained .h5 models
│
└── README.md

---

# ⚙️ Installation Guide

## 1️⃣ Clone Repository

git clone https://github.com/your-username/plant-disease-detection.git

cd plant-disease-detection

---

## 2️⃣ Setup Frontend

cd frontend

npm install

npm run dev

Frontend runs on:
http://localhost:5173

---

## 3️⃣ Setup Backend

Open new terminal:

cd backend

npm install

nodemon server.js

Backend runs on:
http://localhost:5000

---

## 4️⃣ Setup FastAPI ML Server

Open new terminal:

cd fastapi

python -m venv venv

### Activate virtual environment

Windows:
venv\Scripts\activate

Mac/Linux:
source venv/bin/activate

### Install dependencies

pip install -r requirements.txt

### Run server

uvicorn main:app --reload

FastAPI runs on:
http://127.0.0.1:8000

---

# 📦 Python Requirements

Create requirements.txt inside fastapi folder:

fastapi
uvicorn
numpy
pillow
tensorflow
python-multipart

Install:

pip install -r requirements.txt

---

# ▶️ How to Use

1. Open the website
2. Select plant type (Potato, Pepper, Maize, Rice)
3. Upload plant leaf image
4. Click Predict Disease
5. View predicted disease and confidence %

---

# 🔌 API Endpoints

### Node Backend

POST

/api/predict/:plant

Example:

/api/predict/potato

/api/predict/pepper

/api/predict/maize

/api/predict/rice

---

### FastAPI Endpoints

| Endpoint | Model |
|----------|------|
| /predictPotato | Potato model |
| /predictPepper | Pepper model |
| /predictMaize | Maize model |
| /predictRice | Rice model |

---

# 🖥 Ports Used

| Service | Port |
|--------|------|
| React | 5173 |
| Node.js | 5000 |
| FastAPI | 8000 |

---

# 📸 Features

✔ Upload plant leaf image  
✔ AI disease detection  
✔ Confidence score display  
✔ Modern UI design  
✔ Multiple plant support  
✔ MERN + FastAPI architecture  

---

# 🔮 Future Improvements

- MongoDB prediction history
- User authentication
- Treatment suggestions
- More plant disease models
- Cloud deployment
- Mobile responsive improvements

---

# 🤝 Contributing

Fork the repo and create a pull request.

git checkout -b feature-name

git commit -m "added feature"

git push origin feature-name

---

# 📜 License

This project is for educational purposes.

---

# 👨‍💻 Author

Ayush Singh

GitHub: https://github.com/Ayushsingh20045

LinkedIn: https://linkedin.com/in/your-profile
