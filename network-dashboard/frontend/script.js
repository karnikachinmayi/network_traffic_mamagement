// Global chart variable
let trafficChart = null;

// Fetch and display data from backend
async function loadDashboardData() {
    try {
        const response = await fetch('/api/traffic');
        const data = await response.json();
        
        // Update stats
        updateStats(data);
        
        // Update table
        updateDeviceTable(data.devices);
        
        // Update chart
        updateChart(data.traffic_over_time);
        
        // Update timestamp
        updateLastUpdate(data.timestamp);
        
        console.log('Dashboard data loaded successfully:', data);
    } catch (error) {
        console.error('Error loading dashboard data:', error);
        showError('Failed to load data from server');
    }
}

// Update statistics cards
function updateStats(data) {
    // Format numbers with MB suffix
    const formatMB = (value) => {
        return value ? value.toFixed(0) + ' MB' : '0 MB';
    };
    
    document.getElementById('totalUsage').textContent = formatMB(data.total_usage);
    document.getElementById('incomingTraffic').textContent = formatMB(data.incoming);
    document.getElementById('outgoingTraffic').textContent = formatMB(data.outgoing);
    document.getElementById('deviceCount').textContent = data.devices_count;
}

// Update device table
function updateDeviceTable(devices) {
    const tableBody = document.getElementById('deviceTableBody');
    
    // Clear existing rows
    tableBody.innerHTML = '';
    
    // Add device rows
    devices.forEach(device => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${device.ip}</strong></td>
            <td>${device.incoming} MB</td>
            <td>${device.outgoing} MB</td>
            <td><strong>${device.total} MB</strong></td>
        `;
        tableBody.appendChild(row);
    });
}

// Update traffic chart
function updateChart(trafficData) {
    const ctx = document.getElementById('trafficChart').getContext('2d');
    
    // Extract time and values
    const times = trafficData.map(item => item.time);
    const incomingValues = trafficData.map(item => item.incoming);
    const outgoingValues = trafficData.map(item => item.outgoing);
    
    // Destroy existing chart if it exists
    if (trafficChart) {
        trafficChart.destroy();
    }
    
    // Create new chart
    trafficChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: times,
            datasets: [
                {
                    label: 'Incoming Traffic (MB)',
                    data: incomingValues,
                    borderColor: '#f5576c',
                    backgroundColor: 'rgba(245, 87, 108, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#f5576c',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 5,
                    pointHoverRadius: 7
                },
                {
                    label: 'Outgoing Traffic (MB)',
                    data: outgoingValues,
                    borderColor: '#00f2fe',
                    backgroundColor: 'rgba(0, 242, 254, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#00f2fe',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 5,
                    pointHoverRadius: 7
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        font: {
                            size: 12,
                            weight: 600
                        },
                        padding: 15,
                        usePointStyle: true
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 200,
                    ticks: {
                        callback: function(value) {
                            return value + ' MB';
                        },
                        font: {
                            size: 11
                        }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                },
                x: {
                    ticks: {
                        font: {
                            size: 11
                        }
                    },
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// Update last update timestamp
function updateLastUpdate(timestamp) {
    const date = new Date(timestamp);
    const timeString = date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
    document.getElementById('lastUpdate').textContent = `Last updated: ${timeString}`;
}

// Show error message
function showError(message) {
    alert('Error: ' + message);
}

// Refresh data button handler
document.getElementById('refreshBtn').addEventListener('click', function() {
    this.disabled = true;
    loadDashboardData().finally(() => {
        this.disabled = false;
    });
});

// Load data on page load
document.addEventListener('DOMContentLoaded', function() {
    loadDashboardData();
    
    // Auto-refresh data every 30 seconds
    setInterval(loadDashboardData, 30000);
});
