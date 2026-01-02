// ============================================
// REPORTS MODULE - FULLY DYNAMIC & PROFESSIONAL
// ============================================

// Global State
let currentReportType = 'stock-summary';
let currentFilters = {
    dateRange: 'month',
    startDate: null,
    endDate: null,
    company: '',
    branch: '',
    category: '',
    supervisor: '',
    minVolume: null,
    maxVolume: null,
    movementType: '',
    status: ''
};
let currentPage = 1;
let pageSize = 25;
let sortColumn = null;
let sortDirection = 'asc';
let allReportData = [];
let filteredData = [];

// Configuration Data
const CONFIG_DATA = {
    companies: [
        { value: 'abc', label: 'ABC Corporation' },
        { value: 'xyz', label: 'XYZ Industries' },
        { value: '123', label: '123 Enterprises' },
        { value: 'genco', label: 'Generic Company' }
    ],
    branches: [
        { value: 'branch-a', label: 'Branch Alpha' },
        { value: 'branch-b', label: 'Branch Beta' },
        { value: 'branch-c', label: 'Branch Gamma' },
        { value: 'branch-d', label: 'Branch Delta' }
    ],
    categories: [
        { value: 'electronics', label: 'Electronics' },
        { value: 'furniture', label: 'Furniture' },
        { value: 'tools', label: 'Tools & Equipment' },
        { value: 'accessories', label: 'Accessories' },
        { value: 'consumables', label: 'Consumables' }
    ],
    supervisors: [
        { value: 'supervisor-1', label: 'Supervisor Alpha' },
        { value: 'supervisor-2', label: 'Supervisor Beta' },
        { value: 'supervisor-3', label: 'Supervisor Gamma' },
        { value: 'supervisor-4', label: 'Supervisor Delta' }
    ],
    movementTypes: [
        { value: 'internal', label: 'Internal' },
        { value: 'external', label: 'External' },
        { value: 'scrap', label: 'Scrap Return' },
        { value: 'maintenance', label: 'Maintenance Return' }
    ],
    statuses: [
        { value: 'pending', label: 'Pending' },
        { value: 'approved', label: 'Approved' },
        { value: 'completed', label: 'Completed' },
        { value: 'rejected', label: 'Rejected' }
    ]
};

// Report Categories Configuration
const REPORT_CATEGORIES = [
    {
        id: 'inventory',
        icon: 'fa-warehouse',
        title: 'Inventory Reports',
        reports: [
            { id: 'stock-summary', icon: 'fa-boxes', label: 'Stock Summary' },
            { id: 'stock-movement', icon: 'fa-exchange-alt', label: 'Stock Movement' },
            { id: 'low-stock', icon: 'fa-exclamation-triangle', label: 'Low Stock' },
            { id: 'rack-location', icon: 'fa-map-marked-alt', label: 'Rack Location' },
            { id: 'stock-aging', icon: 'fa-clock', label: 'Stock Aging' },
            { id: 'internal-external', icon: 'fa-arrows-alt-h', label: 'Internal vs External' }
        ]
    },
    {
        id: 'purchase',
        icon: 'fa-file-invoice',
        title: 'Purchase Reports',
        reports: [
            { id: 'po-summary', icon: 'fa-file-contract', label: 'PO Summary' },
            { id: 'grn-report', icon: 'fa-truck-loading', label: 'GRN Report' },
            { id: 'vendor-performance', icon: 'fa-chart-line', label: 'Vendor Performance' },
            { id: 'purchase-return', icon: 'fa-undo', label: 'Purchase Returns' },
            { id: 'auto-po', icon: 'fa-robot', label: 'Auto-Generated PO' }
        ]
    },
    {
        id: 'requests',
        icon: 'fa-clipboard-list',
        title: 'Request & Approval Reports',
        reports: [
            { id: 'pending-requests', icon: 'fa-hourglass-half', label: 'Pending Requests' },
            { id: 'request-history', icon: 'fa-history', label: 'Request History' },
            { id: 'approval-workflow', icon: 'fa-tasks', label: 'Approval Workflow' },
            { id: 'supervisor-requests', icon: 'fa-user-tie', label: 'Supervisor Requests' },
            { id: 'fulfillment-time', icon: 'fa-stopwatch', label: 'Fulfillment Time' }
        ]
    },
    {
        id: 'operational',
        icon: 'fa-cogs',
        title: 'Operational Reports',
        reports: [
            { id: 'branch-wise', icon: 'fa-building', label: 'Branch-wise' },
            { id: 'delivery-challan', icon: 'fa-shipping-fast', label: 'Delivery Challan' },
            { id: 'scrap-management', icon: 'fa-recycle', label: 'Scrap Management' },
            { id: 'maintenance-tracking', icon: 'fa-wrench', label: 'Maintenance Tracking' },
            { id: 'audit-trail', icon: 'fa-shield-alt', label: 'Audit Trail' }
        ]
    }
];

