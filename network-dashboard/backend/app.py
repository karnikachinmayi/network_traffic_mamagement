from flask import Flask, jsonify, send_from_directory
from flask_cors import CORS
import random
import os
from datetime import datetime, timedelta

app = Flask(__name__, static_folder='../frontend', static_url_path='')
CORS(app)

# Generate sample traffic data
def generate_sample_data():
    """Generate simulated network traffic data"""
    
    # Sample IP addresses
    ips = [
        "192.168.1.2",
        "192.168.1.3",
        "192.168.1.4",
        "192.168.1.5",
        "192.168.1.6",
        "10.0.0.1",
        "10.0.0.2",
        "172.16.0.10"
    ]
    
    # Generate device traffic
    devices = []
    total_incoming = 0
    total_outgoing = 0
    
    for ip in ips:
        incoming = random.randint(100, 500)
        outgoing = random.randint(80, 400)
        total_incoming += incoming
        total_outgoing += outgoing
        
        devices.append({
            "ip": ip,
            "incoming": incoming,
            "outgoing": outgoing,
            "total": incoming + outgoing
        })
    
    # Generate traffic over time (last 12 hours)
    traffic_over_time = []
    current_time = datetime.now() - timedelta(hours=12)
    
    for i in range(13):
        time_str = current_time.strftime("%H:%M")
        traffic_over_time.append({
            "time": time_str,
            "incoming": random.randint(40, 150),
            "outgoing": random.randint(30, 120)
        })
        current_time += timedelta(hours=1)
    
    return {
        "total_usage": total_incoming + total_outgoing,
        "incoming": total_incoming,
        "outgoing": total_outgoing,
        "devices_count": len(devices),
        "devices": devices,
        "traffic_over_time": traffic_over_time,
        "timestamp": datetime.now().isoformat()
    }


@app.route('/')
def index():
    """Serve the main HTML file"""
    return send_from_directory('../frontend', 'index.html')


@app.route('/api/traffic')
def get_traffic():
    """API endpoint to get network traffic data"""
    data = generate_sample_data()
    return jsonify(data)


@app.route('/api/traffic/refresh')
def refresh_traffic():
    """API endpoint to refresh traffic data with new sample values"""
    data = generate_sample_data()
    return jsonify(data)


if __name__ == '__main__':
    app.run(debug=True, host='127.0.0.1', port=5000)
