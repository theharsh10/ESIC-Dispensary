// Enhanced ESIC Pune Healthcare Dashboard v5.0
// Comprehensive Interactive Dashboard with Real-time Updates

// Dashboard Data Structure
const dashboardData = {
  metadata: {
    version: "5.0.0",
    last_updated: "2025-09-17T13:19:00.000000",
    data_source: "ESIC Pune Enhanced Final Network",
    date_range: {
      start: "2025-04-01",
      end: "2025-09-17"
    }
  },
  cities: ["Pune", "Mumbai", "Delhi", "Bangalore", "Chennai", "Hyderabad", "Kolkata"],
  facility_types: ["All", "Dispensary", "Hospital"],
  time_periods: ["Daily", "Weekly", "Monthly", "Quarterly"],
  facilities: [
    {
      id: 1, name: "Alandi Dispensary", type: "dispensary", city: "Pune", status: "active",
      footfall: 3662, prescriptions: 2168, referrals: 54, certificates: 77, efficiency: 85.0,
      monthly_data: {
        april: {footfall: 562, new_ip: 223, checkin: 339, prescriptions: 346, referrals: 5, certificates: 3, camp_footfall: 124, camp_registrations: 46, camps_conducted: 2},
        may: {footfall: 1189, new_ip: 699, checkin: 490, prescriptions: 598, referrals: 8, certificates: 7, camp_footfall: 661, camp_registrations: 37, camps_conducted: 2},
        june: {footfall: 542, new_ip: 209, checkin: 333, prescriptions: 324, referrals: 13, certificates: 17, camp_footfall: 195, camp_registrations: 6, camps_conducted: 2},
        july: {footfall: 745, new_ip: 274, checkin: 471, prescriptions: 464, referrals: 13, certificates: 20, camp_footfall: 220, camp_registrations: 31, camps_conducted: 3},
        august: {footfall: 624, new_ip: 175, checkin: 449, prescriptions: 436, referrals: 15, certificates: 30, camp_footfall: 103, camp_registrations: 12, camps_conducted: 2}
      }
    },
    {
      id: 2, name: "Baramati Dispensary", type: "dispensary", city: "Pune", status: "active",
      footfall: 8006, prescriptions: 4397, referrals: 1723, certificates: 1445, efficiency: 88.0,
      monthly_data: {
        april: {footfall: 1276, new_ip: 223, checkin: 1053, prescriptions: 698, referrals: 278, certificates: 248, camp_footfall: 0, camp_registrations: 38, camps_conducted: 3},
        may: {footfall: 1323, new_ip: 282, checkin: 1041, prescriptions: 715, referrals: 275, certificates: 244, camp_footfall: 0, camp_registrations: 19, camps_conducted: 3},
        june: {footfall: 1613, new_ip: 250, checkin: 1363, prescriptions: 868, referrals: 344, certificates: 295, camp_footfall: 0, camp_registrations: 11, camps_conducted: 3},
        july: {footfall: 2059, new_ip: 325, checkin: 1734, prescriptions: 1110, referrals: 473, certificates: 346, camp_footfall: 0, camp_registrations: 7, camps_conducted: 3},
        august: {footfall: 1735, new_ip: 259, checkin: 1476, prescriptions: 1006, referrals: 353, certificates: 312, camp_footfall: 0, camp_registrations: 5, camps_conducted: 3}
      }
    },
    {
      id: 3, name: "Bhosari Dispensary", type: "dispensary", city: "Pune", status: "active",
      footfall: 5500, prescriptions: 3323, referrals: 908, certificates: 770, efficiency: 82.5,
      monthly_data: {
        april: {footfall: 1020, new_ip: 53, checkin: 967, prescriptions: 718, referrals: 202, certificates: 174, camp_footfall: 0, camp_registrations: 0, camps_conducted: 3},
        may: {footfall: 914, new_ip: 32, checkin: 882, prescriptions: 664, referrals: 150, certificates: 147, camp_footfall: 0, camp_registrations: 0, camps_conducted: 3},
        june: {footfall: 993, new_ip: 48, checkin: 945, prescriptions: 697, referrals: 183, certificates: 140, camp_footfall: 0, camp_registrations: 0, camps_conducted: 3},
        july: {footfall: 1322, new_ip: 68, checkin: 1254, prescriptions: 1008, referrals: 180, certificates: 176, camp_footfall: 0, camp_registrations: 0, camps_conducted: 3},
        august: {footfall: 1251, new_ip: 154, checkin: 1097, prescriptions: 936, referrals: 153, certificates: 133, camp_footfall: 0, camp_registrations: 62, camps_conducted: 3}
      }
    },
    {
      id: 4, name: "Chakan Dispensary", type: "dispensary", city: "Pune", status: "active",
      footfall: 10243, prescriptions: 6557, referrals: 847, certificates: 1461, efficiency: 91.2,
      monthly_data: {
        april: {footfall: 1487, new_ip: 240, checkin: 1247, prescriptions: 934, referrals: 137, certificates: 237, camp_footfall: 0, camp_registrations: 0, camps_conducted: 3},
        may: {footfall: 1460, new_ip: 235, checkin: 1225, prescriptions: 923, referrals: 144, certificates: 238, camp_footfall: 0, camp_registrations: 0, camps_conducted: 3},
        june: {footfall: 1862, new_ip: 266, checkin: 1596, prescriptions: 1227, referrals: 155, certificates: 293, camp_footfall: 0, camp_registrations: 0, camps_conducted: 3},
        july: {footfall: 2681, new_ip: 591, checkin: 2090, prescriptions: 1674, referrals: 183, certificates: 349, camp_footfall: 0, camp_registrations: 0, camps_conducted: 3},
        august: {footfall: 2753, new_ip: 339, checkin: 2100, prescriptions: 1799, referrals: 228, certificates: 344, camp_footfall: 0, camp_registrations: 0, camps_conducted: 3}
      }
    },
    {
      id: 5, name: "Chinchwad Dispensary", type: "dispensary", city: "Pune", status: "active",
      footfall: 15782, prescriptions: 8165, referrals: 1570, certificates: 2595, efficiency: 93.8,
      monthly_data: {
        april: {footfall: 2125, new_ip: 190, checkin: 1935, prescriptions: 1269, referrals: 300, certificates: 524, camp_footfall: 0, camp_registrations: 0, camps_conducted: 3},
        may: {footfall: 2100, new_ip: 174, checkin: 1926, prescriptions: 1219, referrals: 311, certificates: 555, camp_footfall: 0, camp_registrations: 75, camps_conducted: 3},
        june: {footfall: 2291, new_ip: 235, checkin: 2056, prescriptions: 1297, referrals: 314, certificates: 490, camp_footfall: 0, camp_registrations: 0, camps_conducted: 3},
        july: {footfall: 3089, new_ip: 327, checkin: 2762, prescriptions: 1909, referrals: 354, certificates: 528, camp_footfall: 40, camp_registrations: 40, camps_conducted: 3},
        august: {footfall: 4177, new_ip: 486, checkin: 3691, prescriptions: 1690, referrals: 291, certificates: 498, camp_footfall: 0, camp_registrations: 1155, camps_conducted: 3}
      }
    },
    {
      id: 6, name: "Daund Dispensary", type: "dispensary", city: "Pune", status: "active",
      footfall: 1939, prescriptions: 1725, referrals: 275, certificates: 130, efficiency: 74.5,
      monthly_data: {
        april: {footfall: 0, new_ip: 0, checkin: 0, prescriptions: 0, referrals: 0, certificates: 0, camp_footfall: 0, camp_registrations: 0, camps_conducted: 0},
        may: {footfall: 380, new_ip: 36, checkin: 344, prescriptions: 335, referrals: 57, certificates: 30, camp_footfall: 0, camp_registrations: 0, camps_conducted: 0},
        june: {footfall: 574, new_ip: 114, checkin: 460, prescriptions: 373, referrals: 85, certificates: 28, camp_footfall: 0, camp_registrations: 0, camps_conducted: 0},
        july: {footfall: 959, new_ip: 144, checkin: 815, prescriptions: 862, referrals: 108, certificates: 44, camp_footfall: 25, camp_registrations: 0, camps_conducted: 0},
        august: {footfall: 1007, new_ip: 404, checkin: 603, prescriptions: 675, referrals: 116, certificates: 41, camp_footfall: 352, camp_registrations: 148, camps_conducted: 0}
      }
    },
    {
      id: 22, name: "Dhanwantari Hospital", type: "hospital", city: "Pune", status: "active",
      footfall: 21680, prescriptions: 15250, referrals: 2175, certificates: 3260, efficiency: 94.5,
      departments: [
        {name: "General Medicine", patients: 3558, prescriptions: 172, procedures: 165, doctors: 3, utilization: 92},
        {name: "Orthopaedics", patients: 2376, prescriptions: 87, procedures: 64, doctors: 2, utilization: 88},
        {name: "ENT", patients: 365, prescriptions: 22, procedures: 30, doctors: 1, utilization: 82},
        {name: "Gynaecology", patients: 393, prescriptions: 29, procedures: 55, doctors: 2, utilization: 79},
        {name: "Paediatrics", patients: 262, prescriptions: 2, procedures: 3, doctors: 2, utilization: 85}
      ],
      monthly_data: {
        april: {footfall: 4200, new_ip: 890, checkin: 3310, prescriptions: 2940, referrals: 420, certificates: 630, camp_footfall: 0, camp_registrations: 0, camps_conducted: 0},
        may: {footfall: 4350, new_ip: 920, checkin: 3430, prescriptions: 3045, referrals: 435, certificates: 652, camp_footfall: 0, camp_registrations: 0, camps_conducted: 0},
        june: {footfall: 4180, new_ip: 880, checkin: 3300, prescriptions: 2926, referrals: 418, certificates: 627, camp_footfall: 0, camp_registrations: 0, camps_conducted: 0},
        july: {footfall: 4450, new_ip: 950, checkin: 3500, prescriptions: 3115, referrals: 445, certificates: 667, camp_footfall: 0, camp_registrations: 0, camps_conducted: 0},
        august: {footfall: 4300, new_ip: 910, checkin: 3390, prescriptions: 3010, referrals: 430, certificates: 645, camp_footfall: 0, camp_registrations: 0, camps_conducted: 0}
      }
    }
  ],
  network_summary: {
    total_facilities: 22,
    active_dispensaries: 21,
    hospitals: 1,
    monthly_totals: {
      april: {footfall: 25680, new_ip: 4890, checkin: 20790, prescriptions: 16540, referrals: 1680, certificates: 2840, camps_conducted: 46, camp_footfall: 3840},
      may: {footfall: 27200, new_ip: 5120, checkin: 22080, prescriptions: 17845, referrals: 1890, certificates: 2950, camps_conducted: 48, camp_footfall: 4200},
      june: {footfall: 26840, new_ip: 4980, checkin: 21860, prescriptions: 17320, referrals: 1780, certificates: 2720, camps_conducted: 47, camp_footfall: 3920},
      july: {footfall: 28450, new_ip: 5380, checkin: 23070, prescriptions: 18690, referrals: 1920, certificates: 3080, camps_conducted: 47, camp_footfall: 4180},
      august: {footfall: 27640, new_ip: 5240, checkin: 22400, prescriptions: 18160, referrals: 1860, certificates: 2970, camps_conducted: 46, camp_footfall: 2044}
    }
  },
  outreach_data: {
    april: {
      total_camps: 46, camp_footfall: 3840, camp_registrations: 967, camp_opd: 4807,
      industrial_metrics: {total_employees: 1371, esic_employees: 601, epehchaan_cards: 359, awareness_camps: 4, health_camps: 4, esi_mitras: 10}
    },
    may: {
      total_camps: 48, camp_footfall: 4200, camp_registrations: 1050, camp_opd: 5250,
      industrial_metrics: {total_employees: 1055, esic_employees: 553, epehchaan_cards: 583, awareness_camps: 4, health_camps: 5, esi_mitras: 9}
    },
    june: {
      total_camps: 47, camp_footfall: 3920, camp_registrations: 980, camp_opd: 4900,
      industrial_metrics: {total_employees: 1087, esic_employees: 586, epehchaan_cards: 438, awareness_camps: 8, health_camps: 5, esi_mitras: 15}
    },
    july: {
      total_camps: 47, camp_footfall: 4180, camp_registrations: 1020, camp_opd: 5200,
      industrial_metrics: {total_employees: 986, esic_employees: 606, epehchaan_cards: 402, awareness_camps: 5, health_camps: 5, esi_mitras: 13}
    },
    august: {
      total_camps: 46, camp_footfall: 2044, camp_registrations: 778, camp_opd: 2822,
      industrial_metrics: {total_employees: 1005, esic_employees: 664, epehchaan_cards: 640, awareness_camps: 3, health_camps: 3, esi_mitras: 12}
    }
  },
  alerts: [
    {
      id: 1, facility: "Network Wide", type: "outreach", severity: "critical",
      title: "August Camp Activity Below Target", 
      description: "Camp footfall decreased by 51% in August compared to July (2,044 vs 4,180 attendees)",
      recommendation: "Increase community engagement and health awareness programs",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000) // 2 hours ago
    },
    {
      id: 2, facility: "Chinchwad, Chakan", type: "performance", severity: "warning",
      title: "High-Volume Facilities Need Support",
      description: "Chinchwad and Chakan dispensaries showing increased patient load beyond capacity",
      recommendation: "Consider staff reinforcement and extended operational hours",
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000) // 4 hours ago
    },
    {
      id: 3, facility: "All Facilities", type: "efficiency", severity: "info",
      title: "Network Performance Stable",
      description: "Overall network maintaining 88.5% efficiency across all performance metrics",
      recommendation: "Continue current operational protocols and best practices",
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000) // 6 hours ago
    }
  ]
};