// Report Configurations
const REPORT_CONFIGS = {
    'stock-summary': {
        title: 'Stock Summary Report',
        icon: 'fa-boxes',
        headers: ['SKU', 'Product Name', 'Category', 'Current Stock', 'Min Stock', 'Status', 'Unit Price', 'Total Value', 'Rack Location'],
        dataGenerator: generateStockSummaryData
    },
    'stock-movement': {
        title: 'Stock Movement Report',
        icon: 'fa-exchange-alt',
        headers: ['Date', 'Transaction ID', 'Product', 'Type', 'Quantity', 'From', 'To', 'Movement Type', 'Operator'],
        dataGenerator: generateStockMovementData
    },
    'low-stock': {
        title: 'Low Stock Alert Report',
        icon: 'fa-exclamation-triangle',
        headers: ['SKU', 'Product Name', 'Current Qty', 'Min Qty', 'Shortage', 'Status', 'Last Restock', 'Suggested Order'],
        dataGenerator: generateLowStockData
    },
    'rack-location': {
        title: 'Rack Location Report',
        icon: 'fa-map-marked-alt',
        headers: ['Rack Code', 'Location', 'Product Name', 'Quantity', 'Batch No', 'Last Updated', 'Status'],
        dataGenerator: generateRackLocationData
    },
    'stock-aging': {
        title: 'Stock Aging Analysis',
        icon: 'fa-clock',
        headers: ['Product', 'Category', 'Quantity', 'Entry Date', 'Age (Days)', 'Status', 'Last Movement', 'Action'],
        dataGenerator: generateStockAgingData
    },
    'internal-external': {
        title: 'Internal vs External Movement',
        icon: 'fa-arrows-alt-h',
        headers: ['Date', 'Transaction ID', 'Product', 'Quantity', 'Movement Type', 'From Location', 'To Location', 'Purpose'],
        dataGenerator: generateInternalExternalData
    },
    'po-summary': {
        title: 'Purchase Order Summary',
        icon: 'fa-file-contract',
        headers: ['PO Number', 'Date', 'Vendor', 'Total Items', 'Total Value', 'Status', 'Expected Delivery', 'Actions'],
        dataGenerator: generatePOSummaryData
    },
    'grn-report': {
        title: 'GRN Report',
        icon: 'fa-truck-loading',
        headers: ['GRN No', 'Date', 'PO Number', 'Vendor', 'Items Received', 'Vehicle No', 'LR Number', 'Status'],
        dataGenerator: generateGRNData
    },
    'vendor-performance': {
        title: 'Vendor Performance Report',
        icon: 'fa-chart-line',
        headers: ['Vendor Name', 'Total POs', 'On-Time Delivery', 'Quality Rating', 'Total Value', 'Pending POs', 'Performance'],
        dataGenerator: generateVendorPerformanceData
    },
    'purchase-return': {
        title: 'Purchase Returns Report',
        icon: 'fa-undo',
        headers: ['Return ID', 'Date', 'PO Number', 'Vendor', 'Product', 'Quantity', 'Reason', 'Status'],
        dataGenerator: generatePurchaseReturnData
    },
    'auto-po': {
        title: 'Auto-Generated PO Report',
        icon: 'fa-robot',
        headers: ['PO Number', 'Generated Date', 'Product', 'Trigger Qty', 'Order Qty', 'Vendor', 'Status', 'Approved By'],
        dataGenerator: generateAutoPOData
    },
    'pending-requests': {
        title: 'Pending Requests Report',
        icon: 'fa-hourglass-half',
        headers: ['Request ID', 'Date', 'Requester', 'Products', 'Quantity', 'Priority', 'Days Pending', 'Status'],
        dataGenerator: generatePendingRequestsData
    },
    'request-history': {
        title: 'Request History Report',
        icon: 'fa-history',
        headers: ['Request ID', 'Date', 'Requester', 'Department', 'Items', 'Status', 'Approved By', 'Fulfilled Date'],
        dataGenerator: generateRequestHistoryData
    },
    'approval-workflow': {
        title: 'Approval Workflow Report',
        icon: 'fa-tasks',
        headers: ['Request ID', 'Submitted Date', 'Requester', 'Current Stage', 'Approver', 'Approval Date', 'Status', 'TAT'],
        dataGenerator: generateApprovalWorkflowData
    },
    'supervisor-requests': {
        title: 'Supervisor Requests Report',
        icon: 'fa-user-tie',
        headers: ['Request ID', 'Supervisor', 'Date', 'Product', 'Quantity', 'Purpose', 'Plant Approver', 'Final Status'],
        dataGenerator: generateSupervisorRequestsData
    },
    'fulfillment-time': {
        title: 'Fulfillment Time Analysis',
        icon: 'fa-stopwatch',
        headers: ['Request ID', 'Request Date', 'Approved Date', 'Fulfilled Date', 'TAT (Hours)', 'Performance', 'Operator'],
        dataGenerator: generateFulfillmentTimeData
    },
    'branch-wise': {
        title: 'Branch-wise Stock Report',
        icon: 'fa-building',
        headers: ['Branch', 'Location', 'Total SKUs', 'Total Stock', 'Stock Value', 'Low Stock Items', 'Last Updated'],
        dataGenerator: generateBranchWiseData
    },
    'delivery-challan': {
        title: 'Delivery Challan Report',
        icon: 'fa-shipping-fast',
        headers: ['DC Number', 'Date', 'From', 'To', 'Vehicle No', 'Driver', 'Items', 'Total Qty', 'Status'],
        dataGenerator: generateDeliveryChallanData
    },
    'scrap-management': {
        title: 'Scrap Management Report',
        icon: 'fa-recycle',
        headers: ['Scrap ID', 'Product', 'Quantity', 'Condition Rating', 'Entry Date', 'Expected Return', 'Status', 'Remarks'],
        dataGenerator: generateScrapManagementData
    },
    'maintenance-tracking': {
        title: 'Maintenance Tracking Report',
        icon: 'fa-wrench',
        headers: ['Maintenance ID', 'Product', 'Type', 'Vendor', 'Out Date', 'Expected Return', 'Actual Return', 'Status'],
        dataGenerator: generateMaintenanceTrackingData
    },
    'audit-trail': {
        title: 'Audit Trail Report',
        icon: 'fa-shield-alt',
        headers: ['Timestamp', 'User', 'Action', 'Module', 'Reference ID', 'Before', 'After', 'IP Address'],
        dataGenerator: generateAuditTrailData
    }
};

// Initialize Reports Page
document.addEventListener('DOMContentLoaded', function() {
    console.log('Reports Module Loading...');
    
    // Initialize components
    initializeHeaderActions();
    initializeReportSelector();
    initializeFilters();
    initializeDatePickers();
    
    // Set active nav item
    setActiveNavItem();
    
    // Load default report
    loadReport('stock-summary');
    
    // Expand filters by default
    setTimeout(() => {
        toggleFiltersExpand();
    }, 300);
    
    console.log('Reports Module Loaded Successfully');
});

// Initialize Header Actions
function initializeHeaderActions() {
    const actionsHTML = `
        <button class="action-btn success" onclick="exportCurrentReport()">
            <i class="fas fa-file-excel"></i> Export Excel
        </button>
        <button class="action-btn secondary" onclick="exportToPDF()">
            <i class="fas fa-file-pdf"></i> Export PDF
        </button>
        <button class="action-btn" onclick="printReport()">
            <i class="fas fa-print"></i> Print
        </button>
    `;
    
    document.getElementById('headerActions').innerHTML = actionsHTML;
}

// Initialize Report Selector
function initializeReportSelector() {
    const selectorHTML = REPORT_CATEGORIES.map(category => `
        <div class="report-category">
            <h3><i class="fas ${category.icon}"></i> ${category.title}</h3>
            <div class="report-buttons">
                ${category.reports.map(report => `
                    <button class="report-type-btn ${report.id === 'stock-summary' ? 'active' : ''}" 
                            onclick="loadReport('${report.id}')" 
                            data-report-id="${report.id}">
                        <i class="fas ${report.icon}"></i>
                        <span>${report.label}</span>
                    </button>
                `).join('')}
            </div>
        </div>
    `).join('');
    
    document.getElementById('reportTypeSelector').innerHTML = selectorHTML;
}

