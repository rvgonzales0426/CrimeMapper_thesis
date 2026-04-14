// ============================================================
// CrimeMapper AI — Core Application
// Barangay Ampayon, Butuan City, Philippines
// PNP Ampayon Station (PRO-13) Decision Support Tool
// ============================================================

// --- PUROK DATA ---
const PUROKS = {
    'Purok 1-C': { lat: 8.9610, lng: 125.6015, desc: 'Near Barangay Hall' },
    'Purok 2-A': { lat: 8.9595, lng: 125.6035, desc: 'Commercial Area' },
    'Purok 3-C': { lat: 8.9580, lng: 125.6050, desc: 'Liboon Subdivision' },
    'Purok 4':   { lat: 8.9605, lng: 125.6060, desc: 'Residential' },
    'Purok 5':   { lat: 8.9590, lng: 125.5995, desc: 'Near Highway' },
    'Purok 6':   { lat: 8.9575, lng: 125.6020, desc: 'Interior Residential' },
    'Purok 7':   { lat: 8.9615, lng: 125.6045, desc: 'Mixed Use' },
    'Purok 8':   { lat: 8.9560, lng: 125.6040, desc: 'Far Residential' }
};

const CRIME_COLORS = {
    'Drug-Related': '#ef4444', 'Robbery': '#f97316', 'Assault': '#eab308',
    'Theft': '#3b82f6', 'Domestic Violence': '#a855f7', 'Vandalism': '#6b7280'
};

const CRIME_WEIGHTS = {
    'Drug-Related': 5, 'Robbery': 4, 'Assault': 3,
    'Theft': 2, 'Domestic Violence': 3, 'Vandalism': 1
};

// --- SAMPLE INCIDENTS ---
const SAMPLE_INCIDENTS = [
    { id: 'INC-2026-001', date: '2026-03-28', time: '22:30', type: 'Drug-Related', location: 'Purok 5', description: 'Suspected drug transaction observed near highway overpass. Multiple individuals exchanging small packages.' },
    { id: 'INC-2026-002', date: '2026-03-27', time: '23:15', type: 'Drug-Related', location: 'Purok 5', description: 'Group of 4-5 unidentified males gathered in dimly lit area. Suspected substance use.' },
    { id: 'INC-2026-003', date: '2026-03-25', time: '21:00', type: 'Drug-Related', location: 'Purok 5', description: 'Resident report of frequent late-night visitors to a known watch-listed address.' },
    { id: 'INC-2026-004', date: '2026-03-30', time: '14:20', type: 'Theft', location: 'Purok 2-A', description: 'Snatching incident at commercial area. Victim lost mobile phone and wallet.' },
    { id: 'INC-2026-005', date: '2026-03-22', time: '16:45', type: 'Theft', location: 'Purok 2-A', description: 'Shoplifting incident at sari-sari store. Suspect fled on motorcycle.' },
    { id: 'INC-2026-006', date: '2026-03-15', time: '13:30', type: 'Theft', location: 'Purok 2-A', description: 'Pickpocketing reported near market area. Victim noticed missing wallet after transaction.' },
    { id: 'INC-2026-007', date: '2026-03-29', time: '01:45', type: 'Robbery', location: 'Purok 4', description: 'Armed robbery at residence. Two masked suspects forced entry. Valuables and cash taken.' },
    { id: 'INC-2026-008', date: '2026-03-20', time: '02:10', type: 'Robbery', location: 'Purok 4', description: 'Hold-up near residential area. Victim was walking alone, suspect used bladed weapon.' },
    { id: 'INC-2026-009', date: '2026-04-01', time: '19:30', type: 'Assault', location: 'Purok 7', description: 'Physical altercation between two individuals outside eatery. One sustained minor injuries.' },
    { id: 'INC-2026-010', date: '2026-03-18', time: '20:45', type: 'Assault', location: 'Purok 7', description: 'Mauling incident involving intoxicated individuals. Victim treated at local health center.' },
    { id: 'INC-2026-011', date: '2026-03-12', time: '23:00', type: 'Drug-Related', location: 'Purok 6', description: 'Paraphernalia found during routine barangay tanod patrol in interior pathway.' },
    { id: 'INC-2026-012', date: '2026-04-02', time: '03:00', type: 'Vandalism', location: 'Purok 1-C', description: 'Graffiti and damage to barangay hall bulletin board overnight.' },
    { id: 'INC-2026-013', date: '2026-03-10', time: '17:00', type: 'Domestic Violence', location: 'Purok 3-C', description: 'Neighbor reported shouting and sounds of physical violence from adjacent residence.' },
    { id: 'INC-2026-014', date: '2026-03-26', time: '09:15', type: 'Domestic Violence', location: 'Purok 3-C', description: 'Repeat DV complaint from same household. Victim sought assistance at barangay hall.' },
    { id: 'INC-2026-015', date: '2026-04-03', time: '22:00', type: 'Drug-Related', location: 'Purok 5', description: 'Anonymous tip about ongoing drug session in vacant lot near highway.' },
    { id: 'INC-2026-016', date: '2026-03-31', time: '15:30', type: 'Theft', location: 'Purok 8', description: 'Bicycle stolen from front yard while owner was inside residence.' },
    { id: 'INC-2026-017', date: '2026-03-14', time: '11:20', type: 'Theft', location: 'Purok 1-C', description: 'Theft of construction materials from ongoing building project near barangay hall.' },
    { id: 'INC-2026-018', date: '2026-04-04', time: '00:30', type: 'Assault', location: 'Purok 5', description: 'Verbal altercation escalated to physical assault near highway convenience store.' },
    { id: 'INC-2026-019', date: '2026-03-23', time: '18:00', type: 'Robbery', location: 'Purok 2-A', description: 'Snatch-grab incident targeting pedestrian. Suspect on motorcycle with back-rider.' },
    { id: 'INC-2026-020', date: '2026-03-08', time: '04:15', type: 'Vandalism', location: 'Purok 7', description: 'Street light pole damaged, suspected intentional destruction.' },
    { id: 'INC-2026-021', date: '2026-04-05', time: '21:00', type: 'Drug-Related', location: 'Purok 6', description: 'Barangay tanod observed suspicious transaction near interior pathway after curfew.' },
    { id: 'INC-2026-022', date: '2026-03-19', time: '10:00', type: 'Theft', location: 'Purok 4', description: 'Laundry items stolen from clothesline during daytime.' },
    { id: 'INC-2026-023', date: '2026-03-16', time: '20:30', type: 'Assault', location: 'Purok 1-C', description: 'Altercation during community gathering. Both parties sustained minor bruises.' },
    { id: 'INC-2026-024', date: '2026-04-01', time: '23:45', type: 'Drug-Related', location: 'Purok 5', description: 'Suspected drug courier spotted near highway drop-off point. Motorcycle with no plate.' },
    { id: 'INC-2026-025', date: '2026-03-24', time: '07:30', type: 'Domestic Violence', location: 'Purok 6', description: 'Early morning DV incident. Children present in household during altercation.' }
];