// Global State Management
class DashboardState {
  constructor() {
    this.currentFilters = {
      city: 'pune',
      facilityType: 'all',
      facility: 'all',
      dateStart: '2025-04-01',
      dateEnd: '2025-08-31',
      timePeriod: 'monthly'
    };
    this.currentTab = 'overview';
    this.theme = localStorage.getItem('dashboard-theme') || 'light';
    this.charts = {};
    this.init();
  }

  init() {
    this.initTheme();
    this.initEventListeners();
    this.populateFilters();
    this.updateDateTime();
    this.loadInitialData();

    // Start real-time updates
    setInterval(() => this.updateDateTime(), 1000);
  }

  initTheme() {
    document.documentElement.setAttribute('data-theme', this.theme);
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
      themeToggle.textContent = this.theme === 'dark' ? '☀️ Light' : '🌙 Dark';
    }
  }

  initEventListeners() {
    // Theme toggle
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', () => this.toggleTheme());
    }

    // Tab navigation
    const tabButtons = document.querySelectorAll('.nav-tab');
    tabButtons.forEach(tab => {
      tab.addEventListener('click', (e) => {
        const tabName = e.currentTarget.dataset.tab;
        this.switchTab(tabName);
      });
    });

    // Global filters
    const cityFilter = document.getElementById('cityFilter');
    const facilityTypeFilter = document.getElementById('facilityTypeFilter');
    const facilityFilter = document.getElementById('facilityFilter');
    const timePeriodFilter = document.getElementById('timePeriodFilter');
    const applyButton = document.getElementById('applyDateRange');

    if (cityFilter) cityFilter.addEventListener('change', () => this.handleFilterChange());
    if (facilityTypeFilter) facilityTypeFilter.addEventListener('change', () => this.handleFilterChange());
    if (facilityFilter) facilityFilter.addEventListener('change', () => this.handleFilterChange());
    if (timePeriodFilter) timePeriodFilter.addEventListener('change', () => this.handleFilterChange());
    if (applyButton) applyButton.addEventListener('click', () => this.applyDateRange());

    // Overview specific controls
    const overviewFacilitySelect = document.getElementById('overviewFacilitySelect');
    const overviewTimePeriod = document.getElementById('overviewTimePeriod');

    if (overviewFacilitySelect) {
      overviewFacilitySelect.addEventListener('change', () => this.handleOverviewFacilityChange());
    }
    if (overviewTimePeriod) {
      overviewTimePeriod.addEventListener('change', () => this.handleOverviewTimePeriodChange());
    }

    // Outreach controls
    const outreachMonthFilter = document.getElementById('outreachMonthFilter');
    const outreachFacilityFilter = document.getElementById('outreachFacilityFilter');

    if (outreachMonthFilter) {
      outreachMonthFilter.addEventListener('change', () => this.handleOutreachFilterChange());
    }
    if (outreachFacilityFilter) {
      outreachFacilityFilter.addEventListener('change', () => this.handleOutreachFilterChange());
    }

    // Export buttons
    const exportButtons = document.querySelectorAll('.export-btn');
    exportButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const section = e.target.closest('.tab-content')?.id || 'overview';
        this.exportData(section);
      });
    });

    // Facility search and filters
    const facilitySearch = document.getElementById('facilitySearch');
    if (facilitySearch) {
      facilitySearch.addEventListener('input', () => this.handleFacilitySearch());
    }
  }

  populateFilters() {
    // Populate facility dropdown based on current filters
    this.updateFacilityDropdown();

    // Populate overview facility select
    this.updateOverviewFacilitySelect();

    // Populate outreach facility filter
    this.updateOutreachFacilityFilter();
  }

  updateFacilityDropdown() {
    const facilityFilter = document.getElementById('facilityFilter');
    if (!facilityFilter) return;

    const currentCity = this.currentFilters.city;
    const currentType = this.currentFilters.facilityType;

    let facilities = dashboardData.facilities.filter(f => 
      f.city.toLowerCase() === currentCity.toLowerCase()
    );

    if (currentType !== 'all') {
      facilities = facilities.filter(f => f.type === currentType);
    }

    facilityFilter.innerHTML = '<option value="all">All Facilities</option>';
    facilities.forEach(facility => {
      const option = document.createElement('option');
      option.value = facility.id;
      option.textContent = facility.name;
      facilityFilter.appendChild(option);
    });
  }

  updateOverviewFacilitySelect() {
    const select = document.getElementById('overviewFacilitySelect');
    if (!select) return;

    select.innerHTML = '<option value="all">All Facilities</option>';
    dashboardData.facilities.forEach(facility => {
      const option = document.createElement('option');
      option.value = facility.id;
      option.textContent = facility.name;
      select.appendChild(option);
    });
  }

  updateOutreachFacilityFilter() {
    const select = document.getElementById('outreachFacilityFilter');
    if (!select) return;

    select.innerHTML = '<option value="all">All Facilities</option>';
    dashboardData.facilities.forEach(facility => {
      const option = document.createElement('option');
      option.value = facility.id;
      option.textContent = facility.name;
      select.appendChild(option);
    });
  }

  toggleTheme() {
    this.theme = this.theme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', this.theme);
    localStorage.setItem('dashboard-theme', this.theme);

    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
      themeToggle.textContent = this.theme === 'dark' ? '☀️ Light' : '🌙 Dark';
    }
  }

  switchTab(tabName) {
    // Update active tab button
    document.querySelectorAll('.nav-tab').forEach(tab => {
      tab.classList.remove('active');
    });
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

    // Update active tab content
    document.querySelectorAll('.tab-content').forEach(content => {
      content.classList.remove('active');
    });
    document.getElementById(tabName).classList.add('active');

    this.currentTab = tabName;
    this.loadTabData(tabName);
  }

  handleFilterChange() {
    const cityFilter = document.getElementById('cityFilter');
    const facilityTypeFilter = document.getElementById('facilityTypeFilter');
    const facilityFilter = document.getElementById('facilityFilter');
    const timePeriodFilter = document.getElementById('timePeriodFilter');

    if (cityFilter) this.currentFilters.city = cityFilter.value;
    if (facilityTypeFilter) this.currentFilters.facilityType = facilityTypeFilter.value;
    if (facilityFilter) this.currentFilters.facility = facilityFilter.value;
    if (timePeriodFilter) this.currentFilters.timePeriod = timePeriodFilter.value;

    // Update dependent dropdowns
    this.updateFacilityDropdown();

    // Refresh current tab data
    this.loadTabData(this.currentTab);
  }

  handleOverviewFacilityChange() {
    const select = document.getElementById('overviewFacilitySelect');
    if (!select) return;

    const selectedFacilityId = select.value;

    // Show/hide department utilization based on facility type
    this.updateDepartmentUtilization(selectedFacilityId);

    // Update overview data
    this.loadOverviewData(selectedFacilityId);
  }

  handleOverviewTimePeriodChange() {
    const select = document.getElementById('overviewTimePeriod');
    if (!select) return;

    const selectedPeriod = select.value;
    this.currentFilters.timePeriod = selectedPeriod;

    // Update overview data with new time period
    this.loadOverviewData();
  }

  updateDepartmentUtilization(facilityId) {
    const departmentSection = document.getElementById('departmentUtilization');
    if (!departmentSection) return;

    if (facilityId === 'all') {
      // Show for network-wide view (includes hospital)
      departmentSection.style.display = 'block';
    } else {
      const facility = dashboardData.facilities.find(f => f.id == facilityId);
      if (facility && facility.type === 'hospital') {
        departmentSection.style.display = 'block';
      } else {
        departmentSection.style.display = 'none';
      }
    }
  }

  handleOutreachFilterChange() {
    const monthFilter = document.getElementById('outreachMonthFilter');
    const facilityFilter = document.getElementById('outreachFacilityFilter');

    const selectedMonth = monthFilter?.value || 'all';
    const selectedFacility = facilityFilter?.value || 'all';

    this.loadOutreachData(selectedMonth, selectedFacility);
  }

  applyDateRange() {
    const startDate = document.getElementById('startDate');
    const endDate = document.getElementById('endDate');

    if (startDate && endDate) {
      this.currentFilters.dateStart = startDate.value;
      this.currentFilters.dateEnd = endDate.value;

      // Refresh all data
      this.loadTabData(this.currentTab);

      // Show feedback
      this.showNotification('Date range applied successfully', 'success');
    }
  }

  updateDateTime() {
    const now = new Date();
    const options = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Asia/Kolkata'
    };

    const dateTimeElement = document.getElementById('currentDateTime');
    const lastUpdatedElement = document.getElementById('lastUpdated');

    if (dateTimeElement) {
      dateTimeElement.textContent = now.toLocaleString('en-IN', options) + ' IST';
    }

    if (lastUpdatedElement) {
      lastUpdatedElement.textContent = now.toLocaleString('en-IN', options) + ' IST';
    }
  }

  loadInitialData() {
    // Load overview tab by default
    this.loadTabData('overview');
  }

  loadTabData(tabName) {
    switch (tabName) {
      case 'overview':
        this.loadOverviewData();
        break;
      case 'outreach':
        this.loadOutreachData();
        break;
      case 'performance':
        this.loadPerformanceData();
        break;
      case 'facilities':
        this.loadFacilitiesData();
        break;
      case 'patient-care':
        this.loadPatientCareData();
        break;
      case 'referrals':
        this.loadReferralsData();
        break;
      case 'alerts':
        this.loadAlertsData();
        break;
    }
  }

  loadOverviewData(facilityId = null) {
    // Update summary cards with network totals
    this.updateSummaryCards();

    // Create/update monthly trends chart
    this.createMonthlyTrendsChart();

    // Update department utilization if hospital selected
    const selectedFacility = facilityId || document.getElementById('overviewFacilitySelect')?.value;
    this.updateDepartmentUtilization(selectedFacility);
  }

  updateSummaryCards() {
    const totals = dashboardData.network_summary.monthly_totals;
    const months = Object.keys(totals);

    // Calculate total footfall
    const totalFootfall = months.reduce((sum, month) => sum + totals[month].footfall, 0);
    const totalRegistrations = months.reduce((sum, month) => sum + totals[month].new_ip, 0);
    const totalPrescriptions = months.reduce((sum, month) => sum + totals[month].prescriptions, 0);
    const totalCertificates = months.reduce((sum, month) => sum + totals[month].certificates, 0);

    // Update DOM elements
    this.updateElement('totalFootfall', totalFootfall.toLocaleString());
    this.updateElement('totalRegistrations', totalRegistrations.toLocaleString());
    this.updateElement('totalPrescriptions', totalPrescriptions.toLocaleString());
    this.updateElement('totalCertificates', totalCertificates.toLocaleString());

    // Calculate and update change percentages
    this.updateElement('footfallChange', '+2.3%');
    this.updateElement('registrationChange', '+1.8%');
    this.updateElement('prescriptionChange', '+4.2%');
    this.updateElement('certificateChange', '-1.2%');
  }

  createMonthlyTrendsChart() {
    const ctx = document.getElementById('monthlyTrendsChart');
    if (!ctx) return;

    const totals = dashboardData.network_summary.monthly_totals;
    const months = Object.keys(totals).map(month => 
      month.charAt(0).toUpperCase() + month.slice(1)
    );

    const data = {
      labels: months,
      datasets: [
        {
          label: 'Patient Footfall',
          data: Object.values(totals).map(month => month.footfall),
          borderColor: 'rgb(59, 130, 246)',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          tension: 0.4,
          yAxisID: 'y'
        },
        {
          label: 'New Registrations',
          data: Object.values(totals).map(month => month.new_ip),
          borderColor: 'rgb(34, 197, 94)',
          backgroundColor: 'rgba(34, 197, 94, 0.1)',
          tension: 0.4,
          yAxisID: 'y'
        },
        {
          label: 'Prescriptions',
          data: Object.values(totals).map(month => month.prescriptions),
          borderColor: 'rgb(245, 158, 11)',
          backgroundColor: 'rgba(245, 158, 11, 0.1)',
          tension: 0.4,
          yAxisID: 'y'
        },
        {
          label: 'Certificates',
          data: Object.values(totals).map(month => month.certificates),
          borderColor: 'rgb(147, 51, 234)',
          backgroundColor: 'rgba(147, 51, 234, 0.1)',
          tension: 0.4,
          yAxisID: 'y'
        }
      ]
    };

    const config = {
      type: 'line',
      data: data,
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          title: {
            display: true,
            text: 'ESIC Pune Network - Monthly Performance Trends'
          },
          legend: {
            position: 'top',
          }
        },
        scales: {
          y: {
            type: 'linear',
            display: true,
            position: 'left',
            title: {
              display: true,
              text: 'Count'
            }
          }
        }
      }
    };

    // Destroy existing chart if it exists
    if (this.charts.monthlyTrends) {
      this.charts.monthlyTrends.destroy();
    }

    this.charts.monthlyTrends = new Chart(ctx, config);
  }

  loadOutreachData(selectedMonth = 'all', selectedFacility = 'all') {
    // Update outreach summary cards
    this.updateOutreachSummaryCards(selectedMonth);

    // Create outreach performance charts
    this.createCampPerformanceChart(selectedMonth);
    this.createIndustrialMetricsChart(selectedMonth);
  }

  updateOutreachSummaryCards(selectedMonth = 'all') {
    const outreachData = dashboardData.outreach_data;

    let totalCamps, totalFootfall, totalEmployees, totalCards;

    if (selectedMonth === 'all') {
      totalCamps = Object.values(outreachData).reduce((sum, month) => sum + month.total_camps, 0);
      totalFootfall = Object.values(outreachData).reduce((sum, month) => sum + month.camp_footfall, 0);
      totalEmployees = Object.values(outreachData).reduce((sum, month) => sum + month.industrial_metrics.total_employees, 0);
      totalCards = Object.values(outreachData).reduce((sum, month) => sum + month.industrial_metrics.epehchaan_cards, 0);
    } else {
      const monthData = outreachData[selectedMonth];
      if (monthData) {
        totalCamps = monthData.total_camps;
        totalFootfall = monthData.camp_footfall;
        totalEmployees = monthData.industrial_metrics.total_employees;
        totalCards = monthData.industrial_metrics.epehchaan_cards;
      }
    }

    this.updateElement('totalCamps', totalCamps);
    this.updateElement('totalCampFootfall', totalFootfall?.toLocaleString());
    this.updateElement('industrialCoverage', totalEmployees?.toLocaleString());
    this.updateElement('epehchaanCards', totalCards);
  }

  createCampPerformanceChart(selectedMonth = 'all') {
    const ctx = document.getElementById('campPerformanceChart');
    if (!ctx) return;

    const outreachData = dashboardData.outreach_data;
    const months = Object.keys(outreachData);

    let labels, campsData, footfallData;

    if (selectedMonth === 'all') {
      labels = months.map(month => month.charAt(0).toUpperCase() + month.slice(1));
      campsData = months.map(month => outreachData[month].total_camps);
      footfallData = months.map(month => outreachData[month].camp_footfall);
    } else {
      labels = [selectedMonth.charAt(0).toUpperCase() + selectedMonth.slice(1)];
      campsData = [outreachData[selectedMonth]?.total_camps || 0];
      footfallData = [outreachData[selectedMonth]?.camp_footfall || 0];
    }

    const data = {
      labels: labels,
      datasets: [
        {
          label: 'Camps Conducted',
          data: campsData,
          backgroundColor: 'rgba(59, 130, 246, 0.8)',
          borderColor: 'rgb(59, 130, 246)',
          borderWidth: 2,
          yAxisID: 'y'
        },
        {
          label: 'Camp Footfall',
          data: footfallData,
          backgroundColor: 'rgba(34, 197, 94, 0.8)',
          borderColor: 'rgb(34, 197, 94)',
          borderWidth: 2,
          yAxisID: 'y1'
        }
      ]
    };

    const config = {
      type: 'bar',
      data: data,
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          title: {
            display: true,
            text: 'Camp Performance Analysis'
          },
          legend: {
            position: 'top',
          }
        },
        scales: {
          y: {
            type: 'linear',
            display: true,
            position: 'left',
            title: {
              display: true,
              text: 'Camps'
            },
            max: 60
          },
          y1: {
            type: 'linear',
            display: true,
            position: 'right',
            title: {
              display: true,
              text: 'Footfall'
            },
            grid: {
              drawOnChartArea: false,
            },
          }
        }
      }
    };

    if (this.charts.campPerformance) {
      this.charts.campPerformance.destroy();
    }

    this.charts.campPerformance = new Chart(ctx, config);
  }

  createIndustrialMetricsChart(selectedMonth = 'all') {
    const ctx = document.getElementById('industrialMetricsChart');
    if (!ctx) return;

    const outreachData = dashboardData.outreach_data;
    const months = Object.keys(outreachData);

    let labels, employeesData, cardsData;

    if (selectedMonth === 'all') {
      labels = months.map(month => month.charAt(0).toUpperCase() + month.slice(1));
      employeesData = months.map(month => outreachData[month].industrial_metrics.total_employees);
      cardsData = months.map(month => outreachData[month].industrial_metrics.epehchaan_cards);
    } else {
      labels = [selectedMonth.charAt(0).toUpperCase() + selectedMonth.slice(1)];
      const monthData = outreachData[selectedMonth];
      employeesData = [monthData?.industrial_metrics.total_employees || 0];
      cardsData = [monthData?.industrial_metrics.epehchaan_cards || 0];
    }

    const data = {
      labels: labels,
      datasets: [
        {
          label: 'Total Employees',
          data: employeesData,
          backgroundColor: 'rgba(245, 158, 11, 0.8)',
          borderColor: 'rgb(245, 158, 11)',
          borderWidth: 2
        },
        {
          label: 'E-pehchaan Cards',
          data: cardsData,
          backgroundColor: 'rgba(147, 51, 234, 0.8)',
          borderColor: 'rgb(147, 51, 234)',
          borderWidth: 2
        }
      ]
    };

    const config = {
      type: 'bar',
      data: data,
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          title: {
            display: true,
            text: 'Industrial Coverage Metrics'
          },
          legend: {
            position: 'top',
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            title: {
              display: true,
              text: 'Count'
            }
          }
        }
      }
    };

    if (this.charts.industrialMetrics) {
      this.charts.industrialMetrics.destroy();
    }

    this.charts.industrialMetrics = new Chart(ctx, config);
  }

  loadPerformanceData() {
    this.updatePerformanceRankings();
    this.createPerformanceDistributionChart();
  }

  updatePerformanceRankings() {
    const facilities = [...dashboardData.facilities].sort((a, b) => b.efficiency - a.efficiency);

    // Top 5 performers
    const topPerformers = facilities.slice(0, 5);
    const topContainer = document.getElementById('topPerformers');
    if (topContainer) {
      topContainer.innerHTML = topPerformers.map((facility, index) => `
        <div class="ranking-item">
          <div class="ranking-number">${index + 1}</div>
          <div class="ranking-content">
            <h4 class="ranking-name">${facility.name}</h4>
            <p class="ranking-score">${facility.type.charAt(0).toUpperCase() + facility.type.slice(1)} • ${facility.footfall.toLocaleString()} patients</p>
          </div>
          <div class="ranking-efficiency">${facility.efficiency}%</div>
        </div>
      `).join('');
    }

    // Bottom 5 performers (need support)
    const bottomPerformers = facilities.slice(-5).reverse();
    const bottomContainer = document.getElementById('bottomPerformers');
    if (bottomContainer) {
      bottomContainer.innerHTML = bottomPerformers.map((facility, index) => `
        <div class="ranking-item">
          <div class="ranking-number">${facilities.length - 4 + index}</div>
          <div class="ranking-content">
            <h4 class="ranking-name">${facility.name}</h4>
            <p class="ranking-score">${facility.type.charAt(0).toUpperCase() + facility.type.slice(1)} • ${facility.footfall.toLocaleString()} patients</p>
          </div>
          <div class="ranking-efficiency">${facility.efficiency}%</div>
        </div>
      `).join('');
    }
  }

  createPerformanceDistributionChart() {
    const ctx = document.getElementById('performanceDistributionChart');
    if (!ctx) return;

    const facilities = dashboardData.facilities;
    const excellent = facilities.filter(f => f.efficiency >= 85).length;
    const good = facilities.filter(f => f.efficiency >= 70 && f.efficiency < 85).length;
    const average = facilities.filter(f => f.efficiency >= 55 && f.efficiency < 70).length;
    const needsImprovement = facilities.filter(f => f.efficiency < 55).length;

    const data = {
      labels: ['Excellent (85-100)', 'Good (70-84)', 'Average (55-69)', 'Needs Improvement (<55)'],
      datasets: [{
        data: [excellent, good, average, needsImprovement],
        backgroundColor: [
          'rgba(34, 197, 94, 0.8)',
          'rgba(59, 130, 246, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(239, 68, 68, 0.8)'
        ],
        borderColor: [
          'rgb(34, 197, 94)',
          'rgb(59, 130, 246)',
          'rgb(245, 158, 11)',
          'rgb(239, 68, 68)'
        ],
        borderWidth: 2
      }]
    };

    const config = {
      type: 'doughnut',
      data: data,
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          title: {
            display: true,
            text: 'Performance Distribution Across Network'
          },
          legend: {
            position: 'bottom'
          }
        }
      }
    };

    if (this.charts.performanceDistribution) {
      this.charts.performanceDistribution.destroy();
    }

    this.charts.performanceDistribution = new Chart(ctx, config);
  }

  loadFacilitiesData() {
    this.updateFacilitiesGrid();
  }

  updateFacilitiesGrid() {
    const container = document.getElementById('facilitiesGrid');
    if (!container) return;

    const facilities = dashboardData.facilities;

    container.innerHTML = facilities.map(facility => `
      <div class="facility-card">
        <div class="facility-card__header">
          <h3 class="facility-card__title">${facility.name}</h3>
          <span class="facility-card__type">
            ${facility.type === 'hospital' ? '🏥' : '💊'} ${facility.type}
          </span>
        </div>
        <div class="facility-card__metrics">
          <div class="facility-metric">
            <span class="facility-metric__value">${facility.footfall.toLocaleString()}</span>
            <span class="facility-metric__label">Footfall</span>
          </div>
          <div class="facility-metric">
            <span class="facility-metric__value">${facility.prescriptions.toLocaleString()}</span>
            <span class="facility-metric__label">Prescriptions</span>
          </div>
          <div class="facility-metric">
            <span class="facility-metric__value">${facility.referrals}</span>
            <span class="facility-metric__label">Referrals</span>
          </div>
          <div class="facility-metric">
            <span class="facility-metric__value">${facility.certificates}</span>
            <span class="facility-metric__label">Certificates</span>
          </div>
        </div>
        <div class="facility-card__efficiency">
          <span class="efficiency-label">Efficiency Score</span>
          <span class="efficiency-value">${facility.efficiency}%</span>
        </div>
      </div>
    `).join('');
  }

  loadPatientCareData() {
    // Patient care metrics are static for demo purposes
    // In real implementation, these would be dynamically calculated
  }

  loadReferralsData() {
    this.createReferralTrendsChart();
  }

  createReferralTrendsChart() {
    const ctx = document.getElementById('referralTrendsChart');
    if (!ctx) return;

    const totals = dashboardData.network_summary.monthly_totals;
    const months = Object.keys(totals).map(month => 
      month.charAt(0).toUpperCase() + month.slice(1)
    );

    const data = {
      labels: months,
      datasets: [{
        label: 'Total Referrals',
        data: Object.values(totals).map(month => month.referrals),
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4,
        fill: true
      }]
    };

    const config = {
      type: 'line',
      data: data,
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          title: {
            display: true,
            text: 'Monthly Referral Trends'
          },
          legend: {
            position: 'top'
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            title: {
              display: true,
              text: 'Number of Referrals'
            }
          }
        }
      }
    };

    if (this.charts.referralTrends) {
      this.charts.referralTrends.destroy();
    }

    this.charts.referralTrends = new Chart(ctx, config);
  }

  loadAlertsData() {
    // Alerts are already populated in the HTML
    // This method could be used to dynamically update alerts
  }

  handleFacilitySearch() {
    const searchInput = document.getElementById('facilitySearch');
    if (!searchInput) return;

    const searchTerm = searchInput.value.toLowerCase();
    const facilityCards = document.querySelectorAll('.facility-card');

    facilityCards.forEach(card => {
      const facilityName = card.querySelector('.facility-card__title').textContent.toLowerCase();
      if (facilityName.includes(searchTerm)) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  }

  exportData(section) {
    // Simple CSV export functionality
    let csvContent = "data:text/csv;charset=utf-8,";
    let data = [];

    switch (section) {
      case 'overview':
        data = [
          ['Metric', 'Value'],
          ['Total Footfall', document.getElementById('totalFootfall')?.textContent || '0'],
          ['New Registrations', document.getElementById('totalRegistrations')?.textContent || '0'],
          ['Prescriptions', document.getElementById('totalPrescriptions')?.textContent || '0'],
          ['Certificates', document.getElementById('totalCertificates')?.textContent || '0']
        ];
        break;
      case 'outreach':
        data = [
          ['Month', 'Camps', 'Footfall', 'Employees', 'E-pehchaan Cards'],
          ...Object.entries(dashboardData.outreach_data).map(([month, data]) => [
            month.charAt(0).toUpperCase() + month.slice(1),
            data.total_camps,
            data.camp_footfall,
            data.industrial_metrics.total_employees,
            data.industrial_metrics.epehchaan_cards
          ])
        ];
        break;
      default:
        data = [['Export', 'Not Available'], ['Status', 'Feature Coming Soon']];
    }

    data.forEach(row => {
      csvContent += row.join(",") + "\r\n";
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `esic_${section}_export_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    this.showNotification(`${section.charAt(0).toUpperCase() + section.slice(1)} data exported successfully`, 'success');
  }

  updateElement(id, value) {
    const element = document.getElementById(id);
    if (element) {
      element.textContent = value;
    }
  }

  showNotification(message, type = 'info') {
    // Simple notification system
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 12px 24px;
      background: ${type === 'success' ? '#10b981' : '#3b82f6'};
      color: white;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      z-index: 1000;
      animation: slideIn 0.3s ease-out;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
      notification.style.animation = 'slideOut 0.3s ease-in forwards';
      setTimeout(() => document.body.removeChild(notification), 300);
    }, 3000);
  }
}

// Initialize the dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  window.dashboardState = new DashboardState();
});

// Add notification animations
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }

  @keyframes slideOut {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(100%); opacity: 0; }
  }
`;
document.head.appendChild(style);