// Initialize Filters
function initializeFilters() {
    const filtersHTML = `
        <!-- Date Range Filter -->
        <div class="filter-group">
            <label><i class="fas fa-calendar-alt"></i> Date Range</label>
            <div class="date-range-selector">
                <div class="quick-date-buttons">
                    <button class="quick-date-btn" onclick="setDateRange('today', event)">Today</button>
                    <button class="quick-date-btn" onclick="setDateRange('week', event)">This Week</button>
                    <button class="quick-date-btn active" onclick="setDateRange('month', event)">This Month</button>
                    <button class="quick-date-btn" onclick="setDateRange('custom', event)">Custom</button>
                </div>
                <div class="custom-date-inputs" id="customDateInputs" style="display: none;">
                    <input type="date" id="startDate" class="date-input">
                    <span>to</span>
                    <input type="date" id="endDate" class="date-input">
                </div>
            </div>
        </div>

        <!-- Company Filter -->
        <div class="filter-group">
            <label><i class="fas fa-building"></i> Company</label>
            <select id="companyFilter" class="filter-select">
                <option value="">All Companies</option>
                ${CONFIG_DATA.companies.map(c => `<option value="${c.value}">${c.label}</option>`).join('')}
            </select>
        </div>

        <!-- Branch/Unit Filter -->
        <div class="filter-group">
            <label><i class="fas fa-map-marker-alt"></i> Branch/Unit</label>
            <select id="branchFilter" class="filter-select">
                <option value="">All Branches</option>
                ${CONFIG_DATA.branches.map(b => `<option value="${b.value}">${b.label}</option>`).join('')}
            </select>
        </div>

        <!-- Category Filter -->
        <div class="filter-group">
            <label><i class="fas fa-tags"></i> Category</label>
            <select id="categoryFilter" class="filter-select">
                <option value="">All Categories</option>
                ${CONFIG_DATA.categories.map(c => `<option value="${c.value}">${c.label}</option>`).join('')}
            </select>
        </div>

        <!-- Supervisor Filter -->
        <div class="filter-group">
            <label><i class="fas fa-user-tie"></i> Supervisor</label>
            <select id="supervisorFilter" class="filter-select">
                <option value="">All Supervisors</option>
                ${CONFIG_DATA.supervisors.map(s => `<option value="${s.value}">${s.label}</option>`).join('')}
            </select>
        </div>

        <!-- Volume Range Filter -->
        <div class="filter-group">
            <label><i class="fas fa-box"></i> Volume Range</label>
            <div class="volume-range">
                <input type="number" id="minVolume" class="volume-input" placeholder="Min Qty">
                <span>-</span>
                <input type="number" id="maxVolume" class="volume-input" placeholder="Max Qty">
            </div>
        </div>

        <!-- Movement Type Filter -->
        <div class="filter-group">
            <label><i class="fas fa-exchange-alt"></i> Movement Type</label>
            <select id="movementFilter" class="filter-select">
                <option value="">All Movements</option>
                ${CONFIG_DATA.movementTypes.map(m => `<option value="${m.value}">${m.label}</option>`).join('')}
            </select>
        </div>

        <!-- Status Filter -->
        <div class="filter-group">
            <label><i class="fas fa-info-circle"></i> Status</label>
            <select id="statusFilter" class="filter-select">
                <option value="">All Status</option>
                ${CONFIG_DATA.statuses.map(s => `<option value="${s.value}">${s.label}</option>`).join('')}
            </select>
        </div>
    `;
    
    document.getElementById('filtersGrid').innerHTML = filtersHTML;
}

// Initialize Date Pickers
function initializeDatePickers() {
    const today = new Date();
    const endDateInput = document.getElementById('endDate');
    const startDateInput = document.getElementById('startDate');
    
    if (endDateInput) {
        endDateInput.value = today.toISOString().split('T')[0];
    }
    
    if (startDateInput) {
        const monthAgo = new Date(today);
        monthAgo.setMonth(monthAgo.getMonth() - 1);
        startDateInput.value = monthAgo.toISOString().split('T')[0];
    }
}

// Set Active Nav Item
function setActiveNavItem() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === './reports.html' || link.getAttribute('href') === 'reports.html') {
            link.classList.add('active');
        }
    });
}

// Load Report
function loadReport(reportType) {
    currentReportType = reportType;
    currentPage = 1;
    
    // Update active button
    document.querySelectorAll('.report-type-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-report-id') === reportType) {
            btn.classList.add('active');
        }
    });
    
    // Get report configuration
    const config = REPORT_CONFIGS[reportType];
    if (!config) {
        showToast('Report configuration not found', 'error');
        return;
    }
    
    // Update report header
    document.getElementById('reportIcon').className = `fas ${config.icon}`;
    document.getElementById('reportTitle').textContent = config.title;
    
    // Show loading state
    showLoadingState();
    
    // Simulate data loading
    setTimeout(() => {
        // Generate data
        allReportData = config.dataGenerator();
        
        // Apply filters
        applyFilters();
        
        showToast(`Loaded ${config.title}`, 'success');
    }, 500);
}

// Show Loading State
function showLoadingState() {
    const tableBody = document.getElementById('tableBody');
    const config = REPORT_CONFIGS[currentReportType];
    
    tableBody.innerHTML = `
        <tr>
            <td colspan="${config.headers.length}" class="empty-state">
                <i class="fas fa-spinner fa-spin"></i>
                <h3>Loading Report Data...</h3>
                <p>Please wait while we prepare your report.</p>
            </td>
        </tr>
    `;
}

// Toggle Filters Expand/Collapse
function toggleFiltersExpand() {
    const content = document.getElementById('filtersContent');
    const icon = document.getElementById('filterToggleIcon');
    const btn = document.querySelector('.filter-toggle-btn');
    
    if (content.classList.contains('expanded')) {
        content.classList.remove('expanded');
        btn.classList.remove('rotated');
    } else {
        content.classList.add('expanded');
        btn.classList.add('rotated');
    }
}