// --- OFFENDER PROFILES (REDACTED) ---
const OFFENDER_PROFILES = [
    { id: 'OP-001', alias: 'Subject Alpha', name: 'J*** D. C***', age: 32, crimeTypes: ['Drug-Related'], locations: ['Purok 5', 'Purok 6'], mo: 'Uses motorcycle for deliveries. Operates late night 9PM-2AM. Known to use pre-paid phones.', status: 'Active', lastKnown: '2026-03-20' },
    { id: 'OP-002', alias: 'Subject Bravo', name: 'R*** M. A***', age: 27, crimeTypes: ['Theft', 'Robbery'], locations: ['Purok 2-A', 'Purok 4'], mo: 'Snatching via motorcycle with back-rider. Targets pedestrians in commercial areas during daytime.', status: 'Active', lastKnown: '2026-03-25' },
    { id: 'OP-003', alias: 'Subject Charlie', name: 'M*** L. T***', age: 41, crimeTypes: ['Drug-Related'], locations: ['Purok 5'], mo: 'Fixed location dealer near highway. Uses minors as runners. Active on weekends.', status: 'Active', lastKnown: '2026-04-01' },
    { id: 'OP-004', alias: 'Subject Delta', name: 'A*** B. S***', age: 24, crimeTypes: ['Assault', 'Robbery'], locations: ['Purok 7', 'Purok 4'], mo: 'Solo operator using bladed weapon. Targets lone victims late at night in poorly lit areas.', status: 'Active', lastKnown: '2026-03-18' },
    { id: 'OP-005', alias: 'Subject Echo', name: 'E*** G. R***', age: 35, crimeTypes: ['Domestic Violence'], locations: ['Purok 3-C'], mo: 'Repeat DV offender. Pattern of escalation during weekends, often alcohol-related.', status: 'Under Monitoring', lastKnown: '2026-03-26' },
    { id: 'OP-006', alias: 'Subject Foxtrot', name: 'L*** P. N***', age: 29, crimeTypes: ['Theft'], locations: ['Purok 2-A', 'Purok 1-C'], mo: 'Pickpocket and shoplifter. Operates during peak hours in crowded commercial areas.', status: 'Active', lastKnown: '2026-03-15' },
    { id: 'OP-007', alias: 'Subject Golf', name: 'D*** K. V***', age: 38, crimeTypes: ['Drug-Related', 'Assault'], locations: ['Purok 6', 'Purok 5'], mo: 'Mid-level pusher, known to become violent when confronted. Associates with Subject Alpha.', status: 'Active', lastKnown: '2026-03-30' },
    { id: 'OP-008', alias: 'Subject Hotel', name: 'C*** Y. M***', age: 22, crimeTypes: ['Vandalism', 'Theft'], locations: ['Purok 1-C', 'Purok 7'], mo: 'Juvenile-linked group involved in property damage and petty theft. Active after midnight.', status: 'Under Monitoring', lastKnown: '2026-04-02' },
    { id: 'OP-009', alias: 'Subject India', name: 'B*** F. O***', age: 45, crimeTypes: ['Robbery'], locations: ['Purok 4', 'Purok 8'], mo: 'Home break-ins targeting unoccupied residences. Uses tools for forced entry. Early morning operations.', status: 'Active', lastKnown: '2026-03-29' },
    { id: 'OP-010', alias: 'Subject Juliet', name: 'S*** W. H***', age: 31, crimeTypes: ['Drug-Related'], locations: ['Purok 5', 'Purok 6'], mo: 'Street-level pusher operating near highway. Uses coded language via social media for orders.', status: 'Active', lastKnown: '2026-04-03' }
];

