// Main application logic for height tracking

class GrowthChart {
    constructor(canvasId, data, gender) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.data = data;
        this.gender = gender;
        this.padding = { top: 50, right: 50, bottom: 80, left: 80 };
        this.chartWidth = this.canvas.width - this.padding.left - this.padding.right;
        this.chartHeight = this.canvas.height - this.padding.top - this.padding.bottom;

        // Colors for percentile lines
        this.colors = {
            P3: '#e74c3c',
            P10: '#e67e22',
            P25: '#f39c12',
            P50: '#27ae60',
            P75: '#3498db',
            P90: '#9b59b6',
            P97: '#34495e'
        };
    }

    calculateAge(birthDate, measureDate) {
        const birth = new Date(birthDate);
        const measure = new Date(measureDate);
        const ageInMonths = (measure - birth) / (1000 * 60 * 60 * 24 * 30.44);
        return ageInMonths / 12; // Return age in years
    }

    mapX(age) {
        const minAge = 0;
        const maxAge = 18;
        return this.padding.left + (age - minAge) / (maxAge - minAge) * this.chartWidth;
    }

    mapY(height) {
        const minHeight = 40;
        const maxHeight = 210;
        return this.canvas.height - this.padding.bottom -
               (height - minHeight) / (maxHeight - minHeight) * this.chartHeight;
    }

    clear() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }

    drawGrid() {
        this.ctx.strokeStyle = '#e0e0e0';
        this.ctx.lineWidth = 1;

        // Vertical grid lines (age)
        for (let age = 0; age <= 18; age++) {
            const x = this.mapX(age);
            this.ctx.beginPath();
            this.ctx.moveTo(x, this.padding.top);
            this.ctx.lineTo(x, this.canvas.height - this.padding.bottom);
            this.ctx.stroke();
        }

        // Horizontal grid lines (height)
        for (let height = 40; height <= 210; height += 10) {
            const y = this.mapY(height);
            this.ctx.beginPath();
            this.ctx.moveTo(this.padding.left, y);
            this.ctx.lineTo(this.canvas.width - this.padding.right, y);
            this.ctx.stroke();
        }
    }

    drawAxes() {
        this.ctx.strokeStyle = '#333';
        this.ctx.lineWidth = 2;

        // X-axis
        this.ctx.beginPath();
        this.ctx.moveTo(this.padding.left, this.canvas.height - this.padding.bottom);
        this.ctx.lineTo(this.canvas.width - this.padding.right, this.canvas.height - this.padding.bottom);
        this.ctx.stroke();

        // Y-axis
        this.ctx.beginPath();
        this.ctx.moveTo(this.padding.left, this.padding.top);
        this.ctx.lineTo(this.padding.left, this.canvas.height - this.padding.bottom);
        this.ctx.stroke();

        // X-axis labels (age in years)
        this.ctx.fillStyle = '#333';
        this.ctx.font = 'bold 14px Arial';
        this.ctx.textAlign = 'center';
        for (let age = 0; age <= 18; age++) {
            const x = this.mapX(age);
            this.ctx.fillText(age, x, this.canvas.height - this.padding.bottom + 25);
        }

        // X-axis title
        this.ctx.font = 'bold 16px Arial';
        this.ctx.fillText('Edad (años)', this.canvas.width / 2, this.canvas.height - 20);

        // Y-axis labels (height in cm)
        this.ctx.textAlign = 'right';
        this.ctx.font = 'bold 14px Arial';
        for (let height = 50; height <= 210; height += 10) {
            const y = this.mapY(height);
            this.ctx.fillText(height, this.padding.left - 10, y + 5);
        }

        // Y-axis title
        this.ctx.save();
        this.ctx.translate(20, this.canvas.height / 2);
        this.ctx.rotate(-Math.PI / 2);
        this.ctx.font = 'bold 16px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('Talla (cm)', 0, 0);
        this.ctx.restore();
    }

    drawPercentileLine(percentileName, values) {
        this.ctx.strokeStyle = this.colors[percentileName];
        this.ctx.lineWidth = 2.5;
        this.ctx.beginPath();

        for (let i = 0; i < this.data.ages.length; i++) {
            const x = this.mapX(this.data.ages[i]);
            const y = this.mapY(values[i]);

            if (i === 0) {
                this.ctx.moveTo(x, y);
            } else {
                this.ctx.lineTo(x, y);
            }
        }

        this.ctx.stroke();

        // Label at the end of the line
        const lastX = this.mapX(this.data.ages[this.data.ages.length - 1]);
        const lastY = this.mapY(values[values.length - 1]);
        this.ctx.fillStyle = this.colors[percentileName];
        this.ctx.font = 'bold 12px Arial';
        this.ctx.textAlign = 'left';
        this.ctx.fillText(percentileName, lastX + 5, lastY + 4);
    }

    drawAllPercentiles() {
        for (const [percentileName, values] of Object.entries(this.data.percentiles)) {
            this.drawPercentileLine(percentileName, values);
        }
    }

    plotPatientPoint(age, height) {
        const x = this.mapX(age);
        const y = this.mapY(height);

        // Draw a larger red point
        this.ctx.fillStyle = '#ff0000';
        this.ctx.beginPath();
        this.ctx.arc(x, y, 8, 0, 2 * Math.PI);
        this.ctx.fill();

        // Add a white border
        this.ctx.strokeStyle = '#ffffff';
        this.ctx.lineWidth = 2;
        this.ctx.stroke();

        // Add label with age and height
        this.ctx.fillStyle = '#ff0000';
        this.ctx.font = 'bold 14px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(`${height} cm`, x, y - 15);
    }

    draw(patientAge = null, patientHeight = null) {
        this.clear();
        this.drawGrid();
        this.drawAxes();
        this.drawAllPercentiles();

        if (patientAge !== null && patientHeight !== null) {
            this.plotPatientPoint(patientAge, patientHeight);
        }
    }
}

