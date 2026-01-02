// ========================================================================== //
// SCRAP MANAGEMENT - DUMMY DATA
// ========================================================================== //

const SCRAP_DATA = {
    scrapRecords: [
        { 
            id: 'SCR-2025-015', 
            type: 'Scrap In', 
            productName: 'Electric Motor 2HP', 
            productCode: 'PRD-002', 
            fromTo: 'John Admin - Operations', 
            plant: 'Chennai Plant',
            quantity: 2, 
            condition: 'Broken', 
            workingPercentage: 10,
            runtimeHours: 5000,
            status: 'In Warehouse', 
            date: '2025-12-28',
            remarks: 'Motor coil burnt due to overload',
            receivedBy: 'Kumar - Storekeeper',
            proofImage: 'scrap_motor_001.jpg'
        },
        { 
            id: 'SCR-2025-014', 
            type: 'Scrap Out', 
            productName: 'Damaged Cable Roll', 
            productCode: 'PRD-042', 
            fromTo: 'EcoRecycle Pvt Ltd', 
            quantity: 5, 
            condition: 'Burnt cable', 
            workingPercentage: 30,
            status: 'Disposed', 
            date: '2025-12-27',
            remarks: '50% reusable after repair',
            vehicleNumber: 'TN09BY0987',
            driverName: 'Ravi Kumar',
            proofImage: 'scrap_cable_002.jpg'
        },
        { 
            id: 'SCR-2025-013', 
            type: 'Scrap In', 
            productName: 'Hydraulic Pump', 
            productCode: 'PRD-003', 
            fromTo: 'Sarah CBM - Production', 
            plant: 'Bangalore Plant',
            quantity: 1, 
            condition: 'Worn Out', 
            workingPercentage: 25,
            runtimeHours: 8000,
            status: 'In Warehouse', 
            date: '2025-12-26',
            remarks: 'Pump seal damaged, leaking oil',
            receivedBy: 'Anbu - Storekeeper',
            proofImage: 'scrap_pump_003.jpg'
        },
        { 
            id: 'SCR-2025-012', 
            type: 'Scrap In', 
            productName: 'V-Belt Type A', 
            productCode: 'PRD-004', 
            fromTo: 'Mike Admin - Maintenance', 
            plant: 'Chennai Plant',
            quantity: 10, 
            condition: 'Damaged', 
            workingPercentage: 0,
            runtimeHours: 3000,
            status: 'In Warehouse', 
            date: '2025-12-25',
            remarks: 'Belt cracked and torn',
            receivedBy: 'Kumar - Storekeeper',
            proofImage: 'scrap_belt_004.jpg'
        },
        { 
            id: 'SCR-2025-011', 
            type: 'Scrap Out', 
            productName: 'Bearing 6205', 
            productCode: 'PRD-005', 
            fromTo: 'Green Disposal Partners', 
            quantity: 15, 
            condition: 'Expired', 
            workingPercentage: 0,
            status: 'Disposed', 
            date: '2025-12-24',
            remarks: 'Beyond usable life, rusted',
            vehicleNumber: 'TN07CD4582',
            driverName: 'Dinesh',
            proofImage: 'scrap_bearing_005.jpg'
        },
        { 
            id: 'SCR-2025-010', 
            type: 'Scrap In', 
            productName: 'Steel Bolt M8', 
            productCode: 'PRD-001', 
            fromTo: 'Emily CBM - Quality', 
            plant: 'Mumbai Plant',
            quantity: 50, 
            condition: 'Defective', 
            workingPercentage: 0,
            status: 'In Warehouse', 
            date: '2025-12-23',
            remarks: 'Thread damage, quality rejection',
            receivedBy: 'Siva - Storekeeper',
            proofImage: 'scrap_bolt_006.jpg'
        },
        { 
            id: 'SCR-2025-009', 
            type: 'Scrap Out', 
            productName: 'Electric Motor 2HP', 
            productCode: 'PRD-002', 
            fromTo: 'Waste Management Corp', 
            quantity: 3, 
            condition: 'Broken', 
            workingPercentage: 5,
            status: 'Disposed', 
            date: '2025-12-22',
            remarks: 'Complete motor failure',
            vehicleNumber: 'TN10AX7654',
            driverName: 'Rajesh',
            proofImage: 'scrap_motor_007.jpg'
        },
        { 
            id: 'SCR-2025-008', 
            type: 'Scrap In', 
            productName: 'Hydraulic Pump', 
            productCode: 'PRD-003', 
            fromTo: 'Robert Admin - Operations', 
            plant: 'Chennai Plant',
            quantity: 1, 
            condition: 'Damaged', 
            workingPercentage: 40,
            runtimeHours: 6500,
            status: 'In Warehouse', 
            date: '2025-12-21',
            remarks: 'Valve stuck, pressure loss',
            receivedBy: 'Kumar - Storekeeper',
            proofImage: 'scrap_pump_008.jpg'
        },
        { 
            id: 'SCR-2025-007', 
            type: 'Scrap In', 
            productName: 'V-Belt Type A', 
            productCode: 'PRD-004', 
            fromTo: 'Lisa Admin - Warehouse', 
            plant: 'Bangalore Plant',
            quantity: 8, 
            condition: 'Worn Out', 
            workingPercentage: 15,
            runtimeHours: 4000,
            status: 'In Warehouse', 
            date: '2025-12-20',
            remarks: 'Surface wear, slipping',
            receivedBy: 'Anbu - Storekeeper',
            proofImage: 'scrap_belt_009.jpg'
        },
        { 
            id: 'SCR-2025-006', 
            type: 'Scrap Out', 
            productName: 'Steel Bolt M8', 
            productCode: 'PRD-001', 
            fromTo: 'Scrap Solutions India', 
            quantity: 100, 
            condition: 'Defective', 
            workingPercentage: 0,
            status: 'Disposed', 
            date: '2025-12-19',
            remarks: 'Batch defect, scrap disposal',
            vehicleNumber: 'TN09BY1234',
            driverName: 'Mohan',
            proofImage: 'scrap_bolt_010.jpg'
        }
    ],

    availableScrapItems: [
        { id: 'SCR-W-001', productName: 'Electric Motor 2HP', productCode: 'PRD-002', quantity: 2 },
        { id: 'SCR-W-002', productName: 'Hydraulic Pump', productCode: 'PRD-003', quantity: 2 },
        { id: 'SCR-W-003', productName: 'V-Belt Type A', productCode: 'PRD-004', quantity: 18 },
        { id: 'SCR-W-004', productName: 'Steel Bolt M8', productCode: 'PRD-001', quantity: 50 }
    ]
};

