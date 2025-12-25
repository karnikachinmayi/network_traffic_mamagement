# Network Traffic Analysis Dashboard

A simple, educational network traffic monitoring dashboard using Flask and vanilla JavaScript.

## 📁 Project Structure

```
network-dashboard/
├── backend/
│   ├── app.py                 # Flask backend application
│   └── requirements.txt       # Python dependencies
├── frontend/
│   ├── index.html            # Main HTML page
│   ├── style.css             # Styling
│   └── script.js             # Frontend logic
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Python 3.7 or higher
- pip (Python package manager)
- Modern web browser

### Installation & Setup

1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```

2. **Create a virtual environment (recommended):**
   ```bash
   # Windows
   python -m venv venv
   venv\Scripts\activate
   
   # macOS/Linux
   python3 -m venv venv
   source venv/bin/activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Run the Flask server:**
   ```bash
   python app.py
   ```

5. **Open your browser and navigate to:**
   ```
   http://localhost:5000
   ```

## 📊 Features

### Frontend
- **Dashboard Header** - Clean, modern design with title
- **Statistics Cards** - Display key metrics:
  - Total Data Used (MB)
  - Incoming Traffic (MB)
  - Outgoing Traffic (MB)
  - Active Devices Count
- **Line Chart** - Visualizes traffic trends over time (last 12 hours)
- **Device Table** - Shows IP addresses and traffic breakdown
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Auto-refresh** - Data updates every 30 seconds
- **Manual Refresh** - Click "Refresh Data" button for immediate update

### Backend
- **Flask API** - Lightweight Python web framework
- **CORS Support** - Enables cross-origin requests
- **Sample Data Generation** - Realistic simulated network traffic
- **Two API Endpoints:**
  - `GET /api/traffic` - Fetch current traffic data
  - `GET /api/traffic/refresh` - Get refreshed data

## 📝 API Response Format

```json
{
  "total_usage": 1200,
  "incoming": 700,
  "outgoing": 500,
  "devices_count": 8,
  "devices": [
    {
      "ip": "192.168.1.2",
      "incoming": 200,
      "outgoing": 150,
      "total": 350
    }
  ],
  "traffic_over_time": [
    {
      "time": "10:00",
      "incoming": 50,
      "outgoing": 30
    }
  ],
  "timestamp": "2024-01-15T10:30:45.123456"
}
```

## 🎨 UI Components

- **Stats Cards** - Gradient backgrounds with icons
- **Line Chart** - Chart.js library for visualization
- **Data Table** - Responsive table with hover effects
- **Colorful Design** - Modern gradient color scheme
- **Interactive Elements** - Buttons with hover animations

## ⚠️ Important Notes

✅ This is a **simulated data** dashboard for educational purposes only.
✅ No real network packet capture is performed.
✅ All traffic data is randomly generated.
✅ Perfect for learning web development and data visualization concepts.

## 🛠️ Technology Stack

- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
- **Backend:** Python Flask
- **Chart Library:** Chart.js
- **No frameworks:** React, TypeScript, or complex dependencies

## 📚 Learning Outcomes

This project teaches:
- Basic Flask web framework usage
- RESTful API design
- Frontend-backend communication (Fetch API)
- CSS Grid and Responsive Design
- JavaScript DOM manipulation
- Data visualization with Chart.js
- Simulated data generation

## 🔄 Auto-refresh Feature

The dashboard automatically refreshes data every 30 seconds. Click the "Refresh Data" button for immediate updates.

## 📱 Responsive Breakpoints

- Desktop: 1200px and above
- Tablet: 768px to 1199px
- Mobile: Below 768px

## 🎓 Usage in Class

This project is perfect for:
- Teaching web development basics
- Demonstrating API integration
- Learning data visualization
- Understanding client-server architecture
- Introduction to Flask framework

---

**Created for educational purposes** 🎉


# cd "c:\Users\Karnika Chinmayi\Desktop\newp2\network-dashboard\backend" ; .\venv\Scripts\activate ; python app.py