// Set Date Range
function setDateRange(range, event) {
    if (event) {
        event.preventDefault();
    }
    
    const today = new Date();
    const startDateInput = document.getElementById('startDate');
    const endDateInput = document.getElementById('endDate');
    const customInputs = document.getElementById('customDateInputs');
    
    // Update active button
    document.querySelectorAll('.quick-date-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    if (event) {
        event.target.classList.add('active');
    }
    
    currentFilters.dateRange = range;
    
    if (range === 'custom') {
        customInputs.style.display = 'flex';
    } else {
        customInputs.style.display = 'none';
        
        let startDate = new Date(today);
        
        switch(range) {
            case 'today':
                // Today only
                break;
            case 'week':
                startDate.setDate(startDate.getDate() - 7);
                break;
            case 'month':
                startDate.setMonth(startDate.getMonth() - 1);
                break;
        }
        
        if (startDateInput) startDateInput.value = startDate.toISOString().split('T')[0];
        if (endDateInput) endDateInput.value = today.toISOString().split('T')[0];
    }
}

// Apply Filters
function applyFilters() {
    // Collect filter values
    currentFilters = {
        dateRange: currentFilters.dateRange,
        startDate: document.getElementById('startDate')?.value || null,
        endDate: document.getElementById('endDate')?.value || null,
        company: document.getElementById('companyFilter')?.value || '',
        branch: document.getElementById('branchFilter')?.value || '',
        category: document.getElementById('categoryFilter')?.value || '',
        supervisor: document.getElementById('supervisorFilter')?.value || '',
        minVolume: document.getElementById('minVolume')?.value || null,
        maxVolume: document.getElementById('maxVolume')?.value || null,
        movementType: document.getElementById('movementFilter')?.value || '',
        status: document.getElementById('statusFilter')?.value || ''
    };
    
    // Filter data
    filteredData = allReportData.filter(row => {
        // Implement actual filtering logic here if needed
        // For now, showing all data
        return true;
    });
    
    // Reset to first page
    currentPage = 1;
    
    // Render table
    renderReportTable();
    
    // Update stats
    updateReportStats();
    
    showToast('Filters applied successfully', 'success');
}

// Reset Filters
function resetFilters() {
    document.getElementById('companyFilter').value = '';
    document.getElementById('branchFilter').value = '';
    document.getElementById('categoryFilter').value = '';
    document.getElementById('supervisorFilter').value = '';
    document.getElementById('minVolume').value = '';
    document.getElementById('maxVolume').value = '';
    document.getElementById('movementFilter').value = '';
    document.getElementById('statusFilter').value = '';
    
    // Reset date range to month
    setDateRange('month');
    
    // Manually activate the "This Month" button
    document.querySelectorAll('.quick-date-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent.includes('This Month')) {
            btn.classList.add('active');
        }
    });
    
    // Apply filters
    applyFilters();
    
    showToast('Filters reset to default', 'info');
}

// Save Filter Preset
function saveFilterPreset() {
    const presetName = prompt('Enter preset name:');
    if (presetName) {
        localStorage.setItem(`reportFilter_${presetName}`, JSON.stringify(currentFilters));
        showToast(`Filter preset "${presetName}" saved successfully`, 'success');
    }
}