// ========================================================================== //
// GLOBAL VARIABLES
// ========================================================================== //

let currentPage = 1;
let pageSize = 10;
let filteredRecords = [];
let currentFilter = 'all';
let scrapOutItemCounter = 0;

// ========================================================================== //
// INITIALIZATION
// ========================================================================== //

document.addEventListener('DOMContentLoaded', () => {
    checkAuthentication();
    initializeScrapManagement();
    initializeGlobalSearch();
    initializeDateFilters();
});

// ========================================================================== //
// AUTHENTICATION CHECK
// ========================================================================== //

function checkAuthentication() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (!isLoggedIn) {
        window.location.href = 'index.html';
        return;
    }
}

// ========================================================================== //
// LOGOUT FUNCTION
// ========================================================================== //

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userId');
        localStorage.removeItem('username');
        localStorage.removeItem('userEmail');
        localStorage.removeItem('userType');
        
        showToast('Logged out successfully', 'success');
        
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    }
}

// ========================================================================== //
// INITIALIZE SCRAP MANAGEMENT
// ========================================================================== //

function initializeScrapManagement() {
    updateStatCards();
    filterScrapRecords('all');
}

// ========================================================================== //
// UPDATE STAT CARDS
// ========================================================================== //

function updateStatCards() {
    // Total Scrap in Warehouse
    const warehouseScrap = SCRAP_DATA.scrapRecords.filter(r => r.status === 'In Warehouse');
    const totalInWarehouse = warehouseScrap.reduce((sum, r) => sum + r.quantity, 0);
    document.getElementById('totalScrapValue').textContent = totalInWarehouse;

    // Scrap In This Month
    const currentMonth = new Date().getMonth();
    const scrapInRecords = SCRAP_DATA.scrapRecords.filter(r => 
        r.type === 'Scrap In' && new Date(r.date).getMonth() === currentMonth
    );
    const scrapInCount = scrapInRecords.reduce((sum, r) => sum + r.quantity, 0);
    document.getElementById('scrapInValue').textContent = scrapInCount;
    document.getElementById('scrapInChange').innerHTML = `
        <i class="fas fa-arrow-up"></i>
        <span>+${scrapInRecords.length} entries this month</span>
    `;

    // Scrap Out This Month
    const scrapOutRecords = SCRAP_DATA.scrapRecords.filter(r => 
        r.type === 'Scrap Out' && new Date(r.date).getMonth() === currentMonth
    );
    const scrapOutCount = scrapOutRecords.reduce((sum, r) => sum + r.quantity, 0);
    document.getElementById('scrapOutValue').textContent = scrapOutCount;
    document.getElementById('scrapOutChange').innerHTML = `
        <i class="fas fa-arrow-up"></i>
        <span>+${scrapOutRecords.length} disposals this month</span>
    `;

    // Pending Scrap Returns (mock data)
    const pendingReturns = 5;
    document.getElementById('pendingScrapValue').textContent = pendingReturns;
}

