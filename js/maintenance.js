// ========================================================================== //
// MAINTENANCE MANAGEMENT - COMPLETE JAVASCRIPT WITH MOCK DATA
// ========================================================================== //

const MAINTENANCE_DATA = {
    maintenanceRecords: [
        { 
            id: 'MNT-2025-025', 
            soNumber: 'SO-2025-025',
            type: 'External', 
            productName: 'Hydraulic Pump HP-500', 
            productCode: 'PRD-003',
            quantity: 1,
            serviceProvider: 'FixIt Engineers Pvt Ltd',
            vendorContact: '+91 98765 43210',
            maintenanceType: 'Corrective',
            sentDate: '2025-12-20',
            expectedReturnDate: '2025-12-28',
            estimatedCost: 2500,
            finalCost: null,
            status: 'In Progress',
            remarks: 'Pump motor overheating issue, requires complete servicing',
            vehicleDetails: 'TN09AX1234',
            createdBy: 'Kumar - Storekeeper',
            rating: null,
            proofImage: 'pump_issue_001.jpg'
        },
        { 
            id: 'MNT-2025-024', 
            soNumber: 'SO-2025-024',
            type: 'Internal', 
            productName: 'Electric Motor 5HP', 
            productCode: 'PRD-002',
            quantity: 1,
            serviceProvider: 'Ravi Kumar - Maintenance Dept',
            vendorContact: '+91 98456 78901',
            maintenanceType: 'Preventive',
            sentDate: '2025-12-15',
            expectedReturnDate: '2025-12-25',
            estimatedCost: 1000,
            finalCost: 950,
            status: 'Completed',
            remarks: 'Regular maintenance - bearing replacement and oil change',
            vehicleDetails: 'Hand Delivery',
            createdBy: 'Kumar - Storekeeper',
            rating: 5,
            ratingRemarks: 'Excellent service, completed ahead of schedule',
            returnDate: '2025-12-23',
            proofImage: 'motor_maintenance_001.jpg'
        },
        { 
            id: 'MNT-2025-023', 
            soNumber: 'SO-2025-023',
            type: 'External', 
            productName: 'Compressor Unit AC-200', 
            productCode: 'PRD-008',
            quantity: 1,
            serviceProvider: 'TechCare Services',
            vendorContact: '+91 99876 54321',
            maintenanceType: 'Emergency',
            sentDate: '2025-12-10',
            expectedReturnDate: '2025-12-18',
            estimatedCost: 5000,
            finalCost: 5200,
            status: 'Completed',
            remarks: 'Compressor breakdown - urgent repair needed',
            vehicleDetails: 'TN07CD5678',
            createdBy: 'Kumar - Storekeeper',
            rating: 4,
            ratingRemarks: 'Good service but slightly delayed',
            returnDate: '2025-12-19',
            proofImage: 'compressor_repair_001.jpg'
        },
        { 
            id: 'MNT-2025-022', 
            soNumber: 'SO-2025-022',
            type: 'External', 
            productName: 'Conveyor Belt Motor', 
            productCode: 'PRD-015',
            quantity: 2,
            serviceProvider: 'Industrial Repairs Co',
            vendorContact: '+91 98123 45678',
            maintenanceType: 'Corrective',
            sentDate: '2025-12-28',
            expectedReturnDate: '2026-01-05',
            estimatedCost: 3500,
            finalCost: null,
            status: 'Pending',
            remarks: 'Motors seized due to water damage, needs complete overhaul',
            vehicleDetails: 'TN10BY8765',
            createdBy: 'Ramesh - Storekeeper',
            rating: null,
            proofImage: 'motor_damage_001.jpg'
        },
        { 
            id: 'MNT-2025-021', 
            soNumber: 'SO-2025-021',
            type: 'Internal', 
            productName: 'Control Panel Unit', 
            productCode: 'PRD-020',
            quantity: 1,
            serviceProvider: 'Suresh - Electronics Dept',
            vendorContact: '+91 98765 12345',
            maintenanceType: 'Preventive',
            sentDate: '2025-11-25',
            expectedReturnDate: '2025-12-05',
            estimatedCost: 800,
            finalCost: 750,
            status: 'Completed',
            remarks: 'Circuit board inspection and component replacement',
            vehicleDetails: 'Hand Delivery',
            createdBy: 'Kumar - Storekeeper',
            rating: 5,
            ratingRemarks: 'Perfect work, very professional',
            returnDate: '2025-12-03',
            proofImage: 'panel_repair_001.jpg'
        },
        { 
            id: 'MNT-2025-020', 
            soNumber: 'SO-2025-020',
            type: 'External', 
            productName: 'Welding Machine WM-300', 
            productCode: 'PRD-025',
            quantity: 1,
            serviceProvider: 'ProMaintain Solutions',
            vendorContact: '+91 99123 45678',
            maintenanceType: 'Corrective',
            sentDate: '2025-11-20',
            expectedReturnDate: '2025-11-30',
            estimatedCost: 4000,
            finalCost: null,
            status: 'Cancelled',
            remarks: 'Machine beyond repair - moved to scrap',
            vehicleDetails: 'TN09CD4567',
            createdBy: 'Kumar - Storekeeper',
            rating: null,
            cancelReason: 'Not repairable - sent to scrap management',
            proofImage: 'welding_damage_001.jpg'
        },
        { 
            id: 'MNT-2025-019', 
            soNumber: 'SO-2025-019',
            type: 'External', 
            productName: 'Lathe Machine LM-450', 
            productCode: 'PRD-030',
            quantity: 1,
            serviceProvider: 'FixIt Engineers Pvt Ltd',
            vendorContact: '+91 98765 43210',
            maintenanceType: 'Preventive',
            sentDate: '2025-12-26',
            expectedReturnDate: '2026-01-03',
            estimatedCost: 6500,
            finalCost: null,
            status: 'In Progress',
            remarks: 'Annual maintenance - spindle alignment and calibration',
            vehicleDetails: 'TN07AX9876',
            createdBy: 'Ramesh - Storekeeper',
            rating: null,
            proofImage: 'lathe_service_001.jpg'
        },
        { 
            id: 'MNT-2025-018', 
            soNumber: 'SO-2025-018',
            type: 'Internal', 
            productName: 'Air Conditioning Unit', 
            productCode: 'PRD-035',
            quantity: 1,
            serviceProvider: 'Prakash - HVAC Team',
            vendorContact: '+91 98456 32109',
            maintenanceType: 'Preventive',
            sentDate: '2025-12-01',
            expectedReturnDate: '2025-12-08',
            estimatedCost: 1200,
            finalCost: 1150,
            status: 'Completed',
            remarks: 'Gas refill and filter cleaning',
            vehicleDetails: 'Hand Delivery',
            createdBy: 'Kumar - Storekeeper',
            rating: 4,
            ratingRemarks: 'Good work but took longer than expected',
            returnDate: '2025-12-10',
            proofImage: 'ac_service_001.jpg'
        },
        { 
            id: 'MNT-2026-001', 
            soNumber: 'SO-2026-001',
            type: 'External', 
            productName: 'CNC Machine Controller', 
            productCode: 'PRD-040',
            quantity: 1,
            serviceProvider: 'TechCare Services',
            vendorContact: '+91 99876 54321',
            maintenanceType: 'Emergency',
            sentDate: '2026-01-01',
            expectedReturnDate: '2026-01-08',
            estimatedCost: 8500,
            finalCost: null,
            status: 'In Progress',
            remarks: 'Display malfunction and software update required',
            vehicleDetails: 'TN09MN4567',
            createdBy: 'Ramesh - Storekeeper',
            rating: null,
            proofImage: 'cnc_issue_001.jpg'
        },
        { 
            id: 'MNT-2025-017', 
            soNumber: 'SO-2025-017',
            type: 'Internal', 
            productName: 'Industrial Fan 36 inch', 
            productCode: 'PRD-045',
            quantity: 2,
            serviceProvider: 'Murugan - Electrical Team',
            vendorContact: '+91 98234 56789',
            maintenanceType: 'Corrective',
            sentDate: '2025-11-15',
            expectedReturnDate: '2025-11-22',
            estimatedCost: 600,
            finalCost: 580,
            status: 'Completed',
            remarks: 'Motor winding issue and blade balancing',
            vehicleDetails: 'Hand Delivery',
            createdBy: 'Kumar - Storekeeper',
            rating: 5,
            ratingRemarks: 'Excellent and quick service',
            returnDate: '2025-11-20',
            proofImage: 'fan_repair_001.jpg'
        }
    ],

    products: [
        { code: 'PRD-001', name: 'Steel Bolt M8', currentStock: 250 },
        { code: 'PRD-002', name: 'Electric Motor 2HP', currentStock: 15 },
        { code: 'PRD-003', name: 'Hydraulic Pump HP-500', currentStock: 8 },
        { code: 'PRD-004', name: 'V-Belt Type A', currentStock: 120 },
        { code: 'PRD-005', name: 'Bearing 6205', currentStock: 80 },
        { code: 'PRD-008', name: 'Compressor Unit AC-200', currentStock: 5 },
        { code: 'PRD-015', name: 'Conveyor Belt Motor', currentStock: 10 },
        { code: 'PRD-020', name: 'Control Panel Unit', currentStock: 12 },
        { code: 'PRD-025', name: 'Welding Machine WM-300', currentStock: 4 },
        { code: 'PRD-030', name: 'Lathe Machine LM-450', currentStock: 3 },
        { code: 'PRD-035', name: 'Air Conditioning Unit', currentStock: 8 },
        { code: 'PRD-040', name: 'CNC Machine Controller', currentStock: 2 },
        { code: 'PRD-045', name: 'Industrial Fan 36 inch', currentStock: 15 }
    ],

    conversations: {
        'MNT-2025-025': [
            {
                user: 'Kumar - Storekeeper',
                timestamp: '2025-12-20 10:30 AM',
                message: 'Sent pump for maintenance. Vendor confirmed receipt.'
            },
            {
                user: 'FixIt Engineers',
                timestamp: '2025-12-21 02:15 PM',
                message: 'Initial inspection complete. Motor winding needs replacement. Expected completion by Dec 28.'
            },
            {
                user: 'Kumar - Storekeeper',
                timestamp: '2025-12-21 03:00 PM',
                message: 'Approved. Please proceed with the repair.'
            }
        ],
        'MNT-2025-024': [
            {
                user: 'Kumar - Storekeeper',
                timestamp: '2025-12-15 09:00 AM',
                message: 'Motor sent for preventive maintenance'
            },
            {
                user: 'Ravi Kumar',
                timestamp: '2025-12-23 04:30 PM',
                message: 'Maintenance completed. Bearing replaced and lubrication done. Ready for pickup.'
            }
        ]
    }
};

