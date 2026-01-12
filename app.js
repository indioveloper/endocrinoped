// Patient Management System with LocalStorage

class PatientManager {
    constructor() {
        this.storageKey = 'endocrinoped_patients';
    }

    getAllPatients() {
        const data = localStorage.getItem(this.storageKey);
        return data ? JSON.parse(data) : {};
    }

    saveAllPatients(patients) {
        localStorage.setItem(this.storageKey, JSON.stringify(patients));
    }

    getPatient(patientId) {
        const patients = this.getAllPatients();
        return patients[patientId] || null;
    }

    savePatient(patient) {
        const patients = this.getAllPatients();
        patients[patient.id] = patient;
        this.saveAllPatients(patients);
    }

    deletePatient(patientId) {
        const patients = this.getAllPatients();
        delete patients[patientId];
        this.saveAllPatients(patients);
    }

    generatePatientId(name, birthDate) {
        return `${name.toLowerCase().replace(/\s+/g, '_')}_${birthDate}`;
    }
}

// Growth Chart Class
class GrowthChart {
    constructor(canvasId, data, metric, gender) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.data = data;
        this.metric = metric; // 'height', 'weight', or 'bmi'
        this.gender = gender;
        this.padding = { top: 50, right: 50, bottom: 80, left: 80 };
        this.chartWidth = this.canvas.width - this.padding.left - this.padding.right;
        this.chartHeight = this.canvas.height - this.padding.top - this.padding.bottom;

        this.colors = {
            P3: '#e74c3c',
            P10: '#e67e22',
            P25: '#f39c12',
            P50: '#27ae60',
            P75: '#3498db',
            P90: '#9b59b6',
            P97: '#34495e'
        };

        this.ranges = {
            height: { min: 40, max: 210, step: 10, label: 'Talla (cm)' },
            weight: { min: 0, max: 120, step: 10, label: 'Peso (kg)' },
            bmi: { min: 10, max: 40, step: 2, label: 'IMC (kg/m²)' }
        };
    }

    calculateAge(birthDate, measureDate) {
        const birth = new Date(birthDate);
        const measure = new Date(measureDate);
        const ageInMonths = (measure - birth) / (1000 * 60 * 60 * 24 * 30.44);
        return ageInMonths / 12;
    }

    mapX(age) {
        return this.padding.left + (age / 18) * this.chartWidth;
    }

    mapY(value) {
        const range = this.ranges[this.metric];
        return this.canvas.height - this.padding.bottom -
               ((value - range.min) / (range.max - range.min)) * this.chartHeight;
    }

    clear() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }

    drawGrid() {
        this.ctx.strokeStyle = '#e0e0e0';
        this.ctx.lineWidth = 1;

        for (let age = 0; age <= 18; age++) {
            const x = this.mapX(age);
            this.ctx.beginPath();
            this.ctx.moveTo(x, this.padding.top);
            this.ctx.lineTo(x, this.canvas.height - this.padding.bottom);
            this.ctx.stroke();
        }

        const range = this.ranges[this.metric];
        for (let value = range.min; value <= range.max; value += range.step) {
            const y = this.mapY(value);
            this.ctx.beginPath();
            this.ctx.moveTo(this.padding.left, y);
            this.ctx.lineTo(this.canvas.width - this.padding.right, y);
            this.ctx.stroke();
        }
    }

    drawAxes() {
        this.ctx.strokeStyle = '#333';
        this.ctx.lineWidth = 2;

        this.ctx.beginPath();
        this.ctx.moveTo(this.padding.left, this.canvas.height - this.padding.bottom);
        this.ctx.lineTo(this.canvas.width - this.padding.right, this.canvas.height - this.padding.bottom);
        this.ctx.stroke();

        this.ctx.beginPath();
        this.ctx.moveTo(this.padding.left, this.padding.top);
        this.ctx.lineTo(this.padding.left, this.canvas.height - this.padding.bottom);
        this.ctx.stroke();

        this.ctx.fillStyle = '#333';
        this.ctx.font = 'bold 14px Arial';
        this.ctx.textAlign = 'center';
        for (let age = 0; age <= 18; age++) {
            const x = this.mapX(age);
            this.ctx.fillText(age, x, this.canvas.height - this.padding.bottom + 25);
        }

        this.ctx.font = 'bold 16px Arial';
        this.ctx.fillText('Edad (años)', this.canvas.width / 2, this.canvas.height - 20);

        this.ctx.textAlign = 'right';
        this.ctx.font = 'bold 14px Arial';
        const range = this.ranges[this.metric];
        for (let value = range.min; value <= range.max; value += range.step) {
            const y = this.mapY(value);
            this.ctx.fillText(value, this.padding.left - 10, y + 5);
        }

        this.ctx.save();
        this.ctx.translate(20, this.canvas.height / 2);
        this.ctx.rotate(-Math.PI / 2);
        this.ctx.font = 'bold 16px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(range.label, 0, 0);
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

        const lastX = this.mapX(this.data.ages[this.data.ages.length - 1]);
        const lastY = this.mapY(values[values.length - 1]);
        this.ctx.fillStyle = this.colors[percentileName];
        this.ctx.font = 'bold 12px Arial';
        this.ctx.textAlign = 'left';
        this.ctx.fillText(percentileName, lastX + 5, lastY + 4);
    }

    drawAllPercentiles() {
        const percentileData = this.data[this.metric];
        for (const [percentileName, values] of Object.entries(percentileData)) {
            this.drawPercentileLine(percentileName, values);
        }
    }

    plotPatientPoints(measurements) {
        measurements.forEach((measurement, index) => {
            const age = this.calculateAge(measurement.birthDate, measurement.date);
            let value;

            if (this.metric === 'height') {
                value = measurement.height;
            } else if (this.metric === 'weight') {
                value = measurement.weight;
            } else { // bmi
                value = measurement.weight / Math.pow(measurement.height / 100, 2);
            }

            const x = this.mapX(age);
            const y = this.mapY(value);

            // Draw point
            this.ctx.fillStyle = '#ff0000';
            this.ctx.beginPath();
            this.ctx.arc(x, y, 6, 0, 2 * Math.PI);
            this.ctx.fill();

            this.ctx.strokeStyle = '#ffffff';
            this.ctx.lineWidth = 2;
            this.ctx.stroke();

            // Connect points with lines
            if (index > 0) {
                const prevMeasurement = measurements[index - 1];
                const prevAge = this.calculateAge(prevMeasurement.birthDate, prevMeasurement.date);
                let prevValue;

                if (this.metric === 'height') {
                    prevValue = prevMeasurement.height;
                } else if (this.metric === 'weight') {
                    prevValue = prevMeasurement.weight;
                } else {
                    prevValue = prevMeasurement.weight / Math.pow(prevMeasurement.height / 100, 2);
                }

                const prevX = this.mapX(prevAge);
                const prevY = this.mapY(prevValue);

                this.ctx.strokeStyle = '#ff0000';
                this.ctx.lineWidth = 2;
                this.ctx.beginPath();
                this.ctx.moveTo(prevX, prevY);
                this.ctx.lineTo(x, y);
                this.ctx.stroke();
            }
        });
    }

    draw(measurements = []) {
        this.clear();
        this.drawGrid();
        this.drawAxes();
        this.drawAllPercentiles();

        if (measurements.length > 0) {
            this.plotPatientPoints(measurements);
        }
    }
}