// ========================================================================== //
// FILTER SCRAP RECORDS
// ========================================================================== //

function filterScrapRecords(filter) {
    currentFilter = filter;
    currentPage = 1;

    // Update active tab
    document.querySelectorAll('.filter-tab').forEach(tab => {
        tab.classList.remove('active');
        if (tab.dataset.filter === filter) {
            tab.classList.add('active');
        }
    });

    // Filter records
    if (filter === 'all') {
        filteredRecords = [...SCRAP_DATA.scrapRecords];
    } else if (filter === 'scrap-in') {
        filteredRecords = SCRAP_DATA.scrapRecords.filter(r => r.type === 'Scrap In');
    } else if (filter === 'scrap-out') {
        filteredRecords = SCRAP_DATA.scrapRecords.filter(r => r.type === 'Scrap Out');
    } else if (filter === 'in-warehouse') {
        filteredRecords = SCRAP_DATA.scrapRecords.filter(r => r.status === 'In Warehouse');
    } else if (filter === 'disposed') {
        filteredRecords = SCRAP_DATA.scrapRecords.filter(r => r.status === 'Disposed');
    }

    updateScrapTable();
}

// ========================================================================== //
// UPDATE SCRAP TABLE
// ========================================================================== //

function updateScrapTable() {
    const tbody = document.getElementById('scrapTableBody');
    if (!tbody) return;

    const totalItems = filteredRecords.length;
    const totalPages = Math.ceil(totalItems / pageSize);
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = Math.min(startIndex + pageSize, totalItems);
    const currentPageData = filteredRecords.slice(startIndex, endIndex);

    if (currentPageData.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="9">
                    <div class="empty-state">
                        <i class="fas fa-recycle"></i>
                        <h3>No Scrap Records Found</h3>
                        <p>No scrap entries match the current filter</p>
                    </div>
                </td>
            </tr>
        `;
        updatePagination(0, 0);
        return;
    }

    tbody.innerHTML = currentPageData.map(record => `
        <tr>
            <td><strong>${record.id}</strong></td>
            <td>
                <span class="status-badge ${record.type.toLowerCase().replace(' ', '-')}">
                    ${record.type.toUpperCase()}
                </span>
            </td>
            <td>
                <div style="font-weight: 600;">${record.productName}</div>
                <div style="font-size: 11px; color: var(--text-muted);">${record.productCode}</div>
            </td>
            <td>${record.fromTo}</td>
            <td><strong>${record.quantity} ${record.quantity > 1 ? 'pcs' : 'pc'}</strong></td>
            <td>
                <div>${record.condition}</div>
                ${record.workingPercentage !== undefined ? `<div style="font-size: 11px; color: var(--text-muted);">${record.workingPercentage}% usable</div>` : ''}
            </td>
            <td><span class="status-badge ${record.status.toLowerCase().replace(' ', '-')}">${record.status.toUpperCase()}</span></td>
            <td>${formatDate(record.date)}</td>
            <td>
                <button class="action-btn" onclick="viewScrapDetails('${record.id}')">
                    <i class="fas fa-eye"></i>
                    View
                </button>
            </td>
        </tr>
    `).join('');

    updatePagination(totalItems, totalPages);
}

// ========================================================================== //
// PAGINATION
// ========================================================================== //

function updatePagination(totalItems, totalPages) {
    const paginationInfo = document.getElementById('paginationInfo');
    const paginationNumbers = document.getElementById('paginationNumbers');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    if (totalItems === 0) {
        paginationInfo.textContent = 'Showing 0-0 of 0 records';
        paginationNumbers.innerHTML = '';
        prevBtn.classList.add('disabled');
        nextBtn.classList.add('disabled');
        return;
    }

    const start = (currentPage - 1) * pageSize + 1;
    const end = Math.min(currentPage * pageSize, totalItems);
    paginationInfo.textContent = `Showing ${start}-${end} of ${totalItems} records`;

    prevBtn.classList.toggle('disabled', currentPage === 1);
    nextBtn.classList.toggle('disabled', currentPage === totalPages);

    paginationNumbers.innerHTML = '';
    
    if (totalPages > 0) {
        addPageButton(1, paginationNumbers);
    }

    let startPage = Math.max(2, currentPage - 1);
    let endPage = Math.min(totalPages - 1, currentPage + 1);

    if (startPage > 2) {
        paginationNumbers.innerHTML += '<span style="padding: 0 5px;">...</span>';
    }

    for (let i = startPage; i <= endPage; i++) {
        addPageButton(i, paginationNumbers);
    }

    if (endPage < totalPages - 1) {
        paginationNumbers.innerHTML += '<span style="padding: 0 5px;">...</span>';
    }

    if (totalPages > 1) {
        addPageButton(totalPages, paginationNumbers);
    }
}

function addPageButton(pageNum, container) {
    const btn = document.createElement('button');
    btn.className = 'pagination-btn' + (pageNum === currentPage ? ' active' : '');
    btn.textContent = pageNum;
    btn.onclick = () => goToPage(pageNum);
    container.appendChild(btn);
}

function goToPage(page) {
    currentPage = page;
    updateScrapTable();
}

function previousPage() {
    if (currentPage > 1) {
        currentPage--;
        updateScrapTable();
    }
}

function nextPage() {
    const totalPages = Math.ceil(filteredRecords.length / pageSize);
    if (currentPage < totalPages) {
        currentPage++;
        updateScrapTable();
    }
}

// ========================================================================== //
// SCRAP IN MODAL
// ========================================================================== //

function openScrapInModal() {
    document.getElementById('scrapInModal').classList.add('active');
    document.getElementById('scrapInForm').reset();
}

function closeScrapInModal() {
    document.getElementById('scrapInModal').classList.remove('active');
}

function submitScrapIn() {
    const product = document.getElementById('scrapInProduct').value;
    const quantity = document.getElementById('scrapInQuantity').value;
    const requester = document.getElementById('scrapInRequester').value;
    const plant = document.getElementById('scrapInPlant').value;
    const condition = document.getElementById('scrapInCondition').value;
    const workingPercentage = document.getElementById('scrapInWorkingPercentage').value;
    const runtimeHours = document.getElementById('scrapInRuntimeHours').value;
    const remarks = document.getElementById('scrapInRemarks').value;

    if (!product || !quantity || !requester || !plant || !condition) {
        showToast('Please fill in all required fields', 'error');
        return;
    }

    // Create new scrap in record
    const newRecord = {
        id: `SCR-2025-${String(SCRAP_DATA.scrapRecords.length + 1).padStart(3, '0')}`,
        type: 'Scrap In',
        productName: document.getElementById('scrapInProduct').options[document.getElementById('scrapInProduct').selectedIndex].text,
        productCode: product,
        fromTo: document.getElementById('scrapInRequester').options[document.getElementById('scrapInRequester').selectedIndex].text,
        plant: document.getElementById('scrapInPlant').options[document.getElementById('scrapInPlant').selectedIndex].text,
        quantity: parseInt(quantity),
        condition: condition,
        workingPercentage: workingPercentage ? parseInt(workingPercentage) : 0,
        runtimeHours: runtimeHours ? parseInt(runtimeHours) : null,
        status: 'In Warehouse',
        date: new Date().toISOString().split('T')[0],
        remarks: remarks,
        receivedBy: 'Current Storekeeper',
        proofImage: 'uploaded_image.jpg'
    };

    SCRAP_DATA.scrapRecords.unshift(newRecord);
    
    closeScrapInModal();
    showToast('Scrap In entry created successfully!', 'success');
    
    updateStatCards();
    filterScrapRecords(currentFilter);
}

// ========================================================================== //
// SCRAP OUT MODAL
// ========================================================================== //

function openScrapOutModal() {
    document.getElementById('scrapOutModal').classList.add('active');
    document.getElementById('scrapOutForm').reset();
    
    // Clear and add initial item row
    const container = document.getElementById('scrapItemsContainer');
    container.innerHTML = '';
    scrapOutItemCounter = 0;
    addScrapOutItem();
}

function closeScrapOutModal() {
    document.getElementById('scrapOutModal').classList.remove('active');
}

function addScrapOutItem() {
    const container = document.getElementById('scrapItemsContainer');
    const itemId = scrapOutItemCounter++;
    
    const itemRow = document.createElement('div');
    itemRow.className = 'scrap-item-row';
    itemRow.id = `scrapOutItem-${itemId}`;
    
    itemRow.innerHTML = `
        <div>
            <select class="form-control" id="scrapOutProduct-${itemId}" required>
                <option value="">Select Scrap Item</option>
                ${SCRAP_DATA.availableScrapItems.map(item => 
                    `<option value="${item.id}">${item.productName} (${item.productCode}) - Available: ${item.quantity}</option>`
                ).join('')}
            </select>
        </div>
        <div>
            <input type="number" class="form-control" id="scrapOutQuantity-${itemId}" placeholder="Quantity" min="1" required>
        </div>
        <button type="button" class="remove-item-btn" onclick="removeScrapOutItem('${itemId}')">
            <i class="fas fa-trash"></i>
        </button>
    `;
    
    container.appendChild(itemRow);
}

function removeScrapOutItem(itemId) {
    const item = document.getElementById(`scrapOutItem-${itemId}`);
    if (item) {
        item.remove();
    }
    
    // Ensure at least one item row exists
    const container = document.getElementById('scrapItemsContainer');
    if (container.children.length === 0) {
        addScrapOutItem();
    }
}

function submitScrapOut() {
    const vendor = document.getElementById('scrapOutVendor').value;
    const vehicle = document.getElementById('scrapOutVehicle').value;
    const driver = document.getElementById('scrapOutDriver').value;
    const remarks = document.getElementById('scrapOutRemarks').value;
    const proof = document.getElementById('scrapOutProof').files[0];

    if (!vendor || !proof) {
        showToast('Please fill in all required fields', 'error');
        return;
    }

    // Validate scrap out items
    const container = document.getElementById('scrapItemsContainer');
    const items = container.querySelectorAll('.scrap-item-row');
    
    if (items.length === 0) {
        showToast('Please add at least one scrap item', 'error');
        return;
    }

    let totalQuantity = 0;
    items.forEach((item, index) => {
        const productSelect = item.querySelector('select');
        const quantityInput = item.querySelector('input[type="number"]');
        
        if (!productSelect.value || !quantityInput.value) {
            showToast('Please fill in all item details', 'error');
            return;
        }
        
        totalQuantity += parseInt(quantityInput.value);
    });

    // Create new scrap out record
    const selectedVendorText = document.getElementById('scrapOutVendor').options[document.getElementById('scrapOutVendor').selectedIndex].text;
    
    const newRecord = {
        id: `SCR-2025-${String(SCRAP_DATA.scrapRecords.length + 1).padStart(3, '0')}`,
        type: 'Scrap Out',
        productName: 'Multiple Items',
        productCode: '-',
        fromTo: selectedVendorText,
        quantity: totalQuantity,
        condition: 'Mixed',
        workingPercentage: 0,
        status: 'Disposed',
        date: new Date().toISOString().split('T')[0],
        remarks: remarks,
        vehicleNumber: vehicle,
        driverName: driver,
        proofImage: proof.name
    };

    SCRAP_DATA.scrapRecords.unshift(newRecord);
    
    closeScrapOutModal();
    showToast('Scrap Out processed successfully!', 'success');
    
    updateStatCards();
    filterScrapRecords(currentFilter);
}

// ========================================================================== //
// VIEW SCRAP DETAILS
// ========================================================================== //

function viewScrapDetails(scrapId) {
    const record = SCRAP_DATA.scrapRecords.find(r => r.id === scrapId);
    if (!record) return;

    const modalBody = document.getElementById('viewScrapModalBody');
    
    modalBody.innerHTML = `
        <div class="detail-grid">
            <div class="detail-item">
                <div class="detail-label">Scrap ID</div>
                <div class="detail-value">${record.id}</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">Type</div>
                <div class="detail-value">
                    <span class="status-badge ${record.type.toLowerCase().replace(' ', '-')}">${record.type}</span>
                </div>
            </div>
            <div class="detail-item">
                <div class="detail-label">Product Name</div>
                <div class="detail-value">${record.productName}</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">Product Code</div>
                <div class="detail-value">${record.productCode}</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">${record.type === 'Scrap In' ? 'From' : 'To'}</div>
                <div class="detail-value">${record.fromTo}</div>
            </div>
            ${record.plant ? `
            <div class="detail-item">
                <div class="detail-label">Plant/Location</div>
                <div class="detail-value">${record.plant}</div>
            </div>
            ` : ''}
            <div class="detail-item">
                <div class="detail-label">Quantity</div>
                <div class="detail-value">${record.quantity} ${record.quantity > 1 ? 'pcs' : 'pc'}</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">Condition</div>
                <div class="detail-value">${record.condition}</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">Working Percentage</div>
                <div class="detail-value">${record.workingPercentage}%</div>
            </div>
            ${record.runtimeHours ? `
            <div class="detail-item">
                <div class="detail-label">Runtime Hours</div>
                <div class="detail-value">${record.runtimeHours} hrs</div>
            </div>
            ` : ''}
            <div class="detail-item">
                <div class="detail-label">Status</div>
                <div class="detail-value">
                    <span class="status-badge ${record.status.toLowerCase().replace(' ', '-')}">${record.status}</span>
                </div>
            </div>
            <div class="detail-item">
                <div class="detail-label">Date</div>
                <div class="detail-value">${formatDate(record.date)}</div>
            </div>
            ${record.receivedBy ? `
            <div class="detail-item">
                <div class="detail-label">Received By</div>
                <div class="detail-value">${record.receivedBy}</div>
            </div>
            ` : ''}
            ${record.vehicleNumber ? `
            <div class="detail-item">
                <div class="detail-label">Vehicle Number</div>
                <div class="detail-value">${record.vehicleNumber}</div>
            </div>
            ` : ''}
            ${record.driverName ? `
            <div class="detail-item">
                <div class="detail-label">Driver Name</div>
                <div class="detail-value">${record.driverName}</div>
            </div>
            ` : ''}
            ${record.remarks ? `
            <div class="detail-item detail-full">
                <div class="detail-label">Remarks</div>
                <div class="detail-value">${record.remarks}</div>
            </div>
            ` : ''}
            ${record.proofImage ? `
            <div class="detail-item detail-full">
                <div class="detail-label">Proof Image</div>
                <div class="detail-value">
                    <img src="./images/${record.proofImage}" alt="Proof" class="proof-image" onerror="this.src='https://via.placeholder.com/400x300?text=Proof+Image'">
                </div>
            </div>
            ` : ''}
        </div>
    `;

    document.getElementById('viewScrapModal').classList.add('active');
}

function closeViewScrapModal() {
    document.getElementById('viewScrapModal').classList.remove('active');
}

// ========================================================================== //
// GLOBAL SEARCH
// ========================================================================== //

function initializeGlobalSearch() {
    const searchInput = document.getElementById('globalSearchInput');
    const searchResults = document.getElementById('searchResults');
    const clearBtn = document.getElementById('clearSearch');

    if (!searchInput) return;

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.trim().toLowerCase();
        
        if (query.length > 0) {
            clearBtn.style.display = 'block';
            performScrapSearch(query);
        } else {
            clearBtn.style.display = 'none';
            searchResults.style.display = 'none';
        }
    });

    clearBtn.addEventListener('click', () => {
        searchInput.value = '';
        clearBtn.style.display = 'none';
        searchResults.style.display = 'none';
        filterScrapRecords('all');
    });

    document.addEventListener('click', (e) => {
        if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
            searchResults.style.display = 'none';
        }
    });
}

function performScrapSearch(query) {
    const results = [];
    
    SCRAP_DATA.scrapRecords.forEach(record => {
        if (record.id.toLowerCase().includes(query) || 
            record.productName.toLowerCase().includes(query) ||
            record.fromTo.toLowerCase().includes(query) ||
            record.condition.toLowerCase().includes(query)) {
            results.push({
                type: 'scrap',
                icon: 'fas fa-recycle',
                title: record.id,
                subtitle: `${record.productName} - ${record.type}`,
                data: record
            });
        }
    });

    displaySearchResults(results, query);
}

function displaySearchResults(results, query) {
    const searchResults = document.getElementById('searchResults');
    
    if (results.length === 0) {
        searchResults.innerHTML = `
            <div class="search-no-results">
                <i class="fas fa-search"></i>
                <p>No results found for "${query}"</p>
            </div>
        `;
        searchResults.style.display = 'block';
        return;
    }

    searchResults.innerHTML = results.map(result => `
        <div class="search-result-item" onclick='handleScrapSearchClick(${JSON.stringify(result.data.id)})'>
            <div class="search-result-icon">
                <i class="${result.icon}"></i>
            </div>
            <div class="search-result-content">
                <div class="search-result-title">${result.title}</div>
                <div class="search-result-subtitle">${result.subtitle}</div>
            </div>
        </div>
    `).join('');
    
    searchResults.style.display = 'block';
}

function handleScrapSearchClick(scrapId) {
    const searchResults = document.getElementById('searchResults');
    viewScrapDetails(scrapId);
    searchResults.style.display = 'none';
}

// ========================================================================== //
// DATE FILTERS
// ========================================================================== //

function initializeDateFilters() {
    const fromDate = document.getElementById('fromDate');
    const toDate = document.getElementById('toDate');
    
    if (fromDate && toDate) {
        fromDate.addEventListener('change', filterByDateRange);
        toDate.addEventListener('change', filterByDateRange);
    }
}

function filterByDateRange() {
    const fromDate = document.getElementById('fromDate').value;
    const toDate = document.getElementById('toDate').value;
    
    if (!fromDate && !toDate) {
        filterScrapRecords(currentFilter);
        return;
    }

    const from = fromDate ? new Date(fromDate) : new Date('2000-01-01');
    const to = toDate ? new Date(toDate) : new Date('2099-12-31');

    filteredRecords = SCRAP_DATA.scrapRecords.filter(record => {
        const recordDate = new Date(record.date);
        return recordDate >= from && recordDate <= to;
    });

    // Apply current filter on top of date filter
    if (currentFilter !== 'all') {
        if (currentFilter === 'scrap-in') {
            filteredRecords = filteredRecords.filter(r => r.type === 'Scrap In');
        } else if (currentFilter === 'scrap-out') {
            filteredRecords = filteredRecords.filter(r => r.type === 'Scrap Out');
        } else if (currentFilter === 'in-warehouse') {
            filteredRecords = filteredRecords.filter(r => r.status === 'In Warehouse');
        } else if (currentFilter === 'disposed') {
            filteredRecords = filteredRecords.filter(r => r.status === 'Disposed');
        }
    }

    currentPage = 1;
    updateScrapTable();
    showToast(`Filtered ${filteredRecords.length} records`, 'info');
}

// ========================================================================== //
// UTILITY FUNCTIONS
// ========================================================================== //

function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

function refreshScrapData() {
    showToast('Refreshing scrap data...', 'info');
    updateStatCards();
    filterScrapRecords(currentFilter);
    setTimeout(() => {
        showToast('Data refreshed successfully!', 'success');
    }, 500);
}

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    
    toast.className = 'toast';
    if (type) toast.classList.add(type);
    
    toastMessage.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function toggleMobileSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('open');
}

// Close sidebar when clicking outside on mobile
document.addEventListener('click', (e) => {
    const sidebar = document.getElementById('sidebar');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    
    if (window.innerWidth <= 768 && 
        !sidebar.contains(e.target) && 
        !mobileMenuBtn.contains(e.target) &&
        sidebar.classList.contains('open')) {
        sidebar.classList.remove('open');
    }
});