// --- APPLICATION STATE ---
let state = {
    incidents: [],
    tips: [],
    map: null,
    heatLayer: null,
    markerLayer: null,
    charts: {},
    currentExportContent: ''
};

// ============================================================
// INITIALIZATION
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
    loadData();
    setupClock();
    setupNavigation();
    renderDashboard();
    setupWitnessShield();
    setupAddIncident();
    setupInvestigation();
    setupExportModal();
});

function loadData() {
    const saved = localStorage.getItem('crimemapper_incidents');
    const savedTips = localStorage.getItem('crimemapper_tips');
    state.incidents = saved ? [...SAMPLE_INCIDENTS, ...JSON.parse(saved)] : [...SAMPLE_INCIDENTS];
    state.tips = savedTips ? JSON.parse(savedTips) : [];
}

function saveIncidents() {
    const custom = state.incidents.filter(i => !i.id.startsWith('INC-2026-0'));
    localStorage.setItem('crimemapper_incidents', JSON.stringify(custom));
}

function saveTips() {
    localStorage.setItem('crimemapper_tips', JSON.stringify(state.tips));
}

// ============================================================
// CLOCK
// ============================================================
function setupClock() {
    const el = document.getElementById('header-clock');
    const update = () => {
        const now = new Date();
        el.textContent = now.toLocaleTimeString('en-PH', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    };
    update();
    setInterval(update, 1000);
}

// ============================================================
// NAVIGATION
// ============================================================
function setupNavigation() {
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => {
            const view = item.dataset.view;
            document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
            item.classList.add('active');
            document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
            const target = document.getElementById('view-' + view);
            if (target) target.classList.add('active');
            if (view === 'map') initMap();
            if (view === 'hotspots') renderHotspots();
        });
    });
}

// ============================================================
// TOAST
// ============================================================
function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

// ============================================================
// DASHBOARD
// ============================================================
function renderDashboard() {
    renderStats();
    renderCharts();
    renderActivityFeed();
}

function renderStats() {
    document.getElementById('stat-incidents-count').textContent = state.incidents.length;
    const hotspots = computeHotspots();
    document.getElementById('stat-hotspots-count').textContent = hotspots.filter(h => h.severity === 'HIGH' || h.severity === 'MEDIUM').length;
    document.getElementById('stat-leads-count').textContent = OFFENDER_PROFILES.filter(p => p.status === 'Active').length;
    document.getElementById('stat-tips-count').textContent = state.tips.length;
}

