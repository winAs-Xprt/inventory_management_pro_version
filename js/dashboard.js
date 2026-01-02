// ========================================================================== //
// DUMMY DATA - NO API CALLS
// ========================================================================== //

const DUMMY_DATA = {
    // Pending Product Requests (Extended to 21 items for pagination demo)
    pendingRequests: [
        { id: '#21', employee: 'admin', department: 'Operations', items: '"0" RING', quantity: '3 NO', status: 'approved', date: '10/13/2025', requestedBy: 'John Admin', priority: 'high', notes: 'Required for machinery maintenance' },
        { id: '#20', employee: 'CBM', department: 'Production', items: '"0" RING, "V" BELT', quantity: '7 NO', status: 'approved', date: '10/13/2025', requestedBy: 'Sarah CBM', priority: 'medium', notes: 'Production line components' },
        { id: '#19', employee: 'admin', department: 'Maintenance', items: '"0" RING', quantity: '5 NO', status: 'pending', date: '10/13/2025', requestedBy: 'Mike Admin', priority: 'high', notes: 'Urgent replacement needed' },
        { id: '#18', employee: 'CBM', department: 'Quality', items: '"0" RING', quantity: '1 NO', status: 'pending', date: '10/13/2025', requestedBy: 'Emily CBM', priority: 'low', notes: 'Testing equipment spare' },
        { id: '#17', employee: 'admin', department: 'Operations', items: '"0" RING', quantity: '1 NO', status: 'pending', date: '10/13/2025', requestedBy: 'Robert Admin', priority: 'medium', notes: 'Regular maintenance stock' },
        { id: '#16', employee: 'admin', department: 'Warehouse', items: '"0" RING', quantity: '1 NO', status: 'pending', date: '10/13/2025', requestedBy: 'Lisa Admin', priority: 'low', notes: 'Stock replenishment' },
        { id: '#15', employee: 'admin', department: 'Production', items: '"V" BELT', quantity: '5 NO', status: 'delivered', date: '9/26/2025', requestedBy: 'David Admin', priority: 'high', notes: 'Production equipment' },
        { id: '#14', employee: 'admin', department: 'Office', items: 'A4 sheet 2 box', quantity: '6 ton', status: 'delivered', date: '9/20/2025', requestedBy: 'Anna Admin', priority: 'low', notes: 'Office supplies' },
        { id: '#13', employee: 'CBM', department: 'Safety', items: 'Safety Equipment, Tools', quantity: '45 units', status: 'pending', date: '9/15/2025', requestedBy: 'Tom CBM', priority: 'critical', notes: 'New safety standards compliance' },
        { id: '#12', employee: 'admin', department: 'Maintenance', items: 'Spare Parts, Consumables', quantity: '30 units', status: 'approved', date: '9/10/2025', requestedBy: 'Jerry Admin', priority: 'medium', notes: 'Monthly maintenance' },
        { id: '#11', employee: 'CBM', department: 'Logistics', items: 'Packaging Materials', quantity: '120 units', status: 'pending', date: '9/05/2025', requestedBy: 'Kate CBM', priority: 'high', notes: 'Shipping requirements' },
        { id: '#10', employee: 'admin', department: 'Quality', items: 'Testing Equipment', quantity: '15 units', status: 'delivered', date: '8/28/2025', requestedBy: 'Mark Admin', priority: 'high', notes: 'Quality assurance tools' },
        { id: '#9', employee: 'CBM', department: 'Construction', items: 'Cement, Steel Rods', quantity: '150 bags', status: 'approved', date: '8/20/2025', requestedBy: 'Paul CBM', priority: 'critical', notes: 'Construction site materials' },
        { id: '#8', employee: 'admin', department: 'Warehouse', items: 'Granite, Blue Metal', quantity: '80 tons', status: 'pending', date: '8/15/2025', requestedBy: 'Rachel Admin', priority: 'medium', notes: 'Storage requirement' },
        { id: '#7', employee: 'CBM', department: 'Construction', items: 'M-Sand, River Sand', quantity: '95 tons', status: 'delivered', date: '8/10/2025', requestedBy: 'Steve CBM', priority: 'high', notes: 'Foundation work' },
        { id: '#6', employee: 'admin', department: 'Operations', items: 'Limestone Blocks', quantity: '67 units', status: 'approved', date: '8/05/2025', requestedBy: 'Nancy Admin', priority: 'medium', notes: 'Building materials' },
        { id: '#5', employee: 'CBM', department: 'Electrical', items: 'Electronics, Tools', quantity: '54 units', status: 'pending', date: '7/30/2025', requestedBy: 'Oliver CBM', priority: 'high', notes: 'Electrical maintenance' },
        { id: '#4', employee: 'admin', department: 'Warehouse', items: 'Brickbats, Pebbles', quantity: '38 tons', status: 'delivered', date: '7/25/2025', requestedBy: 'Sophie Admin', priority: 'low', notes: 'Landscaping materials' },
        { id: '#3', employee: 'CBM', department: 'Operations', items: 'Crusher Dust, Laterite', quantity: '72 tons', status: 'approved', date: '7/20/2025', requestedBy: 'Henry CBM', priority: 'medium', notes: 'Road base materials' },
        { id: '#2', employee: 'admin', department: 'Maintenance', items: 'Hydraulic Oil, Grease', quantity: '25 liters', status: 'pending', date: '7/15/2025', requestedBy: 'Grace Admin', priority: 'high', notes: 'Equipment lubrication' },
        { id: '#1', employee: 'CBM', department: 'Fabrication', items: 'Welding Rods, Gas', quantity: '100 units', status: 'delivered', date: '7/10/2025', requestedBy: 'Frank CBM', priority: 'critical', notes: 'Welding operations' }
    ],

    // Purchase Orders
    purchaseOrders: [
        { poNumber: 'PO-2025-101', vendor: 'ABC Suppliers', vendorContact: '+91 98765 43210', items: 'Cement, Steel Rods, Aggregates', itemsList: ['Cement - 50 bags', 'Steel Rods - 100 units', 'Aggregates - 10 tons'], amount: 125000, status: 'delivered', date: '2025-12-23', timestamp: new Date('2025-12-23T10:30:00'), deliveryAddress: 'Warehouse A, Site 1', paymentTerms: 'Net 30 days' },
        { poNumber: 'PO-2025-102', vendor: 'XYZ Materials', vendorContact: '+91 98765 43211', items: 'Granite, Blue Metal', itemsList: ['Granite - 20 tons', 'Blue Metal - 15 tons'], amount: 85000, status: 'in-transit', date: '2025-12-23', timestamp: new Date('2025-12-23T09:15:00'), deliveryAddress: 'Warehouse B, Site 2', paymentTerms: 'Advance payment' },
        { poNumber: 'PO-2025-103', vendor: 'Global Trading', vendorContact: '+91 98765 43212', items: 'Safety Equipment, Tools', itemsList: ['Safety Helmets - 50', 'Safety Shoes - 40 pairs', 'Hand Tools - 30 sets'], amount: 45000, status: 'delivered', date: '2025-12-22', timestamp: new Date('2025-12-22T14:20:00'), deliveryAddress: 'Main Office', paymentTerms: 'Net 45 days' },
        { poNumber: 'PO-2025-104', vendor: 'Prime Vendors', vendorContact: '+91 98765 43213', items: 'Packaging Materials', itemsList: ['Carton Boxes - 500', 'Bubble Wrap - 100 rolls', 'Tape - 200 rolls'], amount: 32000, status: 'pending', date: '2025-12-22', timestamp: new Date('2025-12-22T11:45:00'), deliveryAddress: 'Warehouse C', paymentTerms: 'Net 30 days' },
        { poNumber: 'PO-2025-105', vendor: 'Elite Supply', vendorContact: '+91 98765 43214', items: 'Spare Parts, Consumables', itemsList: ['Bearings - 20', 'Bolts & Nuts - 500', 'Washers - 1000'], amount: 28000, status: 'delivered', date: '2025-12-21', timestamp: new Date('2025-12-21T16:30:00'), deliveryAddress: 'Maintenance Dept', paymentTerms: 'COD' },
        { poNumber: 'PO-2025-106', vendor: 'ABC Suppliers', vendorContact: '+91 98765 43210', items: 'M-Sand, River Sand', itemsList: ['M-Sand - 30 tons', 'River Sand - 25 tons'], amount: 95000, status: 'in-transit', date: '2025-12-21', timestamp: new Date('2025-12-21T10:00:00'), deliveryAddress: 'Site 3', paymentTerms: 'Net 30 days' },
        { poNumber: 'PO-2025-107', vendor: 'XYZ Materials', vendorContact: '+91 98765 43211', items: 'Limestone Blocks', itemsList: ['Limestone Blocks - 500 units'], amount: 67000, status: 'delivered', date: '2025-12-20', timestamp: new Date('2025-12-20T13:15:00'), deliveryAddress: 'Site 4', paymentTerms: 'Advance payment' },
        { poNumber: 'PO-2025-108', vendor: 'Global Trading', vendorContact: '+91 98765 43212', items: 'Electronics, Tools', itemsList: ['Multimeters - 10', 'Screwdrivers - 50', 'Pliers - 30'], amount: 54000, status: 'delivered', date: '2025-12-19', timestamp: new Date('2025-12-19T15:45:00'), deliveryAddress: 'Electrical Dept', paymentTerms: 'Net 45 days' },
        { poNumber: 'PO-2025-109', vendor: 'Prime Vendors', vendorContact: '+91 98765 43213', items: 'Brickbats, Pebbles', itemsList: ['Brickbats - 10 tons', 'Pebbles - 8 tons'], amount: 38000, status: 'delivered', date: '2025-12-18', timestamp: new Date('2025-12-18T09:30:00'), deliveryAddress: 'Site 5', paymentTerms: 'Net 30 days' },
        { poNumber: 'PO-2025-110', vendor: 'Elite Supply', vendorContact: '+91 98765 43214', items: 'Crusher Dust, Laterite', itemsList: ['Crusher Dust - 20 tons', 'Laterite - 15 tons'], amount: 72000, status: 'delivered', date: '2025-12-17', timestamp: new Date('2025-12-17T11:20:00'), deliveryAddress: 'Site 6', paymentTerms: 'COD' }
    ],

    // Recent Activities
    recentActivities: [
        { type: 'purchase', title: 'Purchase Order PO-2025-101 Delivered', description: 'Amount: ₹1,25,000', time: '2 hours ago', icon: 'fas fa-shopping-cart', iconType: 'success' },
        { type: 'stock', title: 'Stock In: Cement - 50 bags', description: 'Added to warehouse A', time: '3 hours ago', icon: 'fas fa-arrow-down', iconType: 'success' },
        { type: 'request', title: 'New Product Request #19', description: 'O Ring requested', time: '5 hours ago', icon: 'fas fa-clipboard-list', iconType: 'info' },
        { type: 'stock', title: 'Stock Out: Steel Rods - 30 units', description: 'Issued to Site A', time: '6 hours ago', icon: 'fas fa-arrow-up', iconType: 'warning' },
        { type: 'purchase', title: 'Purchase Order PO-2025-102 In Transit', description: 'Expected delivery: Tomorrow', time: '8 hours ago', icon: 'fas fa-truck', iconType: 'info' },
        { type: 'alert', title: 'Low Stock Alert: Granite', description: 'Current stock: 15 units', time: '10 hours ago', icon: 'fas fa-exclamation-triangle', iconType: 'warning' }
    ],

    // Notifications
    notifications: [
        { title: 'Critical Stock Alert', body: 'Cement stock below critical level', priority: 'critical', time: '1 hour ago' },
        { title: 'Pending Approval', body: '3 purchase requests awaiting approval', priority: 'high', time: '2 hours ago' },
        { title: 'Delivery Update', body: 'PO-2025-102 will arrive today', priority: 'medium', time: '4 hours ago' },
        { title: 'Low Stock Warning', body: 'Steel Rods inventory is running low', priority: 'high', time: '5 hours ago' },
        { title: 'Quality Check Required', body: 'Recent delivery needs inspection', priority: 'medium', time: '6 hours ago' },
        { title: 'System Update', body: 'Inventory system updated successfully', priority: 'normal', time: '1 day ago' }
    ],

    // Chart Data
    stockDistribution: [
        { category: 'Raw Materials', quantity: 3245, color: '#1dd1a1' },
        { category: 'Finished Goods', quantity: 2890, color: '#667eea' },
        { category: 'Tools & Equipment', quantity: 1870, color: '#4fd1c7' },
        { category: 'Consumables', quantity: 1654, color: '#ffa726' },
        { category: 'Safety Equipment', quantity: 987, color: '#ff6b6b' },
        { category: 'Packaging', quantity: 756, color: '#ec407a' },
        { category: 'Spare Parts', quantity: 645, color: '#42a5f5' },
        { category: 'Others', quantity: 500, color: '#ab47bc' }
    ],

    purchaseTrends: [
        { date: '2025-11-17', amount: 650000 },
        { date: '2025-11-24', amount: 720000 },
        { date: '2025-12-01', amount: 680000 },
        { date: '2025-12-08', amount: 840000 },
        { date: '2025-12-15', amount: 790000 },
        { date: '2025-12-22', amount: 850000 }
    ],

    topVendors: [
        { name: 'ABC Suppliers', rating: 4.8 },
        { name: 'XYZ Materials', rating: 4.5 },
        { name: 'Global Trading', rating: 4.3 },
        { name: 'Prime Vendors', rating: 4.1 },
        { name: 'Elite Supply', rating: 3.9 }
    ]
};