// ========================================================================== //
// GLOBAL VARIABLES
// ========================================================================== //

let currentPage = 1;
const recordsPerPage = 10;
let filteredRecords = [...MAINTENANCE_DATA.maintenanceRecords];
let currentFilter = 'all';
let currentPeriod = 'this-month';
let currentTypeFilter = null; // For external/internal filtering
let currentStatusFilter = null; // For status filtering
let productCounter = 0;

// ========================================================================== //
// INITIALIZATION
// ========================================================================== //

document.addEventListener('DOMContentLoaded', function() {
    initializePage();
    updateStats();
    renderMaintenanceTable();
    setupEventListeners();
    addMaintenanceProduct(); // Add one product field by default
});

function initializePage() {
    // Set today's date as default for expected return date
    const today = new Date().toISOString().split('T')[0];
    if (document.getElementById('expectedReturnDate')) {
        document.getElementById('expectedReturnDate').min = today;
    }
}

function setupEventListeners() {
    // Global search
    const searchInput = document.getElementById('globalSearchInput');
    const clearSearch = document.getElementById('clearSearch');
    
    if (searchInput) {
        searchInput.addEventListener('input', handleGlobalSearch);
    }
    
    if (clearSearch) {
        clearSearch.addEventListener('click', clearGlobalSearch);
    }

    // Table search
    const tableSearch = document.getElementById('tableSearch');
    
    if (tableSearch) {
        tableSearch.addEventListener('input', handleTableSearch);
    }

    // Date filter
    const fromDate = document.getElementById('fromDate');
    const toDate = document.getElementById('toDate');
    
    if (fromDate) fromDate.addEventListener('change', applyAllFilters);
    if (toDate) toDate.addEventListener('change', applyAllFilters);
}