// App State
let patientManager = new PatientManager();
let charts = {};
let currentPatient = null;
let currentChartType = 'height';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Set default measurement date to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('measureDate').value = today;

    // Initialize charts
    charts = {
        heightBoy: new GrowthChart('heightBoyCanvas', growthData.boys, 'height', 'boy'),
        heightGirl: new GrowthChart('heightGirlCanvas', growthData.girls, 'height', 'girl'),
        weightBoy: new GrowthChart('weightBoyCanvas', growthData.boys, 'weight', 'boy'),
        weightGirl: new GrowthChart('weightGirlCanvas', growthData.girls, 'weight', 'girl'),
        bmiBoy: new GrowthChart('bmiBoyCanvas', growthData.boys, 'bmi', 'boy'),
        bmiGirl: new GrowthChart('bmiGirlCanvas', growthData.girls, 'bmi', 'girl')
    };

    // Load patients into selector
    loadPatientSelector();

    // Event listeners
    document.getElementById('measurementForm').addEventListener('submit', handleFormSubmit);
    document.getElementById('patientSelector').addEventListener('change', handlePatientSelect);
    document.getElementById('deletePatientBtn').addEventListener('click', handleDeletePatient);

    // Tab switching
    document.querySelectorAll('.tab').forEach(tab => {
        tab.addEventListener('click', (e) => {
            const chartType = e.target.dataset.chart;
            switchChart(chartType);
        });
    });
});

function loadPatientSelector() {
    const selector = document.getElementById('patientSelector');
    const patients = patientManager.getAllPatients();

    // Clear existing options except first
    selector.innerHTML = '<option value="">-- Nuevo paciente --</option>';

    // Add patients
    Object.values(patients).forEach(patient => {
        const option = document.createElement('option');
        option.value = patient.id;
        option.textContent = `${patient.name} (${patient.birthDate})`;
        selector.appendChild(option);
    });
}