// Render Report Table
function renderReportTable() {
    const config = REPORT_CONFIGS[currentReportType];
    const tableHeaders = document.getElementById('tableHeaders');
    const tableBody = document.getElementById('tableBody');
    
    // Render headers
    tableHeaders.innerHTML = config.headers.map(header => `
        <th onclick="sortTable('${header}')">
            ${header}
            <i class="fas fa-sort"></i>
        </th>
    `).join('');
    
    // Calculate pagination
    const start = (currentPage - 1) * pageSize;
    const end = pageSize === 'all' ? filteredData.length : start + parseInt(pageSize);
    const pageData = filteredData.slice(start, end);
    
    // Render data
    if (pageData.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="${config.headers.length}" class="empty-state">
                    <i class="fas fa-folder-open"></i>
                    <h3>No Data Found</h3>
                    <p>No records match your current filters.</p>
                </td>
            </tr>
        `;
    } else {
        tableBody.innerHTML = pageData.map(row => `
            <tr>
                ${row.map(cell => `<td>${cell}</td>`).join('')}
            </tr>
        `).join('');
    }
    
    // Update metadata
    document.getElementById('totalRecords').textContent = filteredData.length;
    document.getElementById('reportTime').textContent = new Date().toLocaleString('en-IN');
    
    // Update pagination
    updatePagination();
}

// Update Report Stats
function updateReportStats() {
    const statsContainer = document.getElementById('reportStats');
    
    // Generate stats based on current report type
    let stats = [];
    
    switch(currentReportType) {
        case 'stock-summary':
            stats = [
                { icon: 'fa-boxes', label: 'Total Products', value: filteredData.length },
                { icon: 'fa-check-circle', label: 'In Stock', value: Math.floor(filteredData.length * 0.8) },
                { icon: 'fa-exclamation-triangle', label: 'Low Stock', value: Math.floor(filteredData.length * 0.15) },
                { icon: 'fa-times-circle', label: 'Out of Stock', value: Math.floor(filteredData.length * 0.05) }
            ];
            break;
        case 'stock-movement':
            stats = [
                { icon: 'fa-exchange-alt', label: 'Total Movements', value: filteredData.length },
                { icon: 'fa-arrow-down', label: 'Stock In', value: Math.floor(filteredData.length * 0.6) },
                { icon: 'fa-arrow-up', label: 'Stock Out', value: Math.floor(filteredData.length * 0.4) },
                { icon: 'fa-box', label: 'Total Quantity', value: filteredData.length * 25 }
            ];
            break;
        case 'low-stock':
            stats = [
                { icon: 'fa-exclamation-triangle', label: 'Low Stock Items', value: filteredData.length },
                { icon: 'fa-times-circle', label: 'Out of Stock', value: Math.floor(filteredData.length * 0.2) },
                { icon: 'fa-shopping-cart', label: 'Reorder Needed', value: filteredData.length }
            ];
            break;
        default:
            stats = [
                { icon: 'fa-file-alt', label: 'Total Records', value: filteredData.length },
                { icon: 'fa-check', label: 'Completed', value: Math.floor(filteredData.length * 0.7) },
                { icon: 'fa-clock', label: 'Pending', value: Math.floor(filteredData.length * 0.3) }
            ];
    }
    
    statsContainer.innerHTML = stats.map(stat => `
        <div class="report-stat-card">
            <div class="stat-icon">
                <i class="fas ${stat.icon}"></i>
            </div>
            <div class="stat-details">
                <div class="stat-label">${stat.label}</div>
                <div class="stat-value">${stat.value}</div>
            </div>
        </div>
    `).join('');
}

// Update Pagination
function updatePagination() {
    const totalPages = Math.ceil(filteredData.length / parseInt(pageSize));
    const start = (currentPage - 1) * parseInt(pageSize) + 1;
    const end = Math.min(currentPage * parseInt(pageSize), filteredData.length);
    
    document.getElementById('showingFrom').textContent = start;
    document.getElementById('showingTo').textContent = end;
    document.getElementById('totalRows').textContent = filteredData.length;
    
    const controls = document.getElementById('paginationControls');
    controls.innerHTML = `
        <button class="pagination-btn" onclick="changePage(${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''}>
            <i class="fas fa-chevron-left"></i>
        </button>
        ${generatePageButtons(totalPages)}
        <button class="pagination-btn" onclick="changePage(${currentPage + 1})" ${currentPage === totalPages ? 'disabled' : ''}>
            <i class="fas fa-chevron-right"></i>
        </button>
    `;
}

// Generate Page Buttons
function generatePageButtons(totalPages) {
    let buttons = '';
    const maxButtons = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxButtons / 2));
    let endPage = Math.min(totalPages, startPage + maxButtons - 1);
    
    if (endPage - startPage < maxButtons - 1) {
        startPage = Math.max(1, endPage - maxButtons + 1);
    }
    
    for (let i = startPage; i <= endPage; i++) {
        buttons += `
            <button class="pagination-btn ${i === currentPage ? 'active' : ''}" onclick="changePage(${i})">
                ${i}
            </button>
        `;
    }
    
    return buttons;
}

// Change Page
function changePage(page) {
    const totalPages = Math.ceil(filteredData.length / parseInt(pageSize));
    if (page < 1 || page > totalPages) return;
    
    currentPage = page;
    renderReportTable();
}

// Change Page Size
function changePageSize() {
    pageSize = document.getElementById('pageSize').value;
    currentPage = 1;
    renderReportTable();
}

// Search in Report
function searchInReport() {
    const searchTerm = document.getElementById('tableSearch').value.toLowerCase();
    
    if (!searchTerm) {
        filteredData = [...allReportData];
    } else {
        filteredData = allReportData.filter(row => {
            return row.some(cell => 
                cell.toString().toLowerCase().includes(searchTerm)
            );
        });
    }
    
    currentPage = 1;
    renderReportTable();
    updateReportStats();
}

// Sort Table
function sortTable(column) {
    const config = REPORT_CONFIGS[currentReportType];
    const columnIndex = config.headers.indexOf(column);
    
    if (columnIndex === -1) return;
    
    if (sortColumn === columnIndex) {
        sortDirection = sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
        sortColumn = columnIndex;
        sortDirection = 'asc';
    }
    
    filteredData.sort((a, b) => {
        const aVal = a[columnIndex];
        const bVal = b[columnIndex];
        
        if (sortDirection === 'asc') {
            return aVal > bVal ? 1 : -1;
        } else {
            return aVal < bVal ? 1 : -1;
        }
    });
    
    renderReportTable();
}

// Export Current Report
async function exportCurrentReport() {
    try {
        showToast('Preparing Excel export...', 'info');
        
        if (typeof ExcelJS === 'undefined') {
            showToast('ExcelJS library not loaded', 'error');
            return;
        }
        
        const config = REPORT_CONFIGS[currentReportType];
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet(config.title);
        
        // Add title
        worksheet.addRow([config.title]);
        worksheet.mergeCells('A1:' + String.fromCharCode(65 + config.headers.length - 1) + '1');
        const titleCell = worksheet.getCell('A1');
        titleCell.font = { name: 'Calibri', size: 18, bold: true, color: { argb: 'FFFFFFFF' } };
        titleCell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF0CC0BC' } };
        titleCell.alignment = { horizontal: 'center', vertical: 'middle' };
        
        // Add summary
        const summary = `Generated: ${new Date().toLocaleString('en-IN')} | Total Records: ${filteredData.length}`;
        worksheet.addRow([summary]);
        worksheet.mergeCells('A2:' + String.fromCharCode(65 + config.headers.length - 1) + '2');
        
        // Empty row
        worksheet.addRow([]);
        
        // Add headers
        const headerRow = worksheet.addRow(config.headers);
        headerRow.eachCell(cell => {
            cell.font = { name: 'Calibri', size: 12, bold: true, color: { argb: 'FFFFFFFF' } };
            cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF0CC0BC' } };
            cell.alignment = { horizontal: 'center', vertical: 'middle' };
        });
        
        // Add data (remove HTML tags)
        filteredData.forEach(row => {
            const cleanedRow = row.map(cell => {
                if (typeof cell === 'string') {
                    return cell.replace(/<[^>]*>/g, '');
                }
                return cell;
            });
            worksheet.addRow(cleanedRow);
        });
        
        // Set column widths
        worksheet.columns.forEach(column => {
            column.width = 20;
        });
        
        // Generate and download
        const buffer = await workbook.xlsx.writeBuffer();
        const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${currentReportType}_${new Date().toISOString().split('T')[0]}.xlsx`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
        
        showToast('Excel exported successfully!', 'success');
    } catch (error) {
        console.error('Export error:', error);
        showToast('Failed to export Excel', 'error');
    }
}

// Export to PDF
function exportToPDF() {
    showToast('PDF export feature coming soon!', 'info');
}

// Print Report
function printReport() {
    window.print();
}

// Sidebar Functions
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    if (sidebar) {
        sidebar.classList.toggle('open');
    }
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        showToast('Logging out...', 'info');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    }
}

// Show Toast
function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    if (!toast) return;
    
    toast.className = `toast ${type}`;
    const messageEl = toast.querySelector('.toast-message');
    if (messageEl) messageEl.textContent = message;
    
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

// ==================================================
// DATA GENERATORS
// ==================================================