// ========================================================================== //
// PERIOD FILTER FUNCTIONS
// ========================================================================== //

function applyPeriodFilter() {
    currentPeriod = document.getElementById('periodFilter').value;
    updateStats();
    
    // Update labels
    const periodLabels = {
        'today': 'Today',
        'this-week': 'This Week',
        'this-month': 'This Month',
        'this-year': 'This Year',
        'all-time': 'All Time'
    };
    
    const label = periodLabels[currentPeriod];
    document.getElementById('completedPeriodLabel').textContent = `Completed (${label})`;
    document.getElementById('costPeriodLabel').textContent = `Service Cost (${label})`;
}

function getDateRangeForPeriod(period) {
    const today = new Date();
    let startDate, endDate;
    
    switch(period) {
        case 'today':
            startDate = new Date(today.setHours(0, 0, 0, 0));
            endDate = new Date(today.setHours(23, 59, 59, 999));
            break;
            
        case 'this-week':
            const firstDayOfWeek = today.getDate() - today.getDay();
            startDate = new Date(today.setDate(firstDayOfWeek));
            startDate.setHours(0, 0, 0, 0);
            endDate = new Date();
            break;
            
        case 'this-month':
            startDate = new Date(today.getFullYear(), today.getMonth(), 1);
            endDate = new Date();
            break;
            
        case 'this-year':
            startDate = new Date(today.getFullYear(), 0, 1);
            endDate = new Date();
            break;
            
        case 'all-time':
        default:
            startDate = new Date(2000, 0, 1);
            endDate = new Date();
            break;
    }
    
    return { startDate, endDate };
}

function isDateInRange(dateString, startDate, endDate) {
    const date = new Date(dateString);
    return date >= startDate && date <= endDate;
}

// ========================================================================== //
// STATS CALCULATION WITH PERIOD FILTER
// ========================================================================== //

function updateStats() {
    const records = MAINTENANCE_DATA.maintenanceRecords;
    const { startDate, endDate } = getDateRangeForPeriod(currentPeriod);
    
    // Under Maintenance (always current, not period-based)
    const underMaintenance = records.filter(r => 
        r.status === 'In Progress' || r.status === 'Pending'
    ).length;
    document.getElementById('underMaintenanceValue').textContent = underMaintenance;
    
    // Pending Returns (always current, not period-based)
    const today = new Date();
    const pendingReturns = records.filter(r => {
        if (r.status !== 'In Progress' && r.status !== 'Pending') return false;
        const expectedDate = new Date(r.expectedReturnDate);
        return expectedDate < today;
    }).length;
    document.getElementById('pendingReturnsValue').textContent = pendingReturns;
    
    // Completed within period
    const completedInPeriod = records.filter(r => {
        if (r.status !== 'Completed' || !r.returnDate) return false;
        return isDateInRange(r.returnDate, startDate, endDate);
    }).length;
    document.getElementById('completedValue').textContent = completedInPeriod;
    
    // Service cost within period
    const serviceCost = records.filter(r => {
        if (!r.finalCost || !r.returnDate) return false;
        return isDateInRange(r.returnDate, startDate, endDate);
    }).reduce((sum, r) => sum + r.finalCost, 0);
    document.getElementById('serviceCostValue').textContent = `₹${serviceCost.toLocaleString()}`;
}