function renderCharts() {
    // Crime Type Distribution
    const typeCounts = {};
    state.incidents.forEach(i => { typeCounts[i.type] = (typeCounts[i.type] || 0) + 1; });
    const typeLabels = Object.keys(typeCounts);
    const typeData = Object.values(typeCounts);
    const typeColors = typeLabels.map(t => CRIME_COLORS[t] || '#6b7280');

    if (state.charts.type) state.charts.type.destroy();
    state.charts.type = new Chart(document.getElementById('crime-type-chart'), {
        type: 'doughnut',
        data: { labels: typeLabels, datasets: [{ data: typeData, backgroundColor: typeColors, borderWidth: 0, hoverOffset: 8 }] },
        options: {
            responsive: true, maintainAspectRatio: false,
            plugins: { legend: { position: 'right', labels: { color: '#8b95af', font: { family: 'Inter', size: 11 }, padding: 12, usePointStyle: true, pointStyleWidth: 10 } } },
            cutout: '65%'
        }
    });

    // Time Distribution
    const hourBuckets = Array(6).fill(0);
    const hourLabels = ['12AM-4AM', '4AM-8AM', '8AM-12PM', '12PM-4PM', '4PM-8PM', '8PM-12AM'];
    state.incidents.forEach(i => {
        const h = parseInt(i.time.split(':')[0]);
        hourBuckets[Math.floor(h / 4)]++;
    });

    if (state.charts.time) state.charts.time.destroy();
    state.charts.time = new Chart(document.getElementById('time-chart'), {
        type: 'bar',
        data: {
            labels: hourLabels,
            datasets: [{ label: 'Incidents', data: hourBuckets, backgroundColor: 'rgba(59,130,246,0.5)', borderColor: '#3b82f6', borderWidth: 1, borderRadius: 4 }]
        },
        options: {
            responsive: true, maintainAspectRatio: false,
            scales: { y: { beginAtZero: true, ticks: { color: '#505a72', font: { family: 'Inter' }, stepSize: 1 }, grid: { color: 'rgba(59,130,246,0.06)' } }, x: { ticks: { color: '#505a72', font: { family: 'Inter', size: 10 } }, grid: { display: false } } },
            plugins: { legend: { display: false } }
        }
    });

    // Weekly Trend
    const dayCounts = Array(7).fill(0);
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    state.incidents.forEach(i => { dayCounts[new Date(i.date).getDay()]++; });

    if (state.charts.weekly) state.charts.weekly.destroy();
    state.charts.weekly = new Chart(document.getElementById('weekly-trend-chart'), {
        type: 'line',
        data: {
            labels: dayNames,
            datasets: [{ label: 'Incidents', data: dayCounts, borderColor: '#a855f7', backgroundColor: 'rgba(168,85,247,0.1)', fill: true, tension: 0.4, pointBackgroundColor: '#a855f7', pointRadius: 4 }]
        },
        options: {
            responsive: true, maintainAspectRatio: false,
            scales: { y: { beginAtZero: true, ticks: { color: '#505a72', stepSize: 1 }, grid: { color: 'rgba(168,85,247,0.06)' } }, x: { ticks: { color: '#505a72' }, grid: { display: false } } },
            plugins: { legend: { display: false } }
        }
    });
}

function renderActivityFeed() {
    const feed = document.getElementById('activity-feed');
    const sorted = [...state.incidents].sort((a, b) => new Date(b.date + 'T' + b.time) - new Date(a.date + 'T' + a.time));
    feed.innerHTML = sorted.slice(0, 10).map(inc => `
        <div class="activity-item">
            <span class="activity-dot" style="background:${CRIME_COLORS[inc.type] || '#6b7280'}"></span>
            <span class="activity-text"><strong>${inc.type}</strong> — ${inc.location}. ${inc.description.substring(0, 60)}...</span>
            <span class="activity-time">${inc.date} ${inc.time}</span>
        </div>
    `).join('');
}

// ============================================================
// MAP
// ============================================================
function initMap() {
    if (state.map) { state.map.invalidateSize(); return; }
    setTimeout(() => {
        state.map = L.map('map-container').setView([8.9590, 125.6025], 16);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap contributors',
            maxZoom: 19
        }).addTo(state.map);
        addMarkers();
        addHeatmap();
        setupMapControls();
    }, 100);
}

function addMarkers() {
    state.markerLayer = L.layerGroup().addTo(state.map);
    state.incidents.forEach(inc => {
        const p = PUROKS[inc.location];
        if (!p) return;
        const jitter = () => (Math.random() - 0.5) * 0.001;
        const lat = p.lat + jitter();
        const lng = p.lng + jitter();
        const color = CRIME_COLORS[inc.type] || '#6b7280';
        const marker = L.circleMarker([lat, lng], {
            radius: 7, fillColor: color, color: '#fff', weight: 1.5,
            fillOpacity: 0.85, opacity: 0.9
        });
        marker.bindPopup(`
            <div class="popup-type" style="color:${color}">${inc.type}</div>
            <div class="popup-location">${inc.location} — ${PUROKS[inc.location]?.desc || ''}</div>
            <div style="margin:6px 0;font-size:0.8rem;color:#94a3b8">${inc.description}</div>
            <div class="popup-date">${inc.date} at ${inc.time} &bull; ${inc.id}</div>
        `);
        state.markerLayer.addLayer(marker);
    });
}

function addHeatmap() {
    const points = state.incidents.map(inc => {
        const p = PUROKS[inc.location];
        if (!p) return null;
        return [p.lat, p.lng, CRIME_WEIGHTS[inc.type] || 1];
    }).filter(Boolean);
    state.heatLayer = L.heatLayer(points, {
        radius: 35, blur: 25, maxZoom: 17,
        gradient: { 0.2: '#22c55e', 0.4: '#eab308', 0.6: '#f97316', 0.8: '#ef4444', 1: '#dc2626' }
    }).addTo(state.map);
}