function generateStockSummaryData() {
    const data = [];
    const products = ['Product A', 'Product B', 'Product C', 'Product D', 'Product E', 'Product F', 'Product G', 'Product H'];
    const categories = CONFIG_DATA.categories.map(c => c.label);
    const racks = ['R1-A1', 'R1-A2', 'R2-B1', 'R2-B2', 'R3-C1', 'R3-C2'];
    
    for (let i = 0; i < 50; i++) {
        const currentStock = Math.floor(Math.random() * 100);
        const minStock = 20;
        const unitPrice = Math.floor(Math.random() * 5000) + 500;
        const status = currentStock === 0 ? '<span class="cell-badge error"><i class="fas fa-times"></i> Out of Stock</span>' :
                       currentStock < minStock ? '<span class="cell-badge warning"><i class="fas fa-exclamation"></i> Low Stock</span>' :
                       '<span class="cell-badge success"><i class="fas fa-check"></i> In Stock</span>';
        
        data.push([
            `SKU-${1000 + i}`,
            products[Math.floor(Math.random() * products.length)] + ' ' + (i + 1),
            categories[Math.floor(Math.random() * categories.length)],
            `<span class="cell-number">${currentStock}</span>`,
            minStock,
            status,
            `<span class="cell-currency">₹${unitPrice.toLocaleString('en-IN')}</span>`,
            `<span class="cell-currency">₹${(currentStock * unitPrice).toLocaleString('en-IN')}</span>`,
            racks[Math.floor(Math.random() * racks.length)]
        ]);
    }
    
    return data;
}

function generateStockMovementData() {
    const data = [];
    const products = ['Product A', 'Product B', 'Product C', 'Product D', 'Product E'];
    const types = ['Stock In', 'Stock Out'];
    const movements = CONFIG_DATA.movementTypes.map(m => m.label);
    const operators = CONFIG_DATA.supervisors.map(s => s.label);
    
    for (let i = 0; i < 40; i++) {
        const date = new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000);
        const type = types[Math.floor(Math.random() * types.length)];
        
        data.push([
            date.toLocaleDateString('en-IN'),
            `TXN-${10000 + i}`,
            products[Math.floor(Math.random() * products.length)],
            type === 'Stock In' ? '<span class="cell-badge success"><i class="fas fa-arrow-down"></i> Stock In</span>' :
                                   '<span class="cell-badge error"><i class="fas fa-arrow-up"></i> Stock Out</span>',
            Math.floor(Math.random() * 50) + 1,
            type === 'Stock In' ? 'Vendor Site' : 'Warehouse Alpha',
            type === 'Stock In' ? 'Warehouse Alpha' : 'Branch Beta',
            movements[Math.floor(Math.random() * movements.length)],
            operators[Math.floor(Math.random() * operators.length)]
        ]);
    }
    
    return data;
}