// Initialize charts
let boyChart = null;
let girlChart = null;

document.addEventListener('DOMContentLoaded', () => {
    boyChart = new GrowthChart('boyCanvas', growthData.boys, 'boy');
    girlChart = new GrowthChart('girlCanvas', growthData.girls, 'girl');

    // Set default measurement date to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('measureDate').value = today;

    // Handle form submission
    document.getElementById('heightForm').addEventListener('submit', handleFormSubmit);
});

function handleFormSubmit(e) {
    e.preventDefault();

    const patientName = document.getElementById('patientName').value;
    const birthDate = document.getElementById('birthDate').value;
    const gender = document.getElementById('gender').value;
    const height = parseFloat(document.getElementById('height').value);
    const measureDate = document.getElementById('measureDate').value;

    // Validate dates
    const birth = new Date(birthDate);
    const measure = new Date(measureDate);

    if (measure < birth) {
        alert('La fecha de medición no puede ser anterior a la fecha de nacimiento.');
        return;
    }

    // Calculate age
    const chart = gender === 'boy' ? boyChart : girlChart;
    const age = chart.calculateAge(birthDate, measureDate);

    if (age < 0 || age > 18) {
        alert('La edad debe estar entre 0 y 18 años para utilizar estas gráficas.');
        return;
    }

    // Display patient info
    const ageYears = Math.floor(age);
    const ageMonths = Math.round((age - ageYears) * 12);

    const patientInfo = document.getElementById('patientInfo');
    patientInfo.innerHTML = `
        <p><strong>Paciente:</strong> ${patientName}</p>
        <p><strong>Fecha de nacimiento:</strong> ${new Date(birthDate).toLocaleDateString('es-ES')}</p>
        <p><strong>Edad en la medición:</strong> ${ageYears} años y ${ageMonths} meses</p>
        <p><strong>Talla:</strong> ${height} cm</p>
        <p><strong>Fecha de medición:</strong> ${new Date(measureDate).toLocaleDateString('es-ES')}</p>
        <p><strong>Percentil aproximado:</strong> ${calculatePercentile(gender, age, height)}</p>
    `;
    patientInfo.classList.add('active');

    // Hide inactive chart and show active chart
    if (gender === 'boy') {
        document.getElementById('boyChart').classList.add('active');
        document.getElementById('girlChart').classList.remove('active');
        boyChart.draw(age, height);
    } else {
        document.getElementById('girlChart').classList.add('active');
        document.getElementById('boyChart').classList.remove('active');
        girlChart.draw(age, height);
    }

    // Scroll to chart
    setTimeout(() => {
        const chartElement = gender === 'boy' ?
            document.getElementById('boyChart') :
            document.getElementById('girlChart');
        chartElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
}

function calculatePercentile(gender, age, height) {
    const data = gender === 'boy' ? growthData.boys : growthData.girls;

    // Find the closest age in the data
    let closestAgeIndex = 0;
    let minDiff = Math.abs(data.ages[0] - age);

    for (let i = 1; i < data.ages.length; i++) {
        const diff = Math.abs(data.ages[i] - age);
        if (diff < minDiff) {
            minDiff = diff;
            closestAgeIndex = i;
        }
    }

    // Check which percentile range the height falls into
    const percentiles = ['P3', 'P10', 'P25', 'P50', 'P75', 'P90', 'P97'];

    for (let i = 0; i < percentiles.length; i++) {
        const percentileValue = data.percentiles[percentiles[i]][closestAgeIndex];
        if (height < percentileValue) {
            if (i === 0) {
                return '< P3 (por debajo del percentil 3)';
            } else {
                return `Entre ${percentiles[i-1]} y ${percentiles[i]}`;
            }
        }
    }

    return '> P97 (por encima del percentil 97)';
}