// ========================================================================== //
// GLOBAL VARIABLES
// ========================================================================== //

let currentPeriod = 'month';
let currentPurchaseFilter = 'month';
let chartInstances = {};
let currentPage = 1;
let pageSize = 10;
let filteredRequests = [];
let currentRequestId = null;
let currentPONumber = null;

// ========================================================================== //
// INITIALIZATION
// ========================================================================== //

document.addEventListener('DOMContentLoaded', () => {
    checkAuthentication();
    initializeDashboard();
    initializeGlobalSearch();
    initializeDateFilters();
    showToast('Welcome to Dashboard!');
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
// INITIALIZE DASHBOARD
// ========================================================================== //

function initializeDashboard() {
    updateStatCards();
    updateRequestsTable();
    updatePurchaseOrders();
    updateRecentActivities();
    updateNotifications();
    initializeCharts();
}

// ========================================================================== //
// UPDATE STAT CARDS (ALL COUNTS FROM JS)
// ========================================================================== //

function updateStatCards() {
    // Calculate Stock In/Out
    const stockIn = 1245;
    const stockOut = 856;
    const netFlow = ((stockIn - stockOut) / stockIn * 100).toFixed(1);
    
    document.getElementById('stockInValue').textContent = stockIn.toLocaleString();
    document.getElementById('stockOutValue').textContent = stockOut.toLocaleString();
    document.getElementById('stockFlowChange').innerHTML = `
        <i class="fas fa-arrow-up"></i>
        <span>${netFlow}% net inflow</span>
    `;

    // Calculate Total Purchases
    const totalPurchases = DUMMY_DATA.purchaseOrders.reduce((sum, po) => sum + po.amount, 0);
    const growth = 18.2;
    
    document.getElementById('purchaseValue').textContent = formatCurrency(totalPurchases);
    document.getElementById('purchaseChange').innerHTML = `
        <i class="fas fa-arrow-up"></i>
        <span>${growth}% growth</span>
    `;
    document.getElementById('purchaseChange').className = 'stat-change positive';

    // Calculate Pending Requests
    const pendingCount = DUMMY_DATA.pendingRequests.filter(r => r.status === 'pending').length;
    const newToday = 3;
    
    document.getElementById('pendingValue').textContent = pendingCount;
    document.getElementById('pendingChange').innerHTML = `
        <i class="fas fa-exclamation-circle"></i>
        <span>+${newToday} New Today</span>
    `;
    document.getElementById('pendingChange').className = 'stat-change warning';

    // Low Stock Alerts
    const lowStockCount = 8;
    const criticalCount = 3;
    
    document.getElementById('lowStockValue').textContent = lowStockCount;
    document.getElementById('lowStockChange').innerHTML = `
        <i class="fas fa-exclamation-triangle"></i>
        <span>${criticalCount} Critical</span>
    `;
    document.getElementById('lowStockChange').className = 'stat-change negative';
}

// ========================================================================== //
// GLOBAL SEARCH FUNCTIONALITY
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
            performSearch(query);
        } else {
            clearBtn.style.display = 'none';
            searchResults.style.display = 'none';
        }
    });

    clearBtn.addEventListener('click', () => {
        searchInput.value = '';
        clearBtn.style.display = 'none';
        searchResults.style.display = 'none';
        
        filteredRequests = [];
        currentPage = 1;
        updateRequestsTable();
    });

    document.addEventListener('click', (e) => {
        if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
            searchResults.style.display = 'none';
        }
    });
}