function handlePatientSelect(e) {
    const patientId = e.target.value;

    if (!patientId) {
        // New patient - clear form
        document.getElementById('patientName').value = '';
        document.getElementById('birthDate').value = '';
        document.getElementById('gender').value = '';
        document.getElementById('patientName').readOnly = false;
        document.getElementById('birthDate').readOnly = false;
        document.getElementById('gender').disabled = false;
        currentPatient = null;
        hideCharts();
        return;
    }

    // Load existing patient
    const patient = patientManager.getPatient(patientId);
    if (patient) {
        currentPatient = patient;
        document.getElementById('patientName').value = patient.name;
        document.getElementById('birthDate').value = patient.birthDate;
        document.getElementById('gender').value = patient.gender;

        // Make patient info readonly
        document.getElementById('patientName').readOnly = true;
        document.getElementById('birthDate').readOnly = true;
        document.getElementById('gender').disabled = true;

        // Display patient info and charts
        displayPatientInfo(patient);
        displayMeasurementsHistory(patient);
        updateCharts(patient);
    }
}

function handleFormSubmit(e) {
    e.preventDefault();

    const name = document.getElementById('patientName').value;
    const birthDate = document.getElementById('birthDate').value;
    const gender = document.getElementById('gender').value;
    const height = parseFloat(document.getElementById('height').value);
    const weight = parseFloat(document.getElementById('weight').value);
    const measureDate = document.getElementById('measureDate').value;

    // Validate dates
    const birth = new Date(birthDate);
    const measure = new Date(measureDate);

    if (measure < birth) {
        alert('La fecha de medición no puede ser anterior a la fecha de nacimiento.');
        return;
    }

    // Calculate age
    const ageInYears = (measure - birth) / (1000 * 60 * 60 * 24 * 365.25);
    if (ageInYears < 0 || ageInYears > 18) {
        alert('La edad debe estar entre 0 y 18 años para utilizar estas gráficas.');
        return;
    }

    // Create or update patient
    let patient;
    if (currentPatient) {
        patient = currentPatient;
    } else {
        const patientId = patientManager.generatePatientId(name, birthDate);
        patient = patientManager.getPatient(patientId);

        if (!patient) {
            patient = {
                id: patientId,
                name: name,
                birthDate: birthDate,
                gender: gender,
                measurements: []
            };
        }
    }

    // Add measurement
    patient.measurements.push({
        date: measureDate,
        height: height,
        weight: weight,
        birthDate: birthDate
    });

    // Sort measurements by date
    patient.measurements.sort((a, b) => new Date(a.date) - new Date(b.date));

    // Save patient
    patientManager.savePatient(patient);
    currentPatient = patient;

    // Update UI
    loadPatientSelector();
    document.getElementById('patientSelector').value = patient.id;
    document.getElementById('patientName').readOnly = true;
    document.getElementById('birthDate').readOnly = true;
    document.getElementById('gender').disabled = true;

    // Clear measurement fields
    document.getElementById('height').value = '';
    document.getElementById('weight').value = '';
    document.getElementById('measureDate').value = new Date().toISOString().split('T')[0];

    // Display info and charts
    displayPatientInfo(patient);
    displayMeasurementsHistory(patient);
    updateCharts(patient);

    // Scroll to charts
    setTimeout(() => {
        document.getElementById('chartTabs').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
}

function handleDeletePatient() {
    if (!currentPatient) {
        alert('Por favor selecciona un paciente para eliminar.');
        return;
    }

    if (confirm(`¿Estás seguro de que deseas eliminar al paciente ${currentPatient.name}?`)) {
        patientManager.deletePatient(currentPatient.id);
        currentPatient = null;

        // Reset form
        document.getElementById('patientSelector').value = '';
        document.getElementById('patientName').value = '';
        document.getElementById('birthDate').value = '';
        document.getElementById('gender').value = '';
        document.getElementById('height').value = '';
        document.getElementById('weight').value = '';
        document.getElementById('patientName').readOnly = false;
        document.getElementById('birthDate').readOnly = false;
        document.getElementById('gender').disabled = false;

        loadPatientSelector();
        hideCharts();
    }
}

function displayPatientInfo(patient) {
    const infoDiv = document.getElementById('patientInfo');
    const lastMeasurement = patient.measurements[patient.measurements.length - 1];
    const age = charts.heightBoy.calculateAge(patient.birthDate, lastMeasurement.date);
    const ageYears = Math.floor(age);
    const ageMonths = Math.round((age - ageYears) * 12);
    const bmi = lastMeasurement.weight / Math.pow(lastMeasurement.height / 100, 2);

    infoDiv.innerHTML = `
        <p><strong>Paciente:</strong> ${patient.name}</p>
        <p><strong>Fecha de nacimiento:</strong> ${new Date(patient.birthDate).toLocaleDateString('es-ES')}</p>
        <p><strong>Sexo:</strong> ${patient.gender === 'boy' ? 'Niño' : 'Niña'}</p>
        <p><strong>Última medición:</strong> ${new Date(lastMeasurement.date).toLocaleDateString('es-ES')}</p>
        <p><strong>Edad en última medición:</strong> ${ageYears} años y ${ageMonths} meses</p>
        <p><strong>Talla actual:</strong> ${lastMeasurement.height} cm</p>
        <p><strong>Peso actual:</strong> ${lastMeasurement.weight} kg</p>
        <p><strong>IMC actual:</strong> ${bmi.toFixed(2)} kg/m²</p>
        <p><strong>Total de mediciones:</strong> ${patient.measurements.length}</p>
    `;
    infoDiv.classList.add('active');
}

function displayMeasurementsHistory(patient) {
    const historyDiv = document.getElementById('measurementsHistory');

    let tableHTML = `
        <h3>Historial de Mediciones</h3>
        <table class="measurements-table">
            <thead>
                <tr>
                    <th>Fecha</th>
                    <th>Edad</th>
                    <th>Talla (cm)</th>
                    <th>Peso (kg)</th>
                    <th>IMC</th>
                </tr>
            </thead>
            <tbody>
    `;

    patient.measurements.forEach(measurement => {
        const age = charts.heightBoy.calculateAge(patient.birthDate, measurement.date);
        const ageYears = Math.floor(age);
        const ageMonths = Math.round((age - ageYears) * 12);
        const bmi = measurement.weight / Math.pow(measurement.height / 100, 2);

        tableHTML += `
            <tr>
                <td>${new Date(measurement.date).toLocaleDateString('es-ES')}</td>
                <td>${ageYears}a ${ageMonths}m</td>
                <td>${measurement.height}</td>
                <td>${measurement.weight}</td>
                <td>${bmi.toFixed(2)}</td>
            </tr>
        `;
    });

    tableHTML += `
            </tbody>
        </table>
    `;

    historyDiv.innerHTML = tableHTML;
    historyDiv.classList.add('active');
}

function updateCharts(patient) {
    document.getElementById('chartTabs').style.display = 'flex';

    // Update all charts with patient data
    if (patient.gender === 'boy') {
        charts.heightBoy.draw(patient.measurements);
        charts.weightBoy.draw(patient.measurements);
        charts.bmiBoy.draw(patient.measurements);

        document.getElementById('heightChartBoy').style.display = 'block';
        document.getElementById('heightChartGirl').style.display = 'none';
        document.getElementById('weightChartBoy').style.display = 'block';
        document.getElementById('weightChartGirl').style.display = 'none';
        document.getElementById('bmiChartBoy').style.display = 'block';
        document.getElementById('bmiChartGirl').style.display = 'none';
    } else {
        charts.heightGirl.draw(patient.measurements);
        charts.weightGirl.draw(patient.measurements);
        charts.bmiGirl.draw(patient.measurements);

        document.getElementById('heightChartBoy').style.display = 'none';
        document.getElementById('heightChartGirl').style.display = 'block';
        document.getElementById('weightChartBoy').style.display = 'none';
        document.getElementById('weightChartGirl').style.display = 'block';
        document.getElementById('bmiChartBoy').style.display = 'none';
        document.getElementById('bmiChartGirl').style.display = 'block';
    }

    // Show current chart type
    switchChart(currentChartType);
}

function switchChart(chartType) {
    currentChartType = chartType;

    // Update tabs
    document.querySelectorAll('.tab').forEach(tab => {
        if (tab.dataset.chart === chartType) {
            tab.classList.add('active');
        } else {
            tab.classList.remove('active');
        }
    });

    // Show/hide chart containers
    document.getElementById('heightChartContainer').classList.remove('active');
    document.getElementById('weightChartContainer').classList.remove('active');
    document.getElementById('bmiChartContainer').classList.remove('active');

    document.getElementById(`${chartType}ChartContainer`).classList.add('active');
}

function hideCharts() {
    document.getElementById('patientInfo').classList.remove('active');
    document.getElementById('measurementsHistory').classList.remove('active');
    document.getElementById('chartTabs').style.display = 'none';
    document.getElementById('heightChartContainer').classList.remove('active');
    document.getElementById('weightChartContainer').classList.remove('active');
    document.getElementById('bmiChartContainer').classList.remove('active');
}