// ========================================================================== //
// TABLE RENDERING
// ========================================================================== //

function renderMaintenanceTable() {
    const tbody = document.getElementById('maintenanceTableBody');
    
    if (!tbody) return;
    
    // Calculate pagination
    const startIndex = (currentPage - 1) * recordsPerPage;
    const endIndex = startIndex + recordsPerPage;
    const paginatedRecords = filteredRecords.slice(startIndex, endIndex);
    
    // Clear existing rows
    tbody.innerHTML = '';
    
    if (paginatedRecords.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="9" style="text-align: center; padding: 40px;">
                    <div class="empty-state">
                        <i class="fas fa-tools"></i>
                        <h3>No Maintenance Records Found</h3>
                        <p>Start by creating a new service order or adjust your filters</p>
                    </div>
                </td>
            </tr>
        `;
        updatePaginationInfo(0);
        return;
    }
    
    // Render rows
    paginatedRecords.forEach(record => {
        const row = createMaintenanceRow(record);
        tbody.appendChild(row);
    });
    
    updatePaginationInfo(filteredRecords.length);
    renderPagination(filteredRecords.length);
}

function createMaintenanceRow(record) {
    const tr = document.createElement('tr');
    
    const statusClass = record.status.toLowerCase().replace(' ', '-');
    const isOverdue = isRecordOverdue(record);
    
    tr.innerHTML = `
        <td><strong>${record.soNumber}</strong></td>
        <td>
            <span style="color: ${record.type === 'External' ? 'var(--info)' : 'var(--success)'}; font-weight: 600;">
                <i class="fas fa-${record.type === 'External' ? 'truck' : 'user-cog'}"></i>
                ${record.type}
            </span>
        </td>
        <td>
            <div style="font-weight: 600;">${record.productName}</div>
            <small style="color: var(--text-muted);">${record.productCode} • Qty: ${record.quantity}</small>
        </td>
        <td>${record.serviceProvider}</td>
        <td>${formatDate(record.sentDate)}</td>
        <td ${isOverdue ? 'style="color: var(--error); font-weight: 700;"' : ''}>
            ${formatDate(record.expectedReturnDate)}
            ${isOverdue ? '<i class="fas fa-exclamation-triangle" style="margin-left: 4px;"></i>' : ''}
        </td>
        <td>
            ${record.finalCost 
                ? `<strong style="color: var(--success);">₹${record.finalCost.toLocaleString()}</strong>` 
                : record.estimatedCost 
                    ? `<span style="color: var(--text-muted);">~₹${record.estimatedCost.toLocaleString()}</span>` 
                    : '-'
            }
        </td>
        <td><span class="status-badge ${statusClass}">${record.status}</span></td>
        <td>
            <button class="action-btn" onclick="viewMaintenanceDetails('${record.id}')" title="View Details" style="background: var(--info); margin-left: 4px;">
                <i class="fas fa-eye"></i>
            </button>
            ${(record.status === 'In Progress' || record.status === 'Pending') ? `
                <button class="action-btn" onclick="openReturnMaintenanceModal('${record.id}')" title="Mark as Returned" style="background: var(--success); margin-left: 4px;">
                    <i class="fas fa-check-circle"></i>
                </button>
            ` : ''}
            <button class="action-btn" onclick="openConversationModal('${record.id}')" title="Conversation" style="background: var(--warning); margin-left: 4px;">
                <i class="fas fa-comments"></i>
            </button>
        </td>
    `;
    
    return tr;
}

function isRecordOverdue(record) {
    if (record.status === 'Completed' || record.status === 'Cancelled') return false;
    const today = new Date();
    const expectedDate = new Date(record.expectedReturnDate);
    return expectedDate < today;
}

// ========================================================================== //
// FILTER FUNCTIONS WITH COMBINED TYPE AND STATUS
// ========================================================================== //
function handleTypeFilterChange() {
    const typeValue = document.getElementById('typeFilter').value;
    
    if (typeValue === 'all') {
        currentTypeFilter = null;
    } else {
        currentTypeFilter = typeValue;
    }
    
    currentPage = 1;
    applyAllFilters();
}

function handleStatusFilterChange() {
    const statusValue = document.getElementById('statusFilter').value;
    
    if (statusValue === 'all') {
        currentStatusFilter = null;
    } else {
        currentStatusFilter = statusValue;
    }
    
    currentPage = 1;
    applyAllFilters();
}

function applyAllFilters() {
    let records = [...MAINTENANCE_DATA.maintenanceRecords];
    
    // Apply type filter (external/internal)
    if (currentTypeFilter === 'external') {
        records = records.filter(r => r.type === 'External');
    } else if (currentTypeFilter === 'internal') {
        records = records.filter(r => r.type === 'Internal');
    }
    
    // Apply status filter
    if (currentStatusFilter) {
        const statusMap = {
            'in-progress': 'In Progress',
            'pending': 'Pending',
            'completed': 'Completed',
            'cancelled': 'Cancelled'
        };
        const targetStatus = statusMap[currentStatusFilter];
        records = records.filter(r => r.status === targetStatus);
    }
    
    // Apply date filter
    const fromDate = document.getElementById('fromDate').value;
    const toDate = document.getElementById('toDate').value;
    
    if (fromDate) {
        records = records.filter(r => new Date(r.sentDate) >= new Date(fromDate));
    }
    
    if (toDate) {
        records = records.filter(r => new Date(r.sentDate) <= new Date(toDate));
    }
    
    // Apply search filter
    const searchTerm = document.getElementById('tableSearch').value.toLowerCase().trim();
    if (searchTerm.length > 0) {
        records = records.filter(record => 
            record.soNumber.toLowerCase().includes(searchTerm) ||
            record.productName.toLowerCase().includes(searchTerm) ||
            record.productCode.toLowerCase().includes(searchTerm) ||
            record.serviceProvider.toLowerCase().includes(searchTerm) ||
            record.maintenanceType.toLowerCase().includes(searchTerm) ||
            record.status.toLowerCase().includes(searchTerm)
        );
    }
    
    filteredRecords = records;
    currentPage = 1;
    renderMaintenanceTable();
}

// ========================================================================== //
// SEARCH FUNCTIONS
// ========================================================================== //

function handleTableSearch() {
    const searchTerm = this.value.toLowerCase().trim();
    const clearBtn = document.getElementById('clearTableSearch');
    
    if (searchTerm.length === 0) {
        clearBtn.style.display = 'none';
    } else {
        clearBtn.style.display = 'block';
    }
    
    applyAllFilters();
}

function clearTableSearch() {
    document.getElementById('tableSearch').value = '';
    document.getElementById('clearTableSearch').style.display = 'none';
    applyAllFilters();
}

function handleGlobalSearch() {
    const searchTerm = this.value.toLowerCase().trim();
    const clearBtn = document.getElementById('clearSearch');
    const resultsDiv = document.getElementById('searchResults');
    
    if (searchTerm.length === 0) {
        clearBtn.style.display = 'none';
        resultsDiv.style.display = 'none';
        return;
    }
    
    clearBtn.style.display = 'block';
    
    const results = MAINTENANCE_DATA.maintenanceRecords.filter(record => 
        record.soNumber.toLowerCase().includes(searchTerm) ||
        record.productName.toLowerCase().includes(searchTerm) ||
        record.productCode.toLowerCase().includes(searchTerm) ||
        record.serviceProvider.toLowerCase().includes(searchTerm)
    );
    
    if (results.length > 0) {
        resultsDiv.innerHTML = results.slice(0, 5).map(record => `
            <div class="search-result-item" onclick="viewMaintenanceDetails('${record.id}')">
                <div class="search-result-icon">
                    <i class="fas fa-tools"></i>
                </div>
                <div class="search-result-content">
                    <div class="search-result-title">${record.soNumber} - ${record.productName}</div>
                    <div class="search-result-subtitle">${record.serviceProvider} • ${record.status}</div>
                </div>
            </div>
        `).join('');
        resultsDiv.style.display = 'block';
    } else {
        resultsDiv.innerHTML = `
            <div class="search-no-results">
                <i class="fas fa-search"></i>
                <p>No results found</p>
            </div>
        `;
        resultsDiv.style.display = 'block';
    }
}

function clearGlobalSearch() {
    document.getElementById('globalSearchInput').value = '';
    document.getElementById('clearSearch').style.display = 'none';
    document.getElementById('searchResults').style.display = 'none';
}

// ========================================================================== //
// CLEAR ALL FILTERS
// ========================================================================== //
function clearAllFilters() {
    // Reset all filter variables
    currentTypeFilter = null;
    currentStatusFilter = null;
    currentPage = 1;
    
    // Reset dropdowns
    document.getElementById('typeFilter').value = 'all';
    document.getElementById('statusFilter').value = 'all';
    
    // Clear search
    document.getElementById('tableSearch').value = '';
    document.getElementById('clearTableSearch').style.display = 'none';
    
    // Clear date filters
    document.getElementById('fromDate').value = '';
    document.getElementById('toDate').value = '';
    
    // Apply filters (which will show all records)
    applyAllFilters();
    
    showToast('All filters cleared');
}


// ========================================================================== //
// PAGINATION
// ========================================================================== //

function renderPagination(totalRecords) {
    const totalPages = Math.ceil(totalRecords / recordsPerPage);
    const paginationNumbers = document.getElementById('paginationNumbers');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (!paginationNumbers) return;
    
    paginationNumbers.innerHTML = '';
    
    for (let i = 1; i <= totalPages; i++) {
        const btn = document.createElement('button');
        btn.className = 'pagination-btn';
        btn.textContent = i;
        if (i === currentPage) btn.classList.add('active');
        btn.onclick = () => goToPage(i);
        paginationNumbers.appendChild(btn);
    }
    
    prevBtn.classList.toggle('disabled', currentPage === 1);
    nextBtn.classList.toggle('disabled', currentPage === totalPages || totalPages === 0);
}

function updatePaginationInfo(totalRecords) {
    const startIndex = totalRecords === 0 ? 0 : (currentPage - 1) * recordsPerPage + 1;
    const endIndex = Math.min(currentPage * recordsPerPage, totalRecords);
    
    document.getElementById('paginationInfo').textContent = 
        `Showing ${startIndex}-${endIndex} of ${totalRecords} records`;
}

function previousPage() {
    if (currentPage > 1) {
        currentPage--;
        renderMaintenanceTable();
    }
}

function nextPage() {
    const totalPages = Math.ceil(filteredRecords.length / recordsPerPage);
    if (currentPage < totalPages) {
        currentPage++;
        renderMaintenanceTable();
    }
}

function goToPage(page) {
    currentPage = page;
    renderMaintenanceTable();
}

// ========================================================================== //
// MODAL FUNCTIONS - CREATE/EDIT MAINTENANCE
// ========================================================================== //

function openMaintenanceModal(serviceType) {
    const modal = document.getElementById('maintenanceModal');
    const modalTitle = document.getElementById('modalTitleText');
    const serviceTypeInput = document.getElementById('serviceType');
    
    // Set service type
    serviceTypeInput.value = serviceType;
    
    // Update modal title
    if (serviceType === 'external') {
        modalTitle.textContent = 'Create External Service Order';
        document.getElementById('externalServiceFields').style.display = 'block';
        document.getElementById('internalServiceFields').style.display = 'none';
    } else {
        modalTitle.textContent = 'Create Internal Service Order';
        document.getElementById('externalServiceFields').style.display = 'none';
        document.getElementById('internalServiceFields').style.display = 'block';
    }
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeMaintenanceModal() {
    document.getElementById('maintenanceModal').classList.remove('active');
    document.body.style.overflow = 'auto';
    document.getElementById('maintenanceForm').reset();
    
    // Clear products
    document.getElementById('productsContainer').innerHTML = '';
    productCounter = 0;
    addMaintenanceProduct();
}

function addMaintenanceProduct() {
    const container = document.getElementById('productsContainer');
    const productId = `product_${productCounter++}`;
    
    const productRow = document.createElement('div');
    productRow.className = 'product-item-row';
    productRow.id = productId;
    
    productRow.innerHTML = `
        <select class="form-control" required>
            <option value="">Select Product</option>
            ${MAINTENANCE_DATA.products.map(p => 
                `<option value="${p.code}">${p.name} (${p.code}) - Stock: ${p.currentStock}</option>`
            ).join('')}
        </select>
        <input type="number" class="form-control" placeholder="Quantity" min="1" required>
        <button type="button" class="remove-item-btn" onclick="removeMaintenanceProduct('${productId}')">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    container.appendChild(productRow);
}

function removeMaintenanceProduct(productId) {
    const element = document.getElementById(productId);
    if (element) {
        element.remove();
    }
    
    // Ensure at least one product field exists
    const container = document.getElementById('productsContainer');
    if (container.children.length === 0) {
        addMaintenanceProduct();
    }
}

function submitMaintenance() {
    const form = document.getElementById('maintenanceForm');
    
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    // Collect form data
    const serviceType = document.getElementById('serviceType').value;
    
    let serviceProvider;
    if (serviceType === 'external') {
        const vendorSelect = document.getElementById('serviceVendor');
        serviceProvider = vendorSelect.options[vendorSelect.selectedIndex].text;
    } else {
        serviceProvider = document.getElementById('servicePersonName').value + ' - ' + 
                         document.getElementById('serviceDepartment').value;
    }
    
    // Get products
    const productRows = document.querySelectorAll('.product-item-row');
    const products = [];
    productRows.forEach(row => {
        const select = row.querySelector('select');
        const qty = row.querySelector('input[type="number"]').value;
        if (select.value && qty) {
            const productName = select.options[select.selectedIndex].text.split('(')[0].trim();
            products.push({
                code: select.value,
                name: productName,
                quantity: parseInt(qty)
            });
        }
    });
    
    if (products.length === 0) {
        showToast('Please add at least one product', 'error');
        return;
    }
    
    const maintenanceData = {
        id: 'MNT-2026-' + String(Math.floor(Math.random() * 1000)).padStart(3, '0'),
        soNumber: 'SO-2026-' + String(Math.floor(Math.random() * 1000)).padStart(3, '0'),
        type: serviceType === 'external' ? 'External' : 'Internal',
        productName: products[0].name,
        productCode: products[0].code,
        quantity: products[0].quantity,
        serviceProvider: serviceProvider,
        maintenanceType: document.getElementById('maintenanceType').value,
        sentDate: new Date().toISOString().split('T')[0],
        expectedReturnDate: document.getElementById('expectedReturnDate').value,
        estimatedCost: parseInt(document.getElementById('serviceCost').value) || 0,
        status: 'Pending',
        remarks: document.getElementById('maintenanceRemarks').value,
        vehicleDetails: document.getElementById('vehicleDetails').value || '-',
        createdBy: 'Current User',
        rating: null
    };
    
    // Add to data
    MAINTENANCE_DATA.maintenanceRecords.unshift(maintenanceData);
    
    // Refresh
    updateStats();
    applyAllFilters();
    closeMaintenanceModal();
    
    showToast(`${serviceType === 'external' ? 'External' : 'Internal'} service order created successfully!`);
}

// ========================================================================== //
// VIEW MAINTENANCE DETAILS
// ========================================================================== //

function viewMaintenanceDetails(maintenanceId) {
    const record = MAINTENANCE_DATA.maintenanceRecords.find(r => r.id === maintenanceId);
    
    if (!record) return;
    
    const modalBody = document.getElementById('viewMaintenanceModalBody');
    
    const statusClass = record.status.toLowerCase().replace(' ', '-');
    
    modalBody.innerHTML = `
        <div class="detail-grid">
            <div class="detail-item">
                <div class="detail-label">SO Number</div>
                <div class="detail-value">${record.soNumber}</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">Service Type</div>
                <div class="detail-value">
                    <span style="color: ${record.type === 'External' ? 'var(--info)' : 'var(--success)'};">
                        <i class="fas fa-${record.type === 'External' ? 'truck' : 'user-cog'}"></i>
                        ${record.type}
                    </span>
                </div>
            </div>
            <div class="detail-item">
                <div class="detail-label">Product</div>
                <div class="detail-value">${record.productName}</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">Product Code</div>
                <div class="detail-value">${record.productCode}</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">Quantity</div>
                <div class="detail-value">${record.quantity}</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">Maintenance Type</div>
                <div class="detail-value">${record.maintenanceType}</div>
            </div>
            <div class="detail-item detail-full">
                <div class="detail-label">Service Provider</div>
                <div class="detail-value">${record.serviceProvider}</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">Sent Date</div>
                <div class="detail-value">${formatDate(record.sentDate)}</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">Expected Return</div>
                <div class="detail-value">${formatDate(record.expectedReturnDate)}</div>
            </div>
            ${record.returnDate ? `
                <div class="detail-item">
                    <div class="detail-label">Actual Return Date</div>
                    <div class="detail-value">${formatDate(record.returnDate)}</div>
                </div>
            ` : ''}
            <div class="detail-item">
                <div class="detail-label">Estimated Cost</div>
                <div class="detail-value">₹${record.estimatedCost ? record.estimatedCost.toLocaleString() : '0'}</div>
            </div>
            ${record.finalCost ? `
                <div class="detail-item">
                    <div class="detail-label">Final Cost</div>
                    <div class="detail-value" style="color: var(--success);">₹${record.finalCost.toLocaleString()}</div>
                </div>
            ` : ''}
            <div class="detail-item">
                <div class="detail-label">Status</div>
                <div class="detail-value">
                    <span class="status-badge ${statusClass}">${record.status}</span>
                </div>
            </div>
            ${record.rating ? `
                <div class="detail-item">
                    <div class="detail-label">Rating</div>
                    <div class="detail-value">${'⭐'.repeat(record.rating)} (${record.rating}/5)</div>
                </div>
            ` : ''}
            ${record.vehicleDetails ? `
                <div class="detail-item detail-full">
                    <div class="detail-label">Vehicle/Person Details</div>
                    <div class="detail-value">${record.vehicleDetails}</div>
                </div>
            ` : ''}
            <div class="detail-item detail-full">
                <div class="detail-label">Remarks</div>
                <div class="detail-value">${record.remarks}</div>
            </div>
            ${record.ratingRemarks ? `
                <div class="detail-item detail-full" style="border-left-color: var(--success);">
                    <div class="detail-label">Service Feedback</div>
                    <div class="detail-value">${record.ratingRemarks}</div>
                </div>
            ` : ''}
            ${record.cancelReason ? `
                <div class="detail-item detail-full" style="border-left-color: var(--error);">
                    <div class="detail-label">Cancellation Reason</div>
                    <div class="detail-value">${record.cancelReason}</div>
                </div>
            ` : ''}
            <div class="detail-item">
                <div class="detail-label">Created By</div>
                <div class="detail-value">${record.createdBy}</div>
            </div>
        </div>
    `;
    
    document.getElementById('viewMaintenanceModal').classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Close search results if open
    document.getElementById('searchResults').style.display = 'none';
}

function closeViewMaintenanceModal() {
    document.getElementById('viewMaintenanceModal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

// ========================================================================== //
// RETURN MAINTENANCE MODAL
// ========================================================================== //

function openReturnMaintenanceModal(maintenanceId) {
    document.getElementById('returnMaintenanceId').value = maintenanceId;
    document.getElementById('returnMaintenanceModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeReturnMaintenanceModal() {
    document.getElementById('returnMaintenanceModal').classList.remove('active');
    document.body.style.overflow = 'auto';
    document.getElementById('returnMaintenanceForm').reset();
    document.getElementById('repairedFields').style.display = 'none';
    document.getElementById('notRepairableFields').style.display = 'none';
    
    // Clear rating selection
    document.querySelectorAll('.rating-btn').forEach(btn => {
        btn.classList.remove('active');
    });
}

function toggleScrapOption() {
    const status = document.getElementById('returnStatus').value;
    
    if (status === 'repaired') {
        document.getElementById('repairedFields').style.display = 'block';
        document.getElementById('notRepairableFields').style.display = 'none';
    } else if (status === 'not-repairable') {
        document.getElementById('repairedFields').style.display = 'none';
        document.getElementById('notRepairableFields').style.display = 'block';
    } else {
        document.getElementById('repairedFields').style.display = 'none';
        document.getElementById('notRepairableFields').style.display = 'none';
    }
}

function selectRating(rating) {
    document.getElementById('vendorRating').value = rating;
    
    document.querySelectorAll('.rating-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    event.target.closest('.rating-btn').classList.add('active');
}

function submitReturn() {
    const form = document.getElementById('returnMaintenanceForm');
    
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    const maintenanceId = document.getElementById('returnMaintenanceId').value;
    const returnStatus = document.getElementById('returnStatus').value;
    
    if (!returnStatus) {
        showToast('Please select return status', 'error');
        return;
    }
    
    const record = MAINTENANCE_DATA.maintenanceRecords.find(r => r.id === maintenanceId);
    
    if (!record) return;
    
    if (returnStatus === 'repaired') {
        const finalCost = document.getElementById('finalServiceCost').value;
        const rating = document.getElementById('vendorRating').value;
        
        if (!finalCost) {
            showToast('Please enter final service cost', 'error');
            return;
        }
        
        if (!rating) {
            showToast('Please rate the service', 'error');
            return;
        }
        
        record.status = 'Completed';
        record.finalCost = parseInt(finalCost);
        record.rating = parseInt(rating);
        record.ratingRemarks = document.getElementById('returnRemarks').value;
        record.returnDate = new Date().toISOString().split('T')[0];
        
        showToast('Maintenance completed successfully!');
    } else if (returnStatus === 'not-repairable') {
        record.status = 'Cancelled';
        record.cancelReason = document.getElementById('returnRemarks').value;
        
        showToast('Item marked as not repairable and moved to scrap');
    }
    
    updateStats();
    applyAllFilters();
    closeReturnMaintenanceModal();
}

// ========================================================================== //
// CONVERSATION MODAL
// ========================================================================== //

function openConversationModal(maintenanceId) {
    const record = MAINTENANCE_DATA.maintenanceRecords.find(r => r.id === maintenanceId);
    
    if (!record) return;
    
    const conversations = MAINTENANCE_DATA.conversations[maintenanceId] || [];
    const container = document.getElementById('conversationContainer');
    
    if (conversations.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="padding: 40px 20px;">
                <i class="fas fa-comments"></i>
                <h3>No Conversations Yet</h3>
                <p>Start a conversation about this service order</p>
            </div>
        `;
    } else {
        container.innerHTML = conversations.map(conv => `
            <div class="conversation-message">
                <div class="conversation-header">
                    <span class="conversation-user">${conv.user}</span>
                    <span class="conversation-time">${conv.timestamp}</span>
                </div>
                <div class="conversation-text">${conv.message}</div>
            </div>
        `).join('');
        
        // Scroll to bottom
        container.scrollTop = container.scrollHeight;
    }
    
    // Store current maintenance ID for sending messages
    document.getElementById('conversationModal').dataset.maintenanceId = maintenanceId;
    
    document.getElementById('conversationModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeConversationModal() {
    document.getElementById('conversationModal').classList.remove('active');
    document.body.style.overflow = 'auto';
    document.getElementById('conversationMessage').value = '';
}

function sendConversationMessage() {
    const maintenanceId = document.getElementById('conversationModal').dataset.maintenanceId;
    const message = document.getElementById('conversationMessage').value.trim();
    
    if (!message) {
        showToast('Please enter a message', 'error');
        return;
    }
    
    if (!MAINTENANCE_DATA.conversations[maintenanceId]) {
        MAINTENANCE_DATA.conversations[maintenanceId] = [];
    }
    
    const now = new Date();
    const newMessage = {
        user: 'Current User',
        timestamp: now.toLocaleString('en-IN', { 
            day: '2-digit', 
            month: '2-digit', 
            year: 'numeric', 
            hour: '2-digit', 
            minute: '2-digit',
            hour12: true 
        }),
        message: message
    };
    
    MAINTENANCE_DATA.conversations[maintenanceId].push(newMessage);
    
    // Clear input
    document.getElementById('conversationMessage').value = '';
    
    // Refresh conversation display
    openConversationModal(maintenanceId);
    showToast('Message sent successfully!');
}

// ========================================================================== //
// UTILITY FUNCTIONS
// ========================================================================== //

function formatDate(dateString) {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { 
        day: '2-digit', 
        month: 'short', 
        year: 'numeric' 
    });
}

function refreshMaintenanceData() {
    updateStats();
    applyAllFilters();
    showToast('Data refreshed successfully!');
}

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    
    toastMessage.textContent = message;
    toast.className = 'toast show';
    
    if (type === 'error') {
        toast.classList.add('error');
    }
    
    setTimeout(() => {
        toast.classList.remove('show', 'error');
    }, 3000);
}

function toggleMobileSidebar() {
    document.getElementById('sidebar').classList.toggle('open');
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        showToast('Logging out...');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1000);
    }
}