function setupMapControls() {
    document.getElementById('toggle-heatmap').addEventListener('change', e => {
        e.target.checked ? state.map.addLayer(state.heatLayer) : state.map.removeLayer(state.heatLayer);
    });
    document.getElementById('toggle-markers').addEventListener('change', e => {
        e.target.checked ? state.map.addLayer(state.markerLayer) : state.map.removeLayer(state.markerLayer);
    });
}

// ============================================================
// HOTSPOT DETECTION
// ============================================================
function computeHotspots() {
    const clusters = {};
    state.incidents.forEach(inc => {
        if (!clusters[inc.location]) clusters[inc.location] = [];
        clusters[inc.location].push(inc);
    });
    const now = new Date();
    return Object.entries(clusters).map(([loc, incidents]) => {
        const typeCounts = {};
        const hourCounts = {};
        const dayCounts = {};
        let totalWeight = 0;
        let mostRecent = new Date(0);
        incidents.forEach(inc => {
            typeCounts[inc.type] = (typeCounts[inc.type] || 0) + 1;
            const h = parseInt(inc.time.split(':')[0]);
            const bucket = h < 4 ? '12AM-4AM' : h < 8 ? '4AM-8AM' : h < 12 ? '8AM-12PM' : h < 16 ? '12PM-4PM' : h < 20 ? '4PM-8PM' : '8PM-12AM';
            hourCounts[bucket] = (hourCounts[bucket] || 0) + 1;
            const day = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][new Date(inc.date).getDay()];
            dayCounts[day] = (dayCounts[day] || 0) + 1;
            totalWeight += CRIME_WEIGHTS[inc.type] || 1;
            const d = new Date(inc.date + 'T' + inc.time);
            if (d > mostRecent) mostRecent = d;
        });
        const daysAgo = Math.floor((now - mostRecent) / 86400000);
        const recencyScore = daysAgo <= 3 ? 3 : daysAgo <= 7 ? 2 : daysAgo <= 14 ? 1 : 0;
        const freqScore = incidents.length >= 5 ? 3 : incidents.length >= 3 ? 2 : 1;
        const weightScore = totalWeight / incidents.length >= 4 ? 3 : totalWeight / incidents.length >= 2.5 ? 2 : 1;
        const score = recencyScore + freqScore + weightScore;
        const severity = score >= 7 ? 'HIGH' : score >= 5 ? 'MEDIUM' : 'LOW';
        const peakTime = Object.entries(hourCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A';
        const peakDay = Object.entries(dayCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A';
        const topTypes = Object.entries(typeCounts).sort((a, b) => b[1] - a[1]).map(e => e[0]);
        return { location: loc, severity, score, incidents, count: incidents.length, topTypes, peakTime, peakDay, daysAgo, typeCounts };
    }).sort((a, b) => b.score - a.score);
}

function renderHotspots() {
    const container = document.getElementById('hotspot-reports-container');
    const hotspots = computeHotspots();
    container.innerHTML = hotspots.map(h => {
        const sevClass = h.severity.toLowerCase();
        const recommendation = h.severity === 'HIGH'
            ? `PRIORITY: Deploy patrol teams to ${h.location} during ${h.peakTime}, especially on ${h.peakDay}s. Coordinate with barangay tanod for sustained visibility operations.`
            : h.severity === 'MEDIUM'
            ? `ADVISORY: Increase roving patrols near ${h.location} during ${h.peakTime}. Monitor for pattern escalation.`
            : `ROUTINE: Maintain standard patrol coverage for ${h.location}. Continue monitoring.`;
        return `
        <div class="hotspot-report severity-${sevClass}">
            <div class="hotspot-header">
                <span class="hotspot-title">[HOTSPOT REPORT] ${h.location}</span>
                <span class="severity-badge ${sevClass}">${h.severity}</span>
            </div>
            <div class="hotspot-grid">
                <div class="hotspot-field"><span class="hotspot-field-label">Location</span><span class="hotspot-field-value">${h.location} — ${PUROKS[h.location]?.desc || ''}</span></div>
                <div class="hotspot-field"><span class="hotspot-field-label">Crime Type(s)</span><span class="hotspot-field-value">${h.topTypes.join(', ')}</span></div>
                <div class="hotspot-field"><span class="hotspot-field-label">Frequency</span><span class="hotspot-field-value">${h.count} incidents (Score: ${h.score}/9)</span></div>
                <div class="hotspot-field"><span class="hotspot-field-label">Peak Time</span><span class="hotspot-field-value">${h.peakTime} (${h.peakDay}s)</span></div>
                <div class="hotspot-field"><span class="hotspot-field-label">Last Incident</span><span class="hotspot-field-value">${h.daysAgo === 0 ? 'Today' : h.daysAgo + ' days ago'}</span></div>
                <div class="hotspot-field"><span class="hotspot-field-label">Severity Score</span><span class="hotspot-field-value">${h.severity} (${h.score}/9)</span></div>
            </div>
            <div class="hotspot-recommendation">
                <strong>Patrol Recommendation / Rekomendasyon sa Patrol</strong>
                ${recommendation}
            </div>
        </div>`;
    }).join('');
}

function generateHotspotsExportText() {
    const hotspots = computeHotspots();
    const now = new Date().toLocaleString('en-PH');
    let text = `═══════════════════════════════════════════════════\n`;
    text += `  CRIMEMAPPER AI — HOTSPOT ANALYSIS REPORT\n`;
    text += `  PNP Ampayon Station, Barangay Ampayon, Butuan City\n`;
    text += `  Generated: ${now}\n`;
    text += `═══════════════════════════════════════════════════\n\n`;
    hotspots.forEach((h, i) => {
        text += `[HOTSPOT REPORT #${i + 1}]\n`;
        text += `  Location:      ${h.location} (${PUROKS[h.location]?.desc || ''})\n`;
        text += `  Crime Types:   ${h.topTypes.join(', ')}\n`;
        text += `  Frequency:     ${h.count} incidents\n`;
        text += `  Peak Time:     ${h.peakTime} (${h.peakDay}s)\n`;
        text += `  Severity:      ${h.severity} (Score: ${h.score}/9)\n`;
        text += `  Last Incident: ${h.daysAgo === 0 ? 'Today' : h.daysAgo + ' days ago'}\n`;
        const rec = h.severity === 'HIGH'
            ? `PRIORITY: Deploy patrol to ${h.location} during ${h.peakTime}.`
            : h.severity === 'MEDIUM'
            ? `ADVISORY: Increase patrols near ${h.location} during ${h.peakTime}.`
            : `ROUTINE: Maintain standard patrol coverage.`;
        text += `  Recommendation: ${rec}\n\n`;
    });
    text += `───────────────────────────────────────────────────\n`;
    text += `⚠️ Decision-support tool only. All outputs require human review.\n`;
    return text;
}

// ============================================================
// INVESTIGATION SUPPORT
// ============================================================
function setupInvestigation() {
    const selector = document.getElementById('incident-selector');
    state.incidents.forEach(inc => {
        const opt = document.createElement('option');
        opt.value = inc.id;
        opt.textContent = `${inc.id} — ${inc.type} at ${inc.location} (${inc.date})`;
        selector.appendChild(opt);
    });
    document.getElementById('btn-analyze-incident').addEventListener('click', () => {
        const id = selector.value;
        if (!id) { showToast('Please select an incident first.', 'warning'); return; }
        const incident = state.incidents.find(i => i.id === id);
        if (incident) analyzeIncident(incident);
    });
}

function analyzeIncident(incident) {
    const matches = OFFENDER_PROFILES.map(profile => {
        let score = 0;
        // Crime type match (40%)
        const typeMatch = profile.crimeTypes.some(t => t === incident.type);
        if (typeMatch) score += 0.4;
        // Location match (35%)
        const locMatch = profile.locations.some(l => l === incident.location);
        if (locMatch) score += 0.35;
        // MO keyword match (25%)
        const incHour = parseInt(incident.time.split(':')[0]);
        const moLower = profile.mo.toLowerCase();
        const descLower = incident.description.toLowerCase();
        let moScore = 0;
        if ((incHour >= 21 || incHour < 4) && (moLower.includes('night') || moLower.includes('midnight') || moLower.includes('late'))) moScore += 0.08;
        if (moLower.includes('motorcycle') && descLower.includes('motorcycle')) moScore += 0.08;
        if (moLower.includes('bladed') && descLower.includes('bladed')) moScore += 0.08;
        if (typeMatch && locMatch) moScore += 0.05;
        const words = descLower.split(/\s+/);
        const moWords = moLower.split(/\s+/);
        const commonWords = words.filter(w => w.length > 4 && moWords.includes(w));
        moScore += Math.min(commonWords.length * 0.02, 0.08);
        score += Math.min(moScore, 0.25);
        const priority = score >= 0.7 ? 'High' : score >= 0.4 ? 'Moderate' : 'Low';
        return { profile, score, priority };
    }).filter(m => m.score >= 0.15).sort((a, b) => b.score - a.score);

    renderInvestigationBrief(incident, matches);
}

function renderInvestigationBrief(incident, matches) {
    const container = document.getElementById('investigation-results');
    const empty = document.getElementById('investigation-empty');
    if (empty) empty.style.display = 'none';

    let html = `<div class="investigation-brief">`;
    html += `<div class="brief-header"><span>[INVESTIGATION BRIEF]</span>
        <button class="btn btn-secondary" onclick="exportInvestigationBrief()">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Export
        </button></div>`;
    html += `<div class="brief-section"><div class="brief-section-title">Incident Summary / Buod ng Insidente</div>`;
    html += `<p><strong>${incident.id}</strong> — ${incident.type} at ${incident.location}<br>`;
    html += `Date/Time: ${incident.date} at ${incident.time}<br>`;
    html += `${incident.description}</p></div>`;

    if (matches.length > 0) {
        html += `<div class="brief-section"><div class="brief-section-title">Matched Profiles / Mga Na-match nga Profile (${matches.length})</div>`;
        matches.forEach(m => {
            const prClass = m.priority.toLowerCase();
            html += `<div class="profile-match">`;
            html += `<div class="profile-match-header"><span class="profile-alias">${m.profile.alias} (${m.profile.id})</span>`;
            html += `<span class="relevance-badge ${prClass}">${m.priority} — ${(m.score * 100).toFixed(0)}%</span></div>`;
            html += `<div class="profile-details">`;
            html += `<span><strong>Crime Types:</strong> ${m.profile.crimeTypes.join(', ')}</span>`;
            html += `<span><strong>Known Areas:</strong> ${m.profile.locations.join(', ')}</span>`;
            html += `<span><strong>Status:</strong> ${m.profile.status}</span>`;
            html += `<span><strong>Last Known:</strong> ${m.profile.lastKnown}</span>`;
            html += `</div>`;
            html += `<p style="margin-top:8px;font-size:0.78rem;color:var(--text-muted)"><strong>MO:</strong> ${m.profile.mo}</p>`;
            html += `</div>`;
        });
        html += `</div>`;
        html += `<div class="brief-section"><div class="brief-section-title">Recommended Next Steps / Mga Sunod nga Lakang</div><p>`;
        html += `1. Verify profile matches through field intelligence and informant networks.<br>`;
        html += `2. Cross-reference with CCTV footage in ${incident.location} area for the date/time of incident.<br>`;
        html += `3. Coordinate with barangay officials for community-level verification.<br>`;
        html += `4. Check mobile phone records and social media activity of subjects with High relevance scores.<br>`;
        html += `5. File appropriate case-building documentation for viable leads.</p></div>`;
    } else {
        html += `<div class="brief-section"><div class="brief-section-title">Matched Profiles</div>`;
        html += `<p style="color:var(--text-muted)">No matching profiles found. Low confidence — insufficient data for cross-referencing.</p></div>`;
    }
    html += `<div class="brief-disclaimer">⚠️ This output is for investigative lead generation only and requires human verification before any operational action is taken.</div>`;
    html += `<div class="brief-footer">Awaiting human review and verification.</div>`;
    html += `</div>`;
    container.innerHTML = html;

    // Store for export
    state.lastBriefIncident = incident;
    state.lastBriefMatches = matches;
}

function exportInvestigationBrief() {
    const inc = state.lastBriefIncident;
    const matches = state.lastBriefMatches;
    if (!inc) return;
    const now = new Date().toLocaleString('en-PH');
    let text = `═══════════════════════════════════════════════════\n`;
    text += `  CRIMEMAPPER AI — INVESTIGATION BRIEF\n`;
    text += `  PNP Ampayon Station, Barangay Ampayon, Butuan City\n`;
    text += `  Generated: ${now}\n`;
    text += `═══════════════════════════════════════════════════\n\n`;
    text += `[INCIDENT SUMMARY]\n`;
    text += `  ID:          ${inc.id}\n  Type:        ${inc.type}\n  Location:    ${inc.location}\n`;
    text += `  Date/Time:   ${inc.date} at ${inc.time}\n  Description: ${inc.description}\n\n`;
    if (matches.length > 0) {
        text += `[MATCHED PROFILES] (${matches.length} found)\n\n`;
        matches.forEach((m, i) => {
            text += `  Profile #${i + 1}: ${m.profile.alias} (${m.profile.id})\n`;
            text += `    Relevance:   ${m.priority} (${(m.score * 100).toFixed(0)}%)\n`;
            text += `    Crime Types: ${m.profile.crimeTypes.join(', ')}\n`;
            text += `    Known Areas: ${m.profile.locations.join(', ')}\n`;
            text += `    MO:          ${m.profile.mo}\n`;
            text += `    Status:      ${m.profile.status}\n\n`;
        });
    } else {
        text += `[MATCHED PROFILES] None found — Low confidence, insufficient data.\n\n`;
    }
    text += `[RECOMMENDED NEXT STEPS]\n`;
    text += `  1. Verify profile matches through field intelligence.\n`;
    text += `  2. Cross-reference CCTV footage.\n`;
    text += `  3. Coordinate with barangay officials.\n`;
    text += `  4. Check communication records of high-relevance subjects.\n`;
    text += `  5. File case-building documentation.\n\n`;
    text += `───────────────────────────────────────────────────\n`;
    text += `⚠️ This output is for investigative lead generation only and\n`;
    text += `   requires human verification before any operational action.\n\n`;
    text += `Awaiting human review and verification.\n`;
    showExportModal(text);
}

// ============================================================
// WITNESSSHIELD
// ============================================================
function setupWitnessShield() {
    renderTips();
    document.getElementById('ws-form').addEventListener('submit', e => {
        e.preventDefault();
        const tipNum = (state.tips.length + 1).toString().padStart(4, '0');
        const tip = {
            id: `WS-2026-${tipNum}`,
            type: document.getElementById('ws-crime-type').value,
            location: document.getElementById('ws-location').value,
            date: document.getElementById('ws-date').value || new Date().toISOString().split('T')[0],
            time: document.getElementById('ws-time').value || 'Not specified',
            description: document.getElementById('ws-description').value,
            submitted: new Date().toISOString()
        };
        state.tips.push(tip);
        saveTips();
        renderTips();
        renderStats();
        e.target.reset();
        showToast(`Tip ${tip.id} submitted anonymously.`, 'success');
    });
}

function renderTips() {
    const container = document.getElementById('ws-tips-container');
    if (state.tips.length === 0) {
        container.innerHTML = '<div class="empty-state"><p>No tips submitted yet.</p><p class="text-muted">Wala pa\'y tip nga na-submit.</p></div>';
        return;
    }
    container.innerHTML = [...state.tips].reverse().map(tip => `
        <div class="ws-tip-item">
            <div class="ws-tip-header">
                <span class="ws-tip-id">${tip.id}</span>
                <span class="ws-tip-time">${new Date(tip.submitted).toLocaleString('en-PH')}</span>
            </div>
            <div class="ws-tip-type">${tip.type}</div>
            <div class="ws-tip-location">${tip.location}</div>
            <div class="ws-tip-desc">${tip.description}</div>
        </div>
    `).join('');
}

// ============================================================
// ADD INCIDENT
// ============================================================
function setupAddIncident() {
    document.getElementById('add-incident-form').addEventListener('submit', e => {
        e.preventDefault();
        const num = (state.incidents.length + 1).toString().padStart(3, '0');
        const incident = {
            id: `INC-USR-${num}`,
            date: document.getElementById('inc-date').value,
            time: document.getElementById('inc-time').value,
            type: document.getElementById('inc-type').value,
            location: document.getElementById('inc-location').value,
            description: document.getElementById('inc-description').value
        };
        state.incidents.push(incident);
        saveIncidents();
        renderDashboard();
        // Update investigation selector
        const selector = document.getElementById('incident-selector');
        const opt = document.createElement('option');
        opt.value = incident.id;
        opt.textContent = `${incident.id} — ${incident.type} at ${incident.location} (${incident.date})`;
        selector.appendChild(opt);
        // Reset map so it reloads with new data
        if (state.map) { state.map.remove(); state.map = null; }
        e.target.reset();
        showToast(`Incident ${incident.id} recorded successfully.`, 'success');
    });
}

// ============================================================
// EXPORT MODAL
// ============================================================
function setupExportModal() {
    document.getElementById('modal-close').addEventListener('click', closeExportModal);
    document.getElementById('export-modal').addEventListener('click', e => {
        if (e.target.id === 'export-modal') closeExportModal();
    });
    document.getElementById('btn-export-hotspots').addEventListener('click', () => {
        showExportModal(generateHotspotsExportText());
    });
    document.getElementById('btn-refresh-hotspots').addEventListener('click', () => {
        renderHotspots();
        showToast('Hotspot analysis refreshed.', 'info');
    });
    document.getElementById('btn-copy-export').addEventListener('click', () => {
        navigator.clipboard.writeText(state.currentExportContent);
        showToast('Report copied to clipboard!', 'success');
    });
    document.getElementById('btn-download-export').addEventListener('click', () => {
        const blob = new Blob([state.currentExportContent], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `CrimeMapper_Report_${new Date().toISOString().split('T')[0]}.txt`;
        a.click();
        URL.revokeObjectURL(url);
        showToast('Report downloaded!', 'success');
    });
    document.getElementById('btn-print-export').addEventListener('click', () => {
        window.print();
    });
}

function showExportModal(content) {
    state.currentExportContent = content;
    document.getElementById('export-content').textContent = content;
    document.getElementById('export-modal').style.display = 'flex';
}

function closeExportModal() {
    document.getElementById('export-modal').style.display = 'none';
}