function performSearch(query) {
    const results = [];
    
    DUMMY_DATA.pendingRequests.forEach(req => {
        if (req.id.toLowerCase().includes(query) || 
            req.employee.toLowerCase().includes(query) ||
            req.items.toLowerCase().includes(query)) {
            results.push({
                type: 'request',
                icon: 'fas fa-clipboard-list',
                title: req.id,
                subtitle: `${req.employee} - ${req.items.substring(0, 30)}...`,
                data: req
            });
        }
    });

    DUMMY_DATA.purchaseOrders.forEach(po => {
        if (po.poNumber.toLowerCase().includes(query) || 
            po.vendor.toLowerCase().includes(query) ||
            po.items.toLowerCase().includes(query)) {
            results.push({
                type: 'purchase',
                icon: 'fas fa-shopping-cart',
                title: po.poNumber,
                subtitle: `${po.vendor} - ${formatCurrency(po.amount)}`,
                data: po
            });
        }
    });

    DUMMY_DATA.topVendors.forEach(vendor => {
        if (vendor.name.toLowerCase().includes(query)) {
            results.push({
                type: 'vendor',
                icon: 'fas fa-store',
                title: vendor.name,
                subtitle: `Rating: ${vendor.rating}/5`,
                data: vendor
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

    searchResults.innerHTML = results.map((result, index) => `
        <div class="search-result-item" onclick='handleSearchResultClick(${JSON.stringify(result).replace(/'/g, "&#39;")})'>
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

function handleSearchResultClick(result) {
    const searchResults = document.getElementById('searchResults');
    
    if (result.type === 'request') {
        filteredRequests = DUMMY_DATA.pendingRequests.filter(r => r.id === result.data.id);
        currentPage = 1;
        updateRequestsTable();
        showToast(`Showing request: ${result.title}`, 'info');
    } else if (result.type === 'purchase') {
        viewPurchaseOrder(result.data.poNumber);
    } else if (result.type === 'vendor') {
        showToast(`Viewing vendor: ${result.title}`, 'info');
    }
    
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
        filteredRequests = [];
    } else {
        filteredRequests = DUMMY_DATA.pendingRequests.filter(req => {
            const reqDate = new Date(req.date);
            const from = fromDate ? new Date(fromDate) : new Date('2000-01-01');
            const to = toDate ? new Date(toDate) : new Date('2099-12-31');
            
            return reqDate >= from && reqDate <= to;
        });
    }
    
    currentPage = 1;
    updateRequestsTable();
    showToast(`Filtered ${filteredRequests.length > 0 ? filteredRequests.length : DUMMY_DATA.pendingRequests.length} requests`, 'info');
}

// ========================================================================== //
// UPDATE REQUESTS TABLE WITH PAGINATION
// ========================================================================== //

function updateRequestsTable() {
    const tbody = document.getElementById('requestsTableBody');
    if (!tbody) return;

    const dataToDisplay = filteredRequests.length > 0 ? filteredRequests : DUMMY_DATA.pendingRequests;
    
    const totalItems = dataToDisplay.length;
    const totalPages = Math.ceil(totalItems / pageSize);
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = Math.min(startIndex + pageSize, totalItems);
    const currentPageData = dataToDisplay.slice(startIndex, endIndex);

    tbody.innerHTML = currentPageData.map(req => `
        <tr>
            <td><strong>${req.id}</strong></td>
            <td>${req.employee}</td>
            <td>${req.items}</td>
            <td>${req.quantity}</td>
            <td><span class="status-badge ${req.status}">${req.status.toUpperCase()}</span></td>
            <td>${req.date}</td>
            <td>
                <button class="action-btn" onclick="viewRequest('${req.id}')">
                    <i class="fas fa-eye"></i>
                    View
                </button>
            </td>
        </tr>
    `).join('');

    updatePagination(totalItems, totalPages);
}

function updatePagination(totalItems, totalPages) {
    const paginationInfo = document.getElementById('paginationInfo');
    const paginationNumbers = document.getElementById('paginationNumbers');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    const start = (currentPage - 1) * pageSize + 1;
    const end = Math.min(currentPage * pageSize, totalItems);
    paginationInfo.textContent = `Showing ${start}-${end} of ${totalItems} requests`;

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
    updateRequestsTable();
}

function previousPage() {
    if (currentPage > 1) {
        currentPage--;
        updateRequestsTable();
    }
}

function nextPage() {
    const dataToDisplay = filteredRequests.length > 0 ? filteredRequests : DUMMY_DATA.pendingRequests;
    const totalPages = Math.ceil(dataToDisplay.length / pageSize);
    if (currentPage < totalPages) {
        currentPage++;
        updateRequestsTable();
    }
}

// ========================================================================== //
// VIEW REQUEST MODAL WITH APPROVE/REJECT
// ========================================================================== //

function viewRequest(id) {
    const request = DUMMY_DATA.pendingRequests.find(r => r.id === id);
    if (!request) return;

    currentRequestId = id;

    const modalBody = document.getElementById('requestModalBody');
    
    // Check if request has rejection reason
    const rejectionSection = request.rejectionReason ? `
        <div style="background: var(--error-light); padding: 16px; border-radius: var(--border-radius); border-left: 4px solid var(--error); margin-bottom: 20px;">
            <div style="font-size: 13px; font-weight: 700; color: var(--error); margin-bottom: 8px; display: flex; align-items: center; gap: 8px;">
                <i class="fas fa-exclamation-triangle"></i>
                Rejection Reason
            </div>
            <div style="font-size: 13px; color: var(--text-primary); line-height: 1.6;">${request.rejectionReason}</div>
        </div>
    ` : '';

    modalBody.innerHTML = `
        <div class="modal-info-grid">
            <div class="modal-info-item">
                <div class="modal-info-label">Request ID</div>
                <div class="modal-info-value">${request.id}</div>
            </div>
            <div class="modal-info-item">
                <div class="modal-info-label">Status</div>
                <div class="modal-info-value">
                    <span class="status-badge ${request.status}">${request.status.toUpperCase()}</span>
                </div>
            </div>
            <div class="modal-info-item">
                <div class="modal-info-label">Employee</div>
                <div class="modal-info-value">${request.employee}</div>
            </div>
            <div class="modal-info-item">
                <div class="modal-info-label">Department</div>
                <div class="modal-info-value">${request.department}</div>
            </div>
            <div class="modal-info-item">
                <div class="modal-info-label">Requested By</div>
                <div class="modal-info-value">${request.requestedBy}</div>
            </div>
            <div class="modal-info-item">
                <div class="modal-info-label">Request Date</div>
                <div class="modal-info-value">${request.date}</div>
            </div>
            <div class="modal-info-item">
                <div class="modal-info-label">Priority</div>
                <div class="modal-info-value">
                    <span class="status-badge ${request.priority === 'critical' ? 'denied' : request.priority === 'high' ? 'pending' : 'approved'}">
                        ${request.priority.toUpperCase()}
                    </span>
                </div>
            </div>
            <div class="modal-info-item">
                <div class="modal-info-label">Quantity</div>
                <div class="modal-info-value">${request.quantity}</div>
            </div>
        </div>

        ${rejectionSection}

        <div class="modal-section">
            <div class="modal-section-title">
                <i class="fas fa-box"></i>
                Items Requested
            </div>
            <div class="modal-list">
                <div class="modal-list-item">
                    <span>${request.items}</span>
                    <strong>${request.quantity}</strong>
                </div>
            </div>
        </div>

        <div class="modal-section">
            <div class="modal-section-title">
                <i class="fas fa-sticky-note"></i>
                Notes
            </div>
            <div class="modal-list">
                <p style="padding: 12px; margin: 0; color: var(--text-secondary);">${request.notes}</p>
            </div>
        </div>

        <div class="modal-footer" style="margin-top: 20px; padding: 0; border: none; background: transparent; display: flex; gap: 10px; justify-content: flex-end;">
            ${request.status === 'pending' ? `
                <button class="modal-btn" style="background: linear-gradient(135deg, var(--error), #c0392b); color: var(--text-inverse); padding: 10px 20px; border: none; border-radius: var(--border-radius); font-size: 14px; font-weight: 600; cursor: pointer; display: flex; align-items: center; gap: 6px; transition: var(--transition);" onclick="openRejectModal()" onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='var(--shadow-lg)'" onmouseout="this.style.transform=''; this.style.boxShadow=''">
                    <i class="fas fa-times-circle"></i>
                    Reject Request
                </button>
                <button class="modal-btn" style="background: linear-gradient(135deg, var(--success), #00a085); color: var(--text-inverse); padding: 10px 20px; border: none; border-radius: var(--border-radius); font-size: 14px; font-weight: 600; cursor: pointer; display: flex; align-items: center; gap: 6px; transition: var(--transition);" onclick="approveRequest()" onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='var(--shadow-lg)'" onmouseout="this.style.transform=''; this.style.boxShadow=''">
                    <i class="fas fa-check-circle"></i>
                    Approve Request
                </button>
            ` : request.status === 'approved' ? `
                <button class="modal-btn" style="background: var(--success-light); color: var(--success); padding: 10px 20px; border: none; border-radius: var(--border-radius); font-size: 14px; font-weight: 600; cursor: not-allowed; display: flex; align-items: center; gap: 6px; opacity: 0.6;">
                    <i class="fas fa-check-circle"></i>
                    Already Approved
                </button>
            ` : `
                <button class="modal-btn" style="background: var(--error-light); color: var(--error); padding: 10px 20px; border: none; border-radius: var(--border-radius); font-size: 14px; font-weight: 600; cursor: not-allowed; display: flex; align-items: center; gap: 6px; opacity: 0.6;">
                    <i class="fas fa-times-circle"></i>
                    Already Rejected
                </button>
            `}
            <button class="modal-btn modal-btn-secondary" onclick="closeRequestModal()">
                <i class="fas fa-times"></i>
                Close
            </button>
        </div>
    `;

    document.getElementById('requestModal').classList.add('active');
}

function closeRequestModal() {
    document.getElementById('requestModal').classList.remove('active');
    currentRequestId = null;
}

function approveRequest() {
    if (!currentRequestId) return;

    const request = DUMMY_DATA.pendingRequests.find(r => r.id === currentRequestId);
    if (request) {
        request.status = 'approved';
        delete request.rejectionReason;
        updateRequestsTable();
        updateStatCards();
        closeRequestModal();
        showToast(`Request ${currentRequestId} approved successfully!`, 'success');
    }
}

// ========================================================================== //
// REJECT FUNCTIONALITY WITH REASON
// ========================================================================== //

function openRejectModal() {
    document.getElementById('rejectModal').classList.add('active');
    document.getElementById('rejectReason').value = '';
}

function closeRejectModal() {
    document.getElementById('rejectModal').classList.remove('active');
    document.getElementById('rejectReason').value = '';
}

function confirmReject() {
    const reason = document.getElementById('rejectReason').value.trim();
    
    if (!reason) {
        showToast('Please provide a rejection reason', 'error');
        return;
    }

    if (!currentRequestId) return;

    const request = DUMMY_DATA.pendingRequests.find(r => r.id === currentRequestId);
    if (request) {
        request.status = 'denied';
        request.rejectionReason = reason;
        updateRequestsTable();
        updateStatCards();
        closeRejectModal();
        closeRequestModal();
        showToast(`Request ${currentRequestId} rejected`, 'error');
    }
}

// ========================================================================== //
// PURCHASE ORDERS SECTION
// ========================================================================== //

function updatePurchaseOrders() {
    const tbody = document.getElementById('purchasesTableBody');
    if (!tbody) return;

    const filteredOrders = filterPurchasesByPeriod(DUMMY_DATA.purchaseOrders);

    tbody.innerHTML = filteredOrders.slice(0, 10).map(po => `
        <tr>
            <td><strong>${po.poNumber}</strong></td>
            <td>${po.vendor}</td>
            <td>${po.items}</td>
            <td><strong>${formatCurrency(po.amount)}</strong></td>
            <td><span class="status-badge ${po.status}">${po.status.replace('-', ' ').toUpperCase()}</span></td>
            <td>${po.date}</td>
            <td>
                <button class="action-btn" onclick="viewPurchaseOrder('${po.poNumber}')">
                    <i class="fas fa-eye"></i>
                    View
                </button>
            </td>
        </tr>
    `).join('');
}

function filterPurchasesByPeriod(orders) {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);

    return orders.filter(po => {
        const poDate = po.timestamp;
        
        switch(currentPurchaseFilter) {
            case 'day':
                return poDate >= today;
            case 'week':
                return poDate >= weekAgo;
            case 'month':
                return poDate >= monthAgo;
            default:
                return true;
        }
    });
}

function filterPurchases(period) {
    currentPurchaseFilter = period;
    
    document.querySelectorAll('.filter-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelector(`[data-filter="${period}"]`).classList.add('active');
    
    updatePurchaseOrders();
    showToast(`Showing purchases for: ${period}`, 'info');
}

// ========================================================================== //
// VIEW PURCHASE ORDER MODAL
// ========================================================================== //

function viewPurchaseOrder(poNumber) {
    const po = DUMMY_DATA.purchaseOrders.find(p => p.poNumber === poNumber);
    if (!po) return;

    currentPONumber = poNumber;

    const modalBody = document.getElementById('purchaseModalBody');
    modalBody.innerHTML = `
        <div class="modal-info-grid">
            <div class="modal-info-item">
                <div class="modal-info-label">PO Number</div>
                <div class="modal-info-value">${po.poNumber}</div>
            </div>
            <div class="modal-info-item">
                <div class="modal-info-label">Status</div>
                <div class="modal-info-value">
                    <span class="status-badge ${po.status}">${po.status.replace('-', ' ').toUpperCase()}</span>
                </div>
            </div>
            <div class="modal-info-item">
                <div class="modal-info-label">Vendor</div>
                <div class="modal-info-value">${po.vendor}</div>
            </div>
            <div class="modal-info-item">
                <div class="modal-info-label">Contact</div>
                <div class="modal-info-value">${po.vendorContact}</div>
            </div>
            <div class="modal-info-item">
                <div class="modal-info-label">Order Date</div>
                <div class="modal-info-value">${po.date}</div>
            </div>
            <div class="modal-info-item">
                <div class="modal-info-label">Total Amount</div>
                <div class="modal-info-value" style="color: var(--brand-primary); font-size: 16px;">${formatCurrency(po.amount)}</div>
            </div>
        </div>

        <div class="modal-section">
            <div class="modal-section-title">
                <i class="fas fa-box"></i>
                Items Ordered
            </div>
            <div class="modal-list">
                ${po.itemsList.map(item => `
                    <div class="modal-list-item">
                        <span><i class="fas fa-check-circle" style="color: var(--success); margin-right: 8px;"></i>${item}</span>
                    </div>
                `).join('')}
            </div>
        </div>

        <div class="modal-section">
            <div class="modal-section-title">
                <i class="fas fa-info-circle"></i>
                Additional Information
            </div>
            <div class="modal-list">
                <div class="modal-list-item">
                    <span><strong>Delivery Address:</strong></span>
                    <span>${po.deliveryAddress}</span>
                </div>
                <div class="modal-list-item">
                    <span><strong>Payment Terms:</strong></span>
                    <span>${po.paymentTerms}</span>
                </div>
            </div>
        </div>
    `;

    document.getElementById('purchaseModal').classList.add('active');
}

function closePurchaseModal() {
    document.getElementById('purchaseModal').classList.remove('active');
    currentPONumber = null;
}

function printPurchaseOrder() {
    if (!currentPONumber) return;
    
    showToast(`Printing purchase order ${currentPONumber}...`, 'info');
    
    setTimeout(() => {
        showToast('Print job sent successfully!', 'success');
    }, 1000);
}

// ========================================================================== //
// RECENT ACTIVITIES
// ========================================================================== //

function updateRecentActivities() {
    const container = document.getElementById('recentActivitiesContainer');
    if (!container) return;

    container.innerHTML = DUMMY_DATA.recentActivities.map(activity => `
        <div class="activity-item">
            <div class="activity-icon ${activity.iconType}">
                <i class="${activity.icon}"></i>
            </div>
            <div class="activity-content">
                <div class="activity-title">${activity.title}</div>
                <div class="activity-time">${activity.description} • ${activity.time}</div>
            </div>
        </div>
    `).join('');
}

// ========================================================================== //
// NOTIFICATIONS
// ========================================================================== //

function updateNotifications() {
    const container = document.getElementById('notificationsContainer');
    if (!container) return;

    container.innerHTML = DUMMY_DATA.notifications.map(notification => `
        <div class="activity-item">
            <div class="activity-icon ${notification.priority === 'critical' ? 'critical' : notification.priority === 'high' ? 'warning' : 'info'}">
                <i class="fas ${notification.priority === 'critical' ? 'fa-exclamation-triangle' : notification.priority === 'high' ? 'fa-exclamation-circle' : 'fa-bell'}"></i>
            </div>
            <div class="activity-content">
                <div class="activity-title">${notification.title}</div>
                <div class="activity-time">${notification.body} • ${notification.time}</div>
            </div>
        </div>
    `).join('');
}

// ========================================================================== //
// CHARTS INITIALIZATION
// ========================================================================== //

function initializeCharts() {
    initializeStockDistributionChart();
    initializePurchaseTrendChart();
    initializeVendorPerformanceChart();
}

function initializeStockDistributionChart() {
    const ctx = document.getElementById('stockDistributionChart');
    if (!ctx) return;

    if (chartInstances.stockDistribution) {
        chartInstances.stockDistribution.destroy();
    }

    const labels = DUMMY_DATA.stockDistribution.map(item => item.category);
    const data = DUMMY_DATA.stockDistribution.map(item => item.quantity);
    const colors = DUMMY_DATA.stockDistribution.map(item => item.color);

    const total = data.reduce((a, b) => a + b, 0);
    document.getElementById('stockDistTotal').textContent = `${total.toLocaleString()} Items`;
    document.getElementById('stockDistCategories').textContent = `${labels.length} categories`;

    chartInstances.stockDistribution = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: colors,
                borderWidth: 2,
                borderColor: '#ffffff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    titleColor: '#2d3748',
                    bodyColor: '#4a5568',
                    borderColor: '#e2e8f0',
                    borderWidth: 1,
                    cornerRadius: 8,
                    padding: 10,
                    callbacks: {
                        label: function(context) {
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((context.parsed / total) * 100).toFixed(1);
                            return `${context.label}: ${context.parsed.toLocaleString()} (${percentage}%)`;
                        }
                    }
                }
            },
            cutout: '65%'
        }
    });

    createCustomLegend('stockDistributionLegend', labels, colors);
}

function initializePurchaseTrendChart() {
    const ctx = document.getElementById('purchaseTrendChart');
    if (!ctx) return;

    if (chartInstances.purchaseTrend) {
        chartInstances.purchaseTrend.destroy();
    }

    const labels = DUMMY_DATA.purchaseTrends.map(item => {
        const date = new Date(item.date);
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    });
    const data = DUMMY_DATA.purchaseTrends.map(item => item.amount);

    const currentValue = data[data.length - 1];
    const previousValue = data[data.length - 2];
    const growth = (((currentValue - previousValue) / previousValue) * 100).toFixed(1);

    document.getElementById('purchaseTrendValue').textContent = formatCurrency(currentValue);
    document.getElementById('purchaseTrendChange').innerHTML = `
        <span style="color: ${growth >= 0 ? 'rgb(17, 206, 17)' : 'rgb(231, 76, 60)'}">
            <i class="fas fa-arrow-${growth >= 0 ? 'up' : 'down'}"></i> ${Math.abs(growth)}% ${growth >= 0 ? 'growth' : 'decline'}
        </span>
    `;
    document.getElementById('currentPeriodValue').textContent = formatCurrency(currentValue);
    document.getElementById('previousPeriodValue').textContent = formatCurrency(previousValue);

    chartInstances.purchaseTrend = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Purchase Amount',
                data: data,
                borderColor: '#1dd1a1',
                backgroundColor: 'rgba(29, 209, 161, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#1dd1a1',
                pointBorderColor: '#ffffff',
                pointBorderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    titleColor: '#2d3748',
                    bodyColor: '#4a5568',
                    borderColor: '#e2e8f0',
                    borderWidth: 1,
                    cornerRadius: 8,
                    padding: 10,
                    callbacks: {
                        label: function(context) {
                            return `Amount: ${formatCurrency(context.parsed.y)}`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { color: 'rgba(226, 232, 240, 0.5)' },
                    ticks: {
                        color: '#64748b',
                        font: { size: 10 },
                        callback: function(value) {
                            return formatCurrency(value);
                        }
                    }
                },
                x: {
                    grid: { display: false },
                    ticks: {
                        color: '#64748b',
                        font: { size: 10 }
                    }
                }
            }
        }
    });
}

function initializeVendorPerformanceChart() {
    const ctx = document.getElementById('vendorPerformanceChart');
    if (!ctx) return;

    if (chartInstances.vendorPerformance) {
        chartInstances.vendorPerformance.destroy();
    }

    const labels = DUMMY_DATA.topVendors.map(vendor => vendor.name);
    const data = DUMMY_DATA.topVendors.map(vendor => vendor.rating * 20);
    const colors = ['#1dd1a1', '#667eea', '#4fd1c7', '#ffa726', '#ff6b6b'];

    const bestVendor = DUMMY_DATA.topVendors[0];
    document.getElementById('topVendorRating').textContent = `${(bestVendor.rating * 20).toFixed(0)}%`;
    document.getElementById('bestVendorName').textContent = bestVendor.name;
    document.getElementById('activeVendorsCount').textContent = `${DUMMY_DATA.topVendors.length} vendors`;

    chartInstances.vendorPerformance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['', '', '', '', ''],
            datasets: [{
                label: 'Performance Score',
                data: data,
                backgroundColor: colors,
                borderColor: colors,
                borderWidth: 1,
                borderRadius: 6,
                barThickness: 14
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.9)',
                    titleColor: '#ffffff',
                    bodyColor: '#ffffff',
                    cornerRadius: 8,
                    padding: 10,
                    callbacks: {
                        title: function(context) {
                            return labels[context[0].dataIndex];
                        },
                        label: function(context) {
                            return `Rating: ${(context.raw / 20).toFixed(1)}/5`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    display: true,
                    min: 0,
                    max: 100,
                    grid: { color: 'rgba(0, 0, 0, 0.05)' },
                    ticks: { display: false }
                },
                x: { display: false }
            }
        }
    });
}

function createCustomLegend(containerId, labels, colors) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = labels.map((label, index) => `
        <div class="legend-item">
            <div class="legend-color" style="background-color: ${colors[index]}"></div>
            <span>${label}</span>
        </div>
    `).join('');
}

// ========================================================================== //
// PERIOD CHANGE
// ========================================================================== //

function changePeriod() {
    const select = document.getElementById('periodSelect');
    currentPeriod = select.value;
    
    document.getElementById('purchaseTitle').textContent = 
        currentPeriod === 'day' ? 'Purchases Today' :
        currentPeriod === 'week' ? 'Purchases This Week' :
        currentPeriod === 'month' ? 'Purchases This Month' :
        'Purchases This Year';
    
    updateStatCards();
    initializeCharts();
    showToast(`Period changed to: ${currentPeriod}`, 'info');
}

// ========================================================================== //
// REFRESH DATA
// ========================================================================== //

function refreshData() {
    showToast('Refreshing dashboard...', 'info');
    
    setTimeout(() => {
        initializeDashboard();
        showToast('Dashboard refreshed!', 'success');
    }, 1000);
}

// ========================================================================== //
// MOBILE SIDEBAR TOGGLE
// ========================================================================== //

function toggleMobileSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('open');
}

document.addEventListener('click', (e) => {
    const sidebar = document.getElementById('sidebar');
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    
    if (window.innerWidth <= 768 && 
        sidebar && 
        !sidebar.contains(e.target) && 
        mobileBtn &&
        !mobileBtn.contains(e.target)) {
        sidebar.classList.remove('open');
    }
});

// Close modals when clicking outside
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-overlay')) {
        closeRequestModal();
        closeRejectModal();
        closePurchaseModal();
    }
});

// Keyboard shortcuts for modals
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeRequestModal();
        closeRejectModal();
        closePurchaseModal();
    }
});

// ========================================================================== //
// TOAST NOTIFICATION
// ========================================================================== //

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    
    if (!toast || !toastMessage) return;

    toastMessage.textContent = message;
    toast.classList.remove('error');
    
    if (type === 'error') {
        toast.classList.add('error');
    }
    
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ========================================================================== //
// UTILITY FUNCTIONS
// ========================================================================== //

function formatCurrency(amount) {
    if (amount >= 10000000) {
        return `₹${(amount / 10000000).toFixed(1)}Cr`;
    }
    if (amount >= 100000) {
        return `₹${(amount / 100000).toFixed(1)}L`;
    }
    if (amount >= 1000) {
        return `₹${(amount / 1000).toFixed(1)}K`;
    }
    return `₹${amount.toLocaleString()}`;
}