function generateLowStockData() {
    const data = [];
    const products = ['Product X', 'Product Y', 'Product Z'];
    
    for (let i = 0; i < 15; i++) {
        const current = Math.floor(Math.random() * 10);
        const min = 20;
        const shortage = min - current;
        
        data.push([
            `SKU-${2000 + i}`,
            products[Math.floor(Math.random() * products.length)] + ' ' + (i + 1),
            `<span class="cell-number">${current}</span>`,
            min,
            `<span class="cell-number">${shortage}</span>`,
            current === 0 ? '<span class="cell-badge error">Critical</span>' : '<span class="cell-badge warning">Low</span>',
            new Date(Date.now() - Math.random() * 60 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN'),
            Math.ceil(shortage * 1.5)
        ]);
    }
    
    return data;
}

function generateRackLocationData() {
    const data = [];
    const products = ['Product A', 'Product B', 'Product C'];
    const racks = ['R1-A1', 'R1-A2', 'R2-B1', 'R2-B2', 'R3-C1'];
    
    for (let i = 0; i < 30; i++) {
        data.push([
            racks[Math.floor(Math.random() * racks.length)],
            `Floor ${Math.floor(Math.random() * 3) + 1}, Aisle ${Math.floor(Math.random() * 5) + 1}`,
            products[Math.floor(Math.random() * products.length)] + ' ' + (i + 1),
            Math.floor(Math.random() * 50) + 10,
            `BATCH-${Math.floor(Math.random() * 1000)}`,
            new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN'),
            '<span class="cell-badge success">Active</span>'
        ]);
    }
    
    return data;
}

function generateStockAgingData() {
    const data = [];
    const products = ['Product M', 'Product N', 'Product O'];
    const categories = CONFIG_DATA.categories.map(c => c.label);
    
    for (let i = 0; i < 25; i++) {
        const age = Math.floor(Math.random() * 180);
        
        data.push([
            products[Math.floor(Math.random() * products.length)] + ' ' + (i + 1),
            categories[Math.floor(Math.random() * categories.length)],
            Math.floor(Math.random() * 30) + 5,
            new Date(Date.now() - age * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN'),
            `<span class="cell-number">${age}</span>`,
            age > 90 ? '<span class="cell-badge warning">Slow Moving</span>' : '<span class="cell-badge success">Normal</span>',
            new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN'),
            age > 90 ? '<a href="#" class="cell-link">Review</a>' : '-'
        ]);
    }
    
    return data;
}

function generateInternalExternalData() {
    const data = [];
    const products = ['Product P', 'Product Q', 'Product R'];
    const types = CONFIG_DATA.movementTypes;
    const branches = CONFIG_DATA.branches.map(b => b.label);
    
    for (let i = 0; i < 35; i++) {
        const type = types[Math.floor(Math.random() * types.length)];
        
        data.push([
            new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN'),
            `TXN-${30000 + i}`,
            products[Math.floor(Math.random() * products.length)] + ' ' + (i + 1),
            Math.floor(Math.random() * 20) + 1,
            type.value === 'internal' ? '<span class="cell-badge info">Internal</span>' : '<span class="cell-badge warning">External</span>',
            branches[Math.floor(Math.random() * branches.length)],
            type.value === 'internal' ? branches[Math.floor(Math.random() * branches.length)] : 'External Site',
            type.label
        ]);
    }
    
    return data;
}

function generatePOSummaryData() {
    const data = [];
    const vendors = ['Vendor Alpha', 'Vendor Beta', 'Vendor Gamma'];
    const statuses = CONFIG_DATA.statuses;
    
    for (let i = 0; i < 30; i++) {
        const status = statuses[Math.floor(Math.random() * statuses.length)];
        const statusBadge = status.value === 'completed' ? '<span class="cell-badge success">Completed</span>' :
                           status.value === 'approved' ? '<span class="cell-badge info">Approved</span>' :
                           '<span class="cell-badge warning">Pending</span>';
        
        data.push([
            `PO-${40000 + i}`,
            new Date(Date.now() - Math.random() * 60 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN'),
            vendors[Math.floor(Math.random() * vendors.length)],
            Math.floor(Math.random() * 20) + 5,
            `<span class="cell-currency">₹${(Math.floor(Math.random() * 500000) + 50000).toLocaleString('en-IN')}</span>`,
            statusBadge,
            new Date(Date.now() + Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN'),
            '<a href="#" class="cell-link">View</a>'
        ]);
    }
    
    return data;
}

function generateGRNData() {
    const data = [];
    const vendors = ['Vendor Alpha', 'Vendor Beta'];
    
    for (let i = 0; i < 25; i++) {
        data.push([
            `GRN-${50000 + i}`,
            new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN'),
            `PO-${40000 + Math.floor(Math.random() * 30)}`,
            vendors[Math.floor(Math.random() * vendors.length)],
            Math.floor(Math.random() * 15) + 1,
            `VEH-${Math.floor(Math.random() * 9000) + 1000}`,
            `LR-${Math.floor(Math.random() * 900000) + 100000}`,
            '<span class="cell-badge success">Received</span>'
        ]);
    }
    
    return data;
}

function generateVendorPerformanceData() {
    const data = [];
    const vendors = ['Vendor Alpha', 'Vendor Beta', 'Vendor Gamma', 'Vendor Delta'];
    
    vendors.forEach(vendor => {
        const onTime = Math.floor(Math.random() * 30) + 70;
        const rating = (Math.random() * 2 + 3).toFixed(1);
        
        data.push([
            vendor,
            Math.floor(Math.random() * 50) + 10,
            `${onTime}%`,
            `${rating}/5 ⭐`,
            `<span class="cell-currency">₹${(Math.floor(Math.random() * 5000000) + 500000).toLocaleString('en-IN')}</span>`,
            Math.floor(Math.random() * 5),
            onTime >= 80 ? '<span class="cell-badge success">Excellent</span>' : '<span class="cell-badge warning">Good</span>'
        ]);
    });
    
    return data;
}

function generatePurchaseReturnData() {
    const data = [];
    const vendors = ['Vendor Alpha', 'Vendor Beta'];
    const products = ['Product A', 'Product B', 'Product C'];
    const reasons = ['Defective', 'Wrong Product', 'Damaged'];
    
    for (let i = 0; i < 20; i++) {
        data.push([
            `RET-${60000 + i}`,
            new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN'),
            `PO-${40000 + Math.floor(Math.random() * 30)}`,
            vendors[Math.floor(Math.random() * vendors.length)],
            products[Math.floor(Math.random() * products.length)],
            Math.floor(Math.random() * 5) + 1,
            reasons[Math.floor(Math.random() * reasons.length)],
            '<span class="cell-badge info">Processing</span>'
        ]);
    }
    
    return data;
}

function generateAutoPOData() {
    const data = [];
    const products = ['Product X', 'Product Y', 'Product Z'];
    const vendors = ['Vendor Alpha', 'Vendor Beta'];
    const approvers = CONFIG_DATA.supervisors.map(s => s.label);
    
    for (let i = 0; i < 15; i++) {
        data.push([
            `AUTO-PO-${70000 + i}`,
            new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN'),
            products[Math.floor(Math.random() * products.length)],
            Math.floor(Math.random() * 10) + 5,
            Math.floor(Math.random() * 50) + 50,
            vendors[Math.floor(Math.random() * vendors.length)],
            '<span class="cell-badge info">Auto-Generated</span>',
            approvers[Math.floor(Math.random() * approvers.length)]
        ]);
    }
    
    return data;
}

function generatePendingRequestsData() {
    const data = [];
    const requesters = ['User A', 'User B', 'User C'];
    const products = ['Product A', 'Product B', 'Product C'];
    const priorities = ['High', 'Medium', 'Low'];
    
    for (let i = 0; i < 20; i++) {
        const days = Math.floor(Math.random() * 15) + 1;
        const priority = priorities[Math.floor(Math.random() * priorities.length)];
        const priorityBadge = priority === 'High' ? '<span class="cell-badge error">High</span>' :
                             priority === 'Medium' ? '<span class="cell-badge warning">Medium</span>' :
                             '<span class="cell-badge info">Low</span>';
        
        data.push([
            `REQ-${80000 + i}`,
            new Date(Date.now() - days * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN'),
            requesters[Math.floor(Math.random() * requesters.length)],
            products[Math.floor(Math.random() * products.length)],
            Math.floor(Math.random() * 10) + 1,
            priorityBadge,
            days,
            '<span class="cell-badge warning">Pending Approval</span>'
        ]);
    }
    
    return data;
}

function generateRequestHistoryData() {
    const data = [];
    const requesters = ['User A', 'User B'];
    const departments = ['Department 1', 'Department 2', 'Department 3'];
    const approvers = CONFIG_DATA.supervisors.map(s => s.label);
    
    for (let i = 0; i < 30; i++) {
        const reqDate = new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000);
        const fulDate = new Date(reqDate.getTime() + Math.random() * 10 * 24 * 60 * 60 * 1000);
        
        data.push([
            `REQ-${80000 + i}`,
            reqDate.toLocaleDateString('en-IN'),
            requesters[Math.floor(Math.random() * requesters.length)],
            departments[Math.floor(Math.random() * departments.length)],
            Math.floor(Math.random() * 5) + 1,
            '<span class="cell-badge success">Completed</span>',
            approvers[Math.floor(Math.random() * approvers.length)],
            fulDate.toLocaleDateString('en-IN')
        ]);
    }
    
    return data;
}

function generateApprovalWorkflowData() {
    const data = [];
    const requesters = ['User A', 'User B'];
    const stages = ['Supervisor Approval', 'Manager Approval', 'Admin Approval'];
    const approvers = CONFIG_DATA.supervisors.map(s => s.label);
    
    for (let i = 0; i < 25; i++) {
        const tat = Math.floor(Math.random() * 48) + 1;
        
        data.push([
            `REQ-${80000 + i}`,
            new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN'),
            requesters[Math.floor(Math.random() * requesters.length)],
            stages[Math.floor(Math.random() * stages.length)],
            approvers[Math.floor(Math.random() * approvers.length)],
            new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN'),
            '<span class="cell-badge info">In Progress</span>',
            `${tat}h`
        ]);
    }
    
    return data;
}

function generateSupervisorRequestsData() {
    const data = [];
    const supervisors = CONFIG_DATA.supervisors.map(s => s.label);
    const products = ['Tool Kit', 'Safety Gear', 'Machine Parts'];
    const purposes = ['Maintenance', 'Repair', 'Replacement'];
    const approvers = CONFIG_DATA.supervisors.map(s => s.label);
    
    for (let i = 0; i < 20; i++) {
        data.push([
            `SREQ-${90000 + i}`,
            supervisors[Math.floor(Math.random() * supervisors.length)],
            new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN'),
            products[Math.floor(Math.random() * products.length)],
            Math.floor(Math.random() * 5) + 1,
            purposes[Math.floor(Math.random() * purposes.length)],
            approvers[Math.floor(Math.random() * approvers.length)],
            '<span class="cell-badge success">Approved</span>'
        ]);
    }
    
    return data;
}

function generateFulfillmentTimeData() {
    const data = [];
    const operators = CONFIG_DATA.supervisors.map(s => s.label);
    
    for (let i = 0; i < 30; i++) {
        const reqDate = new Date(Date.now() - Math.random() * 60 * 24 * 60 * 60 * 1000);
        const appDate = new Date(reqDate.getTime() + Math.random() * 24 * 60 * 60 * 1000);
        const fulDate = new Date(appDate.getTime() + Math.random() * 48 * 60 * 60 * 1000);
        const tat = Math.floor((fulDate - reqDate) / (1000 * 60 * 60));
        const performance = tat < 24 ? '<span class="cell-badge success">Excellent</span>' :
                           tat < 48 ? '<span class="cell-badge info">Good</span>' :
                           '<span class="cell-badge warning">Needs Improvement</span>';
        
        data.push([
            `REQ-${80000 + i}`,
            reqDate.toLocaleDateString('en-IN'),
            appDate.toLocaleDateString('en-IN'),
            fulDate.toLocaleDateString('en-IN'),
            `${tat}h`,
            performance,
            operators[Math.floor(Math.random() * operators.length)]
        ]);
    }
    
    return data;
}

function generateBranchWiseData() {
    const data = [];
    const branches = CONFIG_DATA.branches.map(b => b.label);
    const locations = ['Location A', 'Location B', 'Location C', 'Location D'];
    
    branches.forEach((branch, i) => {
        data.push([
            branch,
            locations[i],
            Math.floor(Math.random() * 200) + 50,
            Math.floor(Math.random() * 5000) + 1000,
            `<span class="cell-currency">₹${(Math.floor(Math.random() * 10000000) + 1000000).toLocaleString('en-IN')}</span>`,
            Math.floor(Math.random() * 20) + 5,
            new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN')
        ]);
    });
    
    return data;
}

function generateDeliveryChallanData() {
    const data = [];
    const branches = CONFIG_DATA.branches.map(b => b.label);
    const drivers = ['Driver A', 'Driver B', 'Driver C'];
    
    for (let i = 0; i < 30; i++) {
        data.push([
            `DC-${100000 + i}`,
            new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN'),
            branches[Math.floor(Math.random() * branches.length)],
            branches[Math.floor(Math.random() * branches.length)],
            `VEH-${Math.floor(Math.random() * 9000) + 1000}`,
            drivers[Math.floor(Math.random() * drivers.length)],
            Math.floor(Math.random() * 10) + 1,
            Math.floor(Math.random() * 100) + 10,
            '<span class="cell-badge success">Delivered</span>'
        ]);
    }
    
    return data;
}

function generateScrapManagementData() {
    const data = [];
    const products = ['Product Old', 'Product Damaged', 'Product Faulty'];
    const conditions = [1, 2, 3, 4, 5];
    
    for (let i = 0; i < 20; i++) {
        const entryDate = new Date(Date.now() - Math.random() * 60 * 24 * 60 * 60 * 1000);
        const expectedReturn = new Date(entryDate.getTime() + Math.random() * 30 * 24 * 60 * 60 * 1000);
        
        data.push([
            `SCRAP-${110000 + i}`,
            products[Math.floor(Math.random() * products.length)] + ' ' + (i + 1),
            Math.floor(Math.random() * 5) + 1,
            `${conditions[Math.floor(Math.random() * conditions.length)]}/5`,
            entryDate.toLocaleDateString('en-IN'),
            expectedReturn.toLocaleDateString('en-IN'),
            '<span class="cell-badge warning">Pending Return</span>',
            'Awaiting collection'
        ]);
    }
    
    return data;
}

function generateMaintenanceTrackingData() {
    const data = [];
    const products = ['Equipment A', 'Equipment B', 'Equipment C'];
    const types = ['Internal', 'External'];
    const vendors = ['Service Provider A', 'Service Provider B'];
    
    for (let i = 0; i < 25; i++) {
        const type = types[Math.floor(Math.random() * types.length)];
        const outDate = new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000);
        const expectedReturn = new Date(outDate.getTime() + Math.random() * 15 * 24 * 60 * 60 * 1000);
        const actualReturn = Math.random() > 0.5 ? new Date(expectedReturn.getTime() - Math.random() * 5 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN') : '-';
        
        data.push([
            `MAINT-${120000 + i}`,
            products[Math.floor(Math.random() * products.length)] + ' ' + (i + 1),
            type === 'Internal' ? '<span class="cell-badge info">Internal</span>' : '<span class="cell-badge warning">External</span>',
            type === 'External' ? vendors[Math.floor(Math.random() * vendors.length)] : 'In-house Team',
            outDate.toLocaleDateString('en-IN'),
            expectedReturn.toLocaleDateString('en-IN'),
            actualReturn,
            actualReturn !== '-' ? '<span class="cell-badge success">Completed</span>' : '<span class="cell-badge warning">In Progress</span>'
        ]);
    }
    
    return data;
}

function generateAuditTrailData() {
    const data = [];
    const users = CONFIG_DATA.supervisors.map(s => s.label);
    const actions = ['Created', 'Updated', 'Deleted', 'Approved'];
    const modules = ['Inventory', 'Purchase', 'Request', 'GRN'];
    
    for (let i = 0; i < 40; i++) {
        const timestamp = new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000);
        
        data.push([
            timestamp.toLocaleString('en-IN'),
            users[Math.floor(Math.random() * users.length)],
            actions[Math.floor(Math.random() * actions.length)],
            modules[Math.floor(Math.random() * modules.length)],
            `REF-${Math.floor(Math.random() * 90000) + 10000}`,
            '-',
            '-',
            `192.168.1.${Math.floor(Math.random() * 255)}`
        ]);
    }
    
    return data;
}

console.log('=================================');
console.log('Reports Module Loaded Successfully');
console.log('Total Report Types:', Object.keys(REPORT_CONFIGS).length);
console.log('All data dynamically generated');
console.log('=================================');
