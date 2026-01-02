/* ========================================================================== */
/* PURCHASE MANAGEMENT MODULE - JAVASCRIPT */
/* Professional Code with Enhanced Excel Export Functionality */
/* ========================================================================== */

/* ========================================================================== */
/* 1. GLOBAL VARIABLES & STATE MANAGEMENT */
/* ========================================================================== */

// Main data arrays
let purchaseOrders = [];
let vendors = [];
let products = [];
let grnRecords = [];
let auditTrail = [];

// UI State
let currentPage = 1;
let itemsPerPage = 10;
let totalPages = 1;
let filteredData = [];
let editingPOId = null;
let editingGRNId = null;

// Auto-increment counters
let poCounter = 1001;
let grnCounter = 2001;


/* ========================================================================== */
/* 2. DUMMY DATA INITIALIZATION */
/* ========================================================================== */

/**
 * Initialize all dummy data on page load
 */
function initializeDummyData() {
    // Vendors Data
    vendors = [
        {
            id: 'V001',
            vendorName: 'Tech Supplies India',
            phone: '+91 98765 43210',
            email: 'contact@techsupplies.in',
            address: 'Mumbai, Maharashtra'
        },
        {
            id: 'V002',
            vendorName: 'Elite Electronics',
            phone: '+91 87654 32109',
            email: 'sales@eliteelectronics.com',
            address: 'Delhi, India'
        },
        {
            id: 'V003',
            vendorName: 'Global Components Ltd',
            phone: '+91 76543 21098',
            email: 'info@globalcomponents.in',
            address: 'Bangalore, Karnataka'
        },
        {
            id: 'V004',
            vendorName: 'Premium Parts Co',
            phone: '+91 65432 10987',
            email: 'orders@premiumparts.com',
            address: 'Chennai, Tamil Nadu'
        },
        {
            id: 'V005',
            vendorName: 'Quality Hardware Store',
            phone: '+91 54321 09876',
            email: 'support@qualityhardware.in',
            address: 'Pune, Maharashtra'
        }
    ];

    // Products Data
    products = [
        {
            id: 'P001',
            productName: 'Laptop Dell Inspiron 15',
            category: 'Electronics',
            minQuantity: 5,
            currentStock: 3,
            autoGenerate: true,
            unitPrice: 45000
        },
        {
            id: 'P002',
            productName: 'Wireless Mouse Logitech',
            category: 'Accessories',
            minQuantity: 20,
            currentStock: 15,
            autoGenerate: true,
            unitPrice: 800
        },
        {
            id: 'P003',
            productName: 'USB Type-C Cable',
            category: 'Cables',
            minQuantity: 50,
            currentStock: 45,
            autoGenerate: false,
            unitPrice: 250
        },
        {
            id: 'P004',
            productName: 'External Hard Drive 1TB',
            category: 'Storage',
            minQuantity: 10,
            currentStock: 4,
            autoGenerate: true,
            unitPrice: 3500
        },
        {
            id: 'P005',
            productName: 'LED Monitor 24 inch',
            category: 'Electronics',
            minQuantity: 8,
            currentStock: 12,
            autoGenerate: false,
            unitPrice: 12000
        },
        {
            id: 'P006',
            productName: 'Keyboard Mechanical RGB',
            category: 'Accessories',
            minQuantity: 15,
            currentStock: 8,
            autoGenerate: true,
            unitPrice: 2500
        },
        {
            id: 'P007',
            productName: 'HDMI Cable 2.0',
            category: 'Cables',
            minQuantity: 30,
            currentStock: 25,
            autoGenerate: false,
            unitPrice: 400
        },
        {
            id: 'P008',
            productName: 'Webcam HD 1080p',
            category: 'Electronics',
            minQuantity: 12,
            currentStock: 2,
            autoGenerate: true,
            unitPrice: 2800
        }
    ];

    // Purchase Orders Data (Enhanced with pricing)
    purchaseOrders = [
        {
            id: 'PO001',
            poNumber: 'PO-2024-1001',
            grnNumber: 'GRN-2024-2001',
            purchaseDate: '2024-12-20',
            expectedDeliveryDate: '2024-12-27',
            vendorId: 'V001',
            vendorName: 'Tech Supplies India',
            products: [
                { productId: 'P001', productName: 'Laptop Dell Inspiron 15', orderedQty: 10, receivedQty: 10, unitPrice: 45000, discount: 2000 },
                { productId: 'P002', productName: 'Wireless Mouse Logitech', orderedQty: 25, receivedQty: 25, unitPrice: 800, discount: 50 }
            ],
            totalQuantity: 35,
            purchasePrice: 470000,
            discount: 22500,
            status: 'delivered',
            notes: 'Urgent order - needed for new employee setup',
            autoGenerated: false,
            starRatings: 5,
            createdDate: '2024-12-20'
        },
        {
            id: 'PO002',
            poNumber: 'PO-2024-1002',
            grnNumber: 'GRN-2024-2002',
            purchaseDate: '2024-12-22',
            expectedDeliveryDate: '2024-12-29',
            vendorId: 'V002',
            vendorName: 'Elite Electronics',
            products: [
                { productId: 'P004', productName: 'External Hard Drive 1TB', orderedQty: 15, receivedQty: 12, unitPrice: 3500, discount: 100 },
                { productId: 'P008', productName: 'Webcam HD 1080p', orderedQty: 20, receivedQty: 18, unitPrice: 2800, discount: 150 }
            ],
            totalQuantity: 30,
            purchasePrice: 108500,
            discount: 2650,
            status: 'delivered',
            notes: 'Backup storage for data center',
            autoGenerated: true,
            starRatings: 3,
            createdDate: '2024-12-22'
        },
        {
            id: 'PO003',
            poNumber: 'PO-2024-1003',
            grnNumber: null,
            purchaseDate: '2024-12-23',
            expectedDeliveryDate: '2024-12-30',
            vendorId: 'V003',
            vendorName: 'Global Components Ltd',
            products: [
                { productId: 'P005', productName: 'LED Monitor 24 inch', orderedQty: 12, receivedQty: 0, unitPrice: 12000, discount: 500 },
                { productId: 'P006', productName: 'Keyboard Mechanical RGB', orderedQty: 18, receivedQty: 0, unitPrice: 2500, discount: 100 }
            ],
            totalQuantity: 30,
            purchasePrice: 189000,
            discount: 7800,
            status: 'pending',
            notes: 'Office expansion project',
            autoGenerated: false,
            starRatings: 0,
            createdDate: '2024-12-23'
        },
        {
            id: 'PO004',
            poNumber: 'PO-2024-1004',
            grnNumber: null,
            purchaseDate: '2024-12-24',
            expectedDeliveryDate: '2024-12-31',
            vendorId: 'V004',
            vendorName: 'Premium Parts Co',
            products: [
                { productId: 'P003', productName: 'USB Type-C Cable', orderedQty: 50, receivedQty: 0, unitPrice: 250, discount: 10 }
            ],
            totalQuantity: 50,
            purchasePrice: 12500,
            discount: 500,
            status: 'approved',
            notes: 'Replacement cables for all departments',
            autoGenerated: false,
            starRatings: 0,
            createdDate: '2024-12-24'
        },
        {
            id: 'PO005',
            poNumber: 'PO-2024-1005',
            grnNumber: 'GRN-2024-2003',
            purchaseDate: '2024-12-25',
            expectedDeliveryDate: '2025-01-02',
            vendorId: 'V005',
            vendorName: 'Quality Hardware Store',
            products: [
                { productId: 'P007', productName: 'HDMI Cable 2.0', orderedQty: 40, receivedQty: 35, unitPrice: 400, discount: 20 }
            ],
            totalQuantity: 40,
            purchasePrice: 16000,
            discount: 800,
            status: 'delivered',
            notes: 'Conference room setup',
            autoGenerated: false,
            starRatings: 4,
            createdDate: '2024-12-25'
        },
        {
            id: 'PO006',
            poNumber: 'PO-2024-1006',
            grnNumber: null,
            purchaseDate: '2024-12-26',
            expectedDeliveryDate: '2025-01-05',
            vendorId: 'V001',
            vendorName: 'Tech Supplies India',
            products: [
                { productId: 'P001', productName: 'Laptop Dell Inspiron 15', orderedQty: 8, receivedQty: 0, unitPrice: 45000, discount: 1500 },
                { productId: 'P004', productName: 'External Hard Drive 1TB', orderedQty: 10, receivedQty: 0, unitPrice: 3500, discount: 100 }
            ],
            totalQuantity: 18,
            purchasePrice: 395000,
            discount: 13100,
            status: 'pending',
            notes: 'Auto-generated due to low stock',
            autoGenerated: true,
            starRatings: 0,
            createdDate: '2024-12-26'
        }
    ];

    // GRN Records Data
    grnRecords = [
        {
            id: 'GRN001',
            grnNumber: 'GRN-2024-2001',
            poNumber: 'PO-2024-1001',
            receivedDate: '2024-12-21',
            vehicleNumber: 'TN01AB1234',
            transportName: 'Blue Dart Express',
            lrNumber: 'BD123456789',
            products: [
                { productId: 'P001', productName: 'Laptop Dell Inspiron 15', orderedQty: 10, receivedQty: 10, status: 'received' },
                { productId: 'P002', productName: 'Wireless Mouse Logitech', orderedQty: 25, receivedQty: 25, status: 'received' }
            ],
            remarks: 'All products received in good condition',
            createdBy: 'Store Keeper - John Doe',
            createdDate: '2024-12-21'
        },
        {
            id: 'GRN002',
            grnNumber: 'GRN-2024-2002',
            poNumber: 'PO-2024-1002',
            receivedDate: '2024-12-23',
            vehicleNumber: 'MH02CD5678',
            transportName: 'TCI Freight',
            lrNumber: 'TCI987654321',
            products: [
                { productId: 'P004', productName: 'External Hard Drive 1TB', orderedQty: 15, receivedQty: 12, status: 'partial' },
                { productId: 'P008', productName: 'Webcam HD 1080p', orderedQty: 20, receivedQty: 18, status: 'partial' }
            ],
            remarks: '3 Hard Drives damaged during transit, 2 Webcams missing',
            createdBy: 'Store Keeper - Jane Smith',
            createdDate: '2024-12-23'
        },
        {
            id: 'GRN003',
            grnNumber: 'GRN-2024-2003',
            poNumber: 'PO-2024-1005',
            receivedDate: '2024-12-26',
            vehicleNumber: 'KA03EF9012',
            transportName: 'Delhivery Logistics',
            lrNumber: 'DL456789123',
            products: [
                { productId: 'P007', productName: 'HDMI Cable 2.0', orderedQty: 40, receivedQty: 35, status: 'partial' }
            ],
            remarks: '5 cables missing from shipment',
            createdBy: 'Store Keeper - Mike Johnson',
            createdDate: '2024-12-26'
        }
    ];

    // Audit Trail Data
    auditTrail = [
        {
            id: 'AUD001',
            poNumber: 'PO-2024-1002',
            grnNumber: 'GRN-2024-2002',
            productId: 'P004',
            productName: 'External Hard Drive 1TB',
            orderedQty: 15,
            receivedQty: 12,
            issueType: 'Damaged',
            remarks: '3 units damaged during transit - outer packaging broken',
            date: '2024-12-23',
            reportedBy: 'Jane Smith'
        },
        {
            id: 'AUD002',
            poNumber: 'PO-2024-1002',
            grnNumber: 'GRN-2024-2002',
            productId: 'P008',
            productName: 'Webcam HD 1080p',
            orderedQty: 20,
            receivedQty: 18,
            issueType: 'Missing',
            remarks: '2 units missing from shipment - vendor to resend',
            date: '2024-12-23',
            reportedBy: 'Jane Smith'
        },
        {
            id: 'AUD003',
            poNumber: 'PO-2024-1005',
            grnNumber: 'GRN-2024-2003',
            productId: 'P007',
            productName: 'HDMI Cable 2.0',
            orderedQty: 40,
            receivedQty: 35,
            issueType: 'Missing',
            remarks: '5 cables not delivered - PO extended for remaining items',
            date: '2024-12-26',
            reportedBy: 'Mike Johnson'
        }
    ];

    // Update counters
    poCounter = purchaseOrders.length + 1001;
    grnCounter = grnRecords.length + 2001;

    console.log('✅ Dummy data initialized successfully');
}


/* ========================================================================== */
/* 3. PAGE INITIALIZATION */
/* ========================================================================== */

/**
 * Initialize the page on document ready
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Purchase Management Module Loading...');
    
    // Initialize dummy data
    initializeDummyData();
    
    // Populate dropdowns
    populateVendorDropdowns();
    populateProductOptions();
    
    // Load initial data
    loadPurchaseOrders();
    updateStatistics();
    renderAuditTrail();
    checkLowStock();
    
    // Setup event listeners
    setupEventListeners();
    
    console.log('✅ Purchase Management Module Loaded Successfully');
});


/* ========================================================================== */
/* 4. DROPDOWN POPULATION */
/* ========================================================================== */

/**
 * Populate vendor dropdowns in forms and filters
 */
function populateVendorDropdowns() {
    // Form dropdown
    const vendorSelect = document.getElementById('vendorSelect');
    if (vendorSelect) {
        vendorSelect.innerHTML = '<option value="">Choose Vendor</option>';
        vendors.forEach(vendor => {
            const option = document.createElement('option');
            option.value = vendor.id;
            option.textContent = vendor.vendorName;
            option.dataset.phone = vendor.phone;
            option.dataset.email = vendor.email;
            vendorSelect.appendChild(option);
        });
    }

    // Filter dropdown
    const filterVendor = document.getElementById('filterVendor');
    if (filterVendor) {
        filterVendor.innerHTML = '<option value="">All Vendors</option>';
        vendors.forEach(vendor => {
            const option = document.createElement('option');
            option.value = vendor.id;
            option.textContent = vendor.vendorName;
            filterVendor.appendChild(option);
        });
    }

    // GRN PO dropdown
    const grnPOSelect = document.getElementById('grnPONumber');
    if (grnPOSelect) {
        grnPOSelect.innerHTML = '<option value="">Choose PO</option>';
        purchaseOrders
            .filter(po => po.status === 'approved' || po.status === 'pending')
            .forEach(po => {
                const option = document.createElement('option');
                option.value = po.id;
                option.textContent = `${po.poNumber} - ${po.vendorName}`;
                grnPOSelect.appendChild(option);
            });
    }

    console.log('✅ Vendor dropdowns populated');
}

/**
 * Populate product options for product selection
 */
function populateProductOptions() {
    console.log('✅ Product options ready');
}


/* ========================================================================== */
/* 5. STATISTICS CALCULATION & UPDATE */
/* ========================================================================== */

/**
 * Update dashboard statistics cards
 */
function updateStatistics() {
    // Total POs
    const totalPOs = purchaseOrders.length;
    document.getElementById('totalPOs').textContent = totalPOs;
    
    // This month POs
    const thisMonth = purchaseOrders.filter(po => {
        const poDate = new Date(po.purchaseDate);
        const now = new Date();
        return poDate.getMonth() === now.getMonth() && poDate.getFullYear() === now.getFullYear();
    }).length;
    const totalPOsChange = document.getElementById('totalPOsChange');
    if (totalPOsChange) {
        totalPOsChange.textContent = `${thisMonth} this month`;
    }

    // Pending POs
    const pendingPOs = purchaseOrders.filter(po => po.status === 'pending').length;
    document.getElementById('pendingPOs').textContent = pendingPOs;

    // Total GRNs
    const totalGRNs = grnRecords.length;
    document.getElementById('totalGRNs').textContent = totalGRNs;
    
    // This month GRNs
    const thisMonthGRNs = grnRecords.filter(grn => {
        const grnDate = new Date(grn.receivedDate);
        const now = new Date();
        return grnDate.getMonth() === now.getMonth() && grnDate.getFullYear() === now.getFullYear();
    }).length;
    const totalGRNsChange = document.getElementById('totalGRNsChange');
    if (totalGRNsChange) {
        totalGRNsChange.textContent = `${thisMonthGRNs} this month`;
    }

    // Audit Items
    const auditItems = auditTrail.length;
    document.getElementById('auditItems').textContent = auditItems;

    console.log('✅ Statistics updated');
}


/* ========================================================================== */
/* 6. LOAD & RENDER PURCHASE ORDERS */
/* ========================================================================== */

/**
 * Load and display purchase orders in table
 */
function loadPurchaseOrders() {
    filteredData = [...purchaseOrders];
    totalPages = Math.ceil(filteredData.length / itemsPerPage);
    renderPurchaseTable();
    renderPagination();
    console.log('✅ Purchase orders loaded');
}

/**
 * Render purchase orders table
 */
function renderPurchaseTable() {
    const tbody = document.getElementById('purchaseTableBody');
    if (!tbody) return;

    tbody.innerHTML = '';

    if (filteredData.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="8" class="empty-state">
                    <i class="fas fa-shopping-cart"></i>
                    <h3>No Purchase Orders Found</h3>
                    <p>No purchase orders match your filters. Try adjusting your search.</p>
                </td>
            </tr>
        `;
        return;
    }

    // Pagination
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const pageData = filteredData.slice(start, end);

    pageData.forEach(po => {
        const row = document.createElement('tr');
        
        // Products summary
        const productsSummary = po.products.map(p => p.productName).join(', ');
        const productsDisplay = productsSummary.length > 50 
            ? productsSummary.substring(0, 50) + '...' 
            : productsSummary;

        row.innerHTML = `
            <td><strong style="color: var(--brand-primary);">${po.poNumber}</strong></td>
            <td>${po.grnNumber ? `<span class="badge active">${po.grnNumber}</span>` : '<span class="badge inactive">Not Generated</span>'}</td>
            <td>${formatDate(po.purchaseDate)}</td>
            <td>
                <div style="font-weight: 600;">${po.vendorName}</div>
                <div style="font-size: 10px; color: var(--text-muted);">${po.vendorId}</div>
            </td>
            <td title="${productsSummary}">${productsDisplay}</td>
            <td><strong>${po.totalQuantity}</strong></td>
            <td><span class="status-badge ${po.status}">${po.status.toUpperCase()}</span></td>
            <td>
                <button class="table-action-btn view" onclick="viewPurchaseOrder('${po.id}')" title="View Details">
                    <i class="fas fa-eye"></i>
                </button>
                ${po.status === 'pending' ? `
                    <button class="table-action-btn edit" onclick="editPurchaseOrder('${po.id}')" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="table-action-btn approve" onclick="approvePurchaseOrder('${po.id}')" title="Approve">
                        <i class="fas fa-check"></i>
                    </button>
                ` : ''}
                ${po.status === 'approved' && !po.grnNumber ? `
                    <button class="table-action-btn print" onclick="createGRNForPO('${po.id}')" title="Create GRN">
                        <i class="fas fa-clipboard-check"></i>
                    </button>
                ` : ''}
                ${po.grnNumber ? `
                    <button class="table-action-btn print" onclick="printGRNByNumber('${po.grnNumber}')" title="Print GRN">
                        <i class="fas fa-print"></i>
                    </button>
                ` : ''}
                <button class="table-action-btn delete" onclick="deletePurchaseOrder('${po.id}')" title="Delete" ${po.status === 'delivered' ? 'disabled' : ''}>
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });

    console.log(`✅ Rendered ${pageData.length} purchase orders`);
}

/**
 * Render pagination controls
 */
function renderPagination() {
    const pagination = document.getElementById('pagination');
    if (!pagination) return;

    if (totalPages <= 1) {
        pagination.innerHTML = '';
        return;
    }

    let html = `
        <button class="btn btn-sm btn-secondary" onclick="changePage(${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''}>
            <i class="fas fa-chevron-left"></i>
        </button>
    `;

    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
            html += `
                <button class="btn btn-sm ${i === currentPage ? 'btn-primary' : 'btn-secondary'}" onclick="changePage(${i})">
                    ${i}
                </button>
            `;
        } else if (i === currentPage - 2 || i === currentPage + 2) {
            html += '<span style="padding: 0 8px;">...</span>';
        }
    }

    html += `
        <button class="btn btn-sm btn-secondary" onclick="changePage(${currentPage + 1})" ${currentPage === totalPages ? 'disabled' : ''}>
            <i class="fas fa-chevron-right"></i>
        </button>
    `;

    pagination.innerHTML = html;
}


/* ========================================================================== */
/* 7. FILTERS & SEARCH */
/* ========================================================================== */

/**
 * Apply filters to purchase orders
 */
function applyFilters() {
    const searchText = document.getElementById('searchInput').value.toLowerCase();
    const vendorFilter = document.getElementById('filterVendor').value;
    const statusFilter = document.getElementById('filterStatus').value;
    const dateFrom = document.getElementById('dateFrom').value;
    const dateTo = document.getElementById('dateTo').value;

    filteredData = purchaseOrders.filter(po => {
        // Search filter
        const matchesSearch = !searchText || 
            po.poNumber.toLowerCase().includes(searchText) ||
            po.vendorName.toLowerCase().includes(searchText) ||
            (po.grnNumber && po.grnNumber.toLowerCase().includes(searchText));

        // Vendor filter
        const matchesVendor = !vendorFilter || po.vendorId === vendorFilter;

        // Status filter
        const matchesStatus = !statusFilter || po.status === statusFilter;

        // Date filter
        const poDate = new Date(po.purchaseDate);
        const matchesDateFrom = !dateFrom || poDate >= new Date(dateFrom);
        const matchesDateTo = !dateTo || poDate <= new Date(dateTo);

        return matchesSearch && matchesVendor && matchesStatus && matchesDateFrom && matchesDateTo;
    });

    currentPage = 1;
    totalPages = Math.ceil(filteredData.length / itemsPerPage);
    renderPurchaseTable();
    renderPagination();
    
    showToast(`Found ${filteredData.length} matching records`, 'info');
    console.log(`✅ Filters applied: ${filteredData.length} results`);
}

/**
 * Clear all filters
 */
function clearFilters() {
    document.getElementById('searchInput').value = '';
    document.getElementById('filterVendor').value = '';
    document.getElementById('filterStatus').value = '';
    document.getElementById('dateFrom').value = '';
    document.getElementById('dateTo').value = '';
    
    loadPurchaseOrders();
    showToast('Filters cleared', 'info');
    console.log('✅ Filters cleared');
}

/**
 * Change page in pagination
 */
function changePage(page) {
    if (page < 1 || page > totalPages) return;
    currentPage = page;
    renderPurchaseTable();
    renderPagination();
    console.log(`✅ Changed to page ${page}`);
}


/* ========================================================================== */
/* 8. GLOBAL SEARCH FUNCTIONALITY */
/* ========================================================================== */

/**
 * Handle global search in sidebar
 */
function handleGlobalSearch(query) {
    const searchResults = document.getElementById('searchResults');
    const clearBtn = document.getElementById('clearSearch');
    
    if (!query || query.trim().length < 2) {
        if (searchResults) searchResults.style.display = 'none';
        if (clearBtn) clearBtn.style.display = 'none';
        return;
    }

    if (clearBtn) clearBtn.style.display = 'block';
    
    const results = [];
    const searchLower = query.toLowerCase();

    // Search in Purchase Orders
    purchaseOrders.forEach(po => {
        if (po.poNumber.toLowerCase().includes(searchLower) || 
            po.vendorName.toLowerCase().includes(searchLower)) {
            results.push({
                type: 'Purchase Order',
                title: po.poNumber,
                subtitle: po.vendorName,
                icon: 'fas fa-shopping-cart',
                id: po.id,
                action: 'viewPurchaseOrder'
            });
        }
    });

    // Search in GRNs
    grnRecords.forEach(grn => {
        if (grn.grnNumber.toLowerCase().includes(searchLower) || 
            grn.poNumber.toLowerCase().includes(searchLower)) {
            results.push({
                type: 'GRN',
                title: grn.grnNumber,
                subtitle: `PO: ${grn.poNumber}`,
                icon: 'fas fa-clipboard-check',
                id: grn.id,
                action: 'viewGRN'
            });
        }
    });

    // Render results
    if (searchResults) {
        if (results.length === 0) {
            searchResults.innerHTML = `
                <div class="search-no-results">
                    <i class="fas fa-search"></i>
                    <div>No results found for "${query}"</div>
                </div>
            `;
        } else {
            searchResults.innerHTML = results.slice(0, 5).map(result => `
                <div class="search-result-item" onclick="${result.action}('${result.id}'); clearGlobalSearch();">
                    <div class="search-result-icon">
                        <i class="${result.icon}"></i>
                    </div>
                    <div class="search-result-content">
                        <div class="search-result-title">${result.title}</div>
                        <div class="search-result-subtitle">${result.subtitle}</div>
                    </div>
                </div>
            `).join('');
        }

        searchResults.style.display = 'block';
    }
}

/**
 * Clear global search
 */
function clearGlobalSearch() {
    const globalSearchInput = document.getElementById('globalSearchInput');
    const searchResults = document.getElementById('searchResults');
    const clearBtn = document.getElementById('clearSearch');
    
    if (globalSearchInput) globalSearchInput.value = '';
    if (searchResults) searchResults.style.display = 'none';
    if (clearBtn) clearBtn.style.display = 'none';
}


/* ========================================================================== */
/* 9. CREATE PURCHASE ORDER */
/* ========================================================================== */

/**
 * Open create purchase order modal
 */
function openCreatePOModal() {
    editingPOId = null;
    document.getElementById('purchaseModal').classList.add('active');
    document.querySelector('#purchaseModal .modal-title').innerHTML = '<i class="fas fa-shopping-cart"></i> Create Purchase Order';
    
    // Generate PO Number
    const poNumber = `PO-2024-${poCounter}`;
    document.getElementById('poNumber').value = poNumber;
    
    // Set today's date
    document.getElementById('purchaseDate').value = new Date().toISOString().split('T')[0];
    
    // Clear form
    document.getElementById('vendorSelect').value = '';
    document.getElementById('vendorContact').value = '';
    document.getElementById('vendorEmail').value = '';
    document.getElementById('expectedDate').value = '';
    document.getElementById('autoGenerate').value = 'no';
    document.getElementById('specialNotes').value = '';
    document.getElementById('productsContainer').innerHTML = '';
    
    // Add first product row
    addProductRow();
    
    console.log('✅ Create PO modal opened');
}

/**
 * Close purchase order modal
 */
function closePurchaseModal() {
    document.getElementById('purchaseModal').classList.remove('active');
    editingPOId = null;
    console.log('✅ PO modal closed');
}

/**
 * Add product row to form
 */
function addProductRow() {
    const container = document.getElementById('productsContainer');
    const rowId = `product-${Date.now()}`;
    
    const productOptions = products.map(p => 
        `<option value="${p.id}">${p.productName}</option>`
    ).join('');
    
    const row = document.createElement('div');
    row.className = 'product-row';
    row.id = rowId;
    row.innerHTML = `
        <div class="form-group">
            <label class="form-label">Product<span class="required">*</span></label>
            <select class="form-select product-select" required>
                <option value="">Select Product</option>
                ${productOptions}
            </select>
        </div>
        <div class="form-group">
            <label class="form-label">Quantity<span class="required">*</span></label>
            <input type="number" class="form-input quantity-input" min="1" value="1" required>
        </div>
        <div class="form-group">
            <label class="form-label">Notes</label>
            <input type="text" class="form-input notes-input" placeholder="Optional notes">
        </div>
        <button type="button" class="btn-remove" onclick="removeProductRow('${rowId}')">
            <i class="fas fa-trash"></i>
        </button>
    `;
    
    container.appendChild(row);
    console.log('✅ Product row added');
}

/**
 * Remove product row from form
 */
function removeProductRow(rowId) {
    const row = document.getElementById(rowId);
    if (row) {
        row.remove();
        console.log(`✅ Product row ${rowId} removed`);
    }
}

/**
 * Save purchase order
 */
function savePurchaseOrder() {
    // Validate form
    const vendorId = document.getElementById('vendorSelect').value;
    const purchaseDate = document.getElementById('purchaseDate').value;
    
    if (!vendorId) {
        showToast('Please select a vendor', 'error');
        return;
    }
    
    if (!purchaseDate) {
        showToast('Please select purchase date', 'error');
        return;
    }

    // Get products
    const productRows = document.querySelectorAll('.product-row');
    if (productRows.length === 0) {
        showToast('Please add at least one product', 'error');
        return;
    }

    const products = [];
    let totalQuantity = 0;
    let purchasePrice = 0;
    let totalDiscount = 0;
    
    productRows.forEach(row => {
        const productId = row.querySelector('.product-select').value;
        const quantity = parseInt(row.querySelector('.quantity-input').value);
        
        if (productId && quantity > 0) {
            const product = getProductById(productId);
            const unitPrice = product.unitPrice || 0;
            const discount = Math.floor(Math.random() * 500); // Random discount
            
            products.push({
                productId: productId,
                productName: product.productName,
                orderedQty: quantity,
                receivedQty: 0,
                unitPrice: unitPrice,
                discount: discount
            });
            
            totalQuantity += quantity;
            purchasePrice += (unitPrice * quantity);
            totalDiscount += (discount * quantity);
        }
    });

    if (products.length === 0) {
        showToast('Please select products and quantities', 'error');
        return;
    }

    // Get vendor info
    const vendor = vendors.find(v => v.id === vendorId);
    
    // Create PO
    const newPO = {
        id: `PO${String(purchaseOrders.length + 1).padStart(3, '0')}`,
        poNumber: document.getElementById('poNumber').value,
        grnNumber: null,
        purchaseDate: purchaseDate,
        expectedDeliveryDate: document.getElementById('expectedDate').value || null,
        vendorId: vendorId,
        vendorName: vendor.vendorName,
        products: products,
        totalQuantity: totalQuantity,
        purchasePrice: purchasePrice,
        discount: totalDiscount,
        status: 'pending',
        notes: document.getElementById('specialNotes').value || '',
        autoGenerated: document.getElementById('autoGenerate').value === 'yes',
        starRatings: 0,
        createdDate: new Date().toISOString().split('T')[0]
    };

    // Add to array
    purchaseOrders.unshift(newPO);
    poCounter++;

    // Update UI
    loadPurchaseOrders();
    updateStatistics();
    populateVendorDropdowns();
    closePurchaseModal();
    
    showToast('Purchase Order created successfully!', 'success');
    console.log('✅ Purchase Order created:', newPO);
}


/* ========================================================================== */
/* 10. CREATE GRN (GOODS RECEIVED NOTE) */
/* ========================================================================== */

/**
 * Open GRN modal
 */
function openGRNModal() {
    editingGRNId = null;
    document.getElementById('grnModal').classList.add('active');
    document.querySelector('#grnModal .modal-title').innerHTML = '<i class="fas fa-clipboard-check"></i> Create Goods Received Note (GRN)';
    
    // Generate GRN Number
    const grnNumber = `GRN-2024-${grnCounter}`;
    document.getElementById('grnNumber').value = grnNumber;
    
    // Set today's date
    document.getElementById('receivedDate').value = new Date().toISOString().split('T')[0];
    
    // Clear form
    document.getElementById('grnPONumber').value = '';
    document.getElementById('vehicleNumber').value = '';
    document.getElementById('transportName').value = '';
    document.getElementById('lrNumber').value = '';
    document.getElementById('grnRemarks').value = '';
    document.getElementById('grnProductsContainer').innerHTML = '';
    
    const printGRNBtn = document.getElementById('printGRNBtn');
    if (printGRNBtn) printGRNBtn.style.display = 'none';
    
    // Update PO dropdown
    populateVendorDropdowns();
    
    console.log('✅ GRN modal opened');
}

/**
 * Close GRN modal
 */
function closeGRNModal() {
    document.getElementById('grnModal').classList.remove('active');
    editingGRNId = null;
    console.log('✅ GRN modal closed');
}

/**
 * Load PO details when PO is selected in GRN form
 */
function loadPODetails() {
    const poId = document.getElementById('grnPONumber').value;
    if (!poId) {
        document.getElementById('grnProductsContainer').innerHTML = '';
        return;
    }

    const po = purchaseOrders.find(p => p.id === poId);
    if (!po) return;

    // Render products for verification
    const container = document.getElementById('grnProductsContainer');
    container.innerHTML = `
        <div style="margin-bottom: 16px; padding: 12px; background: var(--info-light); border-radius: var(--border-radius);">
            <strong>PO: ${po.poNumber}</strong><br>
            <span style="font-size: 11px;">Vendor: ${po.vendorName} | Date: ${formatDate(po.purchaseDate)}</span>
        </div>
    `;

    po.products.forEach((product, index) => {
        const row = document.createElement('div');
        row.className = 'product-row';
        row.innerHTML = `
            <div class="form-group">
                <label class="form-label">Product Name</label>
                <input type="text" class="form-input" value="${product.productName}" readonly>
            </div>
            <div class="form-group">
                <label class="form-label">Ordered Qty</label>
                <input type="number" class="form-input" value="${product.orderedQty}" readonly>
            </div>
            <div class="form-group">
                <label class="form-label">Received Qty<span class="required">*</span></label>
                <input type="number" class="form-input received-qty" data-product-id="${product.productId}" value="${product.orderedQty}" min="0" max="${product.orderedQty}" required>
            </div>
            <div class="form-group">
                <label class="form-label">Status</label>
                <select class="form-select grn-status" data-product-id="${product.productId}">
                    <option value="received">Received</option>
                    <option value="partial">Partial</option>
                    <option value="damaged">Damaged</option>
                    <option value="missing">Missing</option>
                </select>
            </div>
        `;
        container.appendChild(row);
    });

    console.log('✅ PO details loaded for GRN');
}

/**
 * Save GRN
 */
function saveGRN() {
    // Validate
    const poId = document.getElementById('grnPONumber').value;
    const vehicleNumber = document.getElementById('vehicleNumber').value;
    const lrNumber = document.getElementById('lrNumber').value;
    const receivedDate = document.getElementById('receivedDate').value;

    if (!poId || !vehicleNumber || !lrNumber || !receivedDate) {
        showToast('Please fill all required fields', 'error');
        return;
    }

    const po = purchaseOrders.find(p => p.id === poId);
    if (!po) return;

    // Get received quantities and status
    const receivedProducts = [];
    const receivedQtyInputs = document.querySelectorAll('.received-qty');
    const statusSelects = document.querySelectorAll('.grn-status');

    receivedQtyInputs.forEach((input, index) => {
        const productId = input.dataset.productId;
        const receivedQty = parseInt(input.value);
        const status = statusSelects[index].value;
        const product = po.products.find(p => p.productId === productId);

        receivedProducts.push({
            productId: productId,
            productName: product.productName,
            orderedQty: product.orderedQty,
            receivedQty: receivedQty,
            status: status
        });

        // Update PO product
        product.receivedQty = receivedQty;

        // Check for audit trail
        if (receivedQty < product.orderedQty || status === 'damaged' || status === 'missing') {
            const issueType = status === 'damaged' ? 'Damaged' : 'Missing';
            auditTrail.push({
                id: `AUD${String(auditTrail.length + 1).padStart(3, '0')}`,
                poNumber: po.poNumber,
                grnNumber: document.getElementById('grnNumber').value,
                productId: productId,
                productName: product.productName,
                orderedQty: product.orderedQty,
                receivedQty: receivedQty,
                issueType: issueType,
                remarks: document.getElementById('grnRemarks').value || 'Discrepancy noted',
                date: receivedDate,
                reportedBy: 'Store Keeper'
            });
        }

        // Update product stock
        const productMaster = products.find(p => p.id === productId);
        if (productMaster) {
            productMaster.currentStock += receivedQty;
        }
    });

    // Create GRN
    const newGRN = {
        id: `GRN${String(grnRecords.length + 1).padStart(3, '0')}`,
        grnNumber: document.getElementById('grnNumber').value,
        poNumber: po.poNumber,
        receivedDate: receivedDate,
        vehicleNumber: vehicleNumber,
        transportName: document.getElementById('transportName').value || 'N/A',
        lrNumber: lrNumber,
        products: receivedProducts,
        remarks: document.getElementById('grnRemarks').value || '',
        createdBy: 'Store Keeper',
        createdDate: new Date().toISOString().split('T')[0]
    };

    // Add to array
    grnRecords.push(newGRN);
    grnCounter++;

    // Update PO
    po.grnNumber = newGRN.grnNumber;
    po.status = 'delivered';

    // Update UI
    loadPurchaseOrders();
    updateStatistics();
    renderAuditTrail();
    
    // Show print button
    const printGRNBtn = document.getElementById('printGRNBtn');
    if (printGRNBtn) printGRNBtn.style.display = 'inline-flex';
    editingGRNId = newGRN.id;
    
    showToast('GRN created successfully!', 'success');
    console.log('✅ GRN created:', newGRN);
}

/**
 * Create GRN directly from PO
 */
function createGRNForPO(poId) {
    openGRNModal();
    setTimeout(() => {
        document.getElementById('grnPONumber').value = poId;
        loadPODetails();
    }, 100);
}


/* ========================================================================== */
/* 11. VIEW & EDIT FUNCTIONS */
/* ========================================================================== */

/**
 * View purchase order details
 */
function viewPurchaseOrder(poId) {
    const po = purchaseOrders.find(p => p.id === poId);
    if (!po) return;

    const productsList = po.products.map(p => `
        <tr>
            <td>${p.productName}</td>
            <td>${p.orderedQty}</td>
            <td>${p.receivedQty}</td>
            <td><span class="status-badge ${p.receivedQty === p.orderedQty ? 'active' : 'pending'}">${p.receivedQty === p.orderedQty ? 'Complete' : 'Pending'}</span></td>
        </tr>
    `).join('');

    const content = `
        <div class="view-detail-section">
            <div class="view-detail-title">
                <i class="fas fa-info-circle"></i>
                Purchase Order Information
            </div>
            <div class="view-detail-grid">
                <div class="view-detail-item">
                    <div class="view-detail-label">PO Number</div>
                    <div class="view-detail-value">${po.poNumber}</div>
                </div>
                <div class="view-detail-item">
                    <div class="view-detail-label">Status</div>
                    <div class="view-detail-value"><span class="status-badge ${po.status}">${po.status.toUpperCase()}</span></div>
                </div>
                <div class="view-detail-item">
                    <div class="view-detail-label">Vendor Name</div>
                    <div class="view-detail-value">${po.vendorName}</div>
                </div>
                <div class="view-detail-item">
                    <div class="view-detail-label">Purchase Date</div>
                    <div class="view-detail-value">${formatDate(po.purchaseDate)}</div>
                </div>
                <div class="view-detail-item">
                    <div class="view-detail-label">Expected Delivery</div>
                    <div class="view-detail-value">${po.expectedDeliveryDate ? formatDate(po.expectedDeliveryDate) : 'N/A'}</div>
                </div>
                <div class="view-detail-item">
                    <div class="view-detail-label">GRN Number</div>
                    <div class="view-detail-value">${po.grnNumber ? `<span class="badge active">${po.grnNumber}</span>` : '<span class="badge inactive">Not Generated</span>'}</div>
                </div>
                <div class="view-detail-item">
                    <div class="view-detail-label">Total Quantity</div>
                    <div class="view-detail-value"><strong>${po.totalQuantity}</strong></div>
                </div>
                <div class="view-detail-item">
                    <div class="view-detail-label">Auto Generated</div>
                    <div class="view-detail-value">${po.autoGenerated ? '<span class="badge enabled">Yes</span>' : '<span class="badge inactive">No</span>'}</div>
                </div>
            </div>
        </div>
        
        <div class="view-detail-section">
            <div class="view-detail-title">
                <i class="fas fa-boxes"></i>
                Products List
            </div>
            <table class="view-products-table">
                <thead>
                    <tr>
                        <th>PRODUCT NAME</th>
                        <th>ORDERED QTY</th>
                        <th>RECEIVED QTY</th>
                        <th>STATUS</th>
                    </tr>
                </thead>
                <tbody>
                    ${productsList}
                </tbody>
            </table>
        </div>

        ${po.notes ? `
            <div class="view-detail-section">
                <div class="view-detail-title">
                    <i class="fas fa-sticky-note"></i>
                    Special Notes
                </div>
                <div class="view-notes-box">
                    <i class="fas fa-comment-dots"></i>
                    ${po.notes}
                </div>
            </div>
        ` : ''}
    `;

    showViewModal('Purchase Order Details', content, 'fas fa-shopping-cart');
    console.log('✅ Viewing PO:', poId);
}

/**
 * View GRN details
 */
function viewGRN(grnId) {
    const grn = grnRecords.find(g => g.id === grnId);
    if (!grn) return;

    const productsList = grn.products.map(p => `
        <tr>
            <td>${p.productName}</td>
            <td>${p.orderedQty}</td>
            <td>${p.receivedQty}</td>
            <td><span class="status-badge ${p.status}">${p.status.toUpperCase()}</span></td>
        </tr>
    `).join('');

    const content = `
        <div class="view-detail-section">
            <div class="view-detail-title">
                <i class="fas fa-info-circle"></i>
                GRN Information
            </div>
            <div class="view-detail-grid">
                <div class="view-detail-item">
                    <div class="view-detail-label">GRN Number</div>
                    <div class="view-detail-value">${grn.grnNumber}</div>
                </div>
                <div class="view-detail-item">
                    <div class="view-detail-label">PO Number</div>
                    <div class="view-detail-value">${grn.poNumber}</div>
                </div>
                <div class="view-detail-item">
                    <div class="view-detail-label">Received Date</div>
                    <div class="view-detail-value">${formatDate(grn.receivedDate)}</div>
                </div>
                <div class="view-detail-item">
                    <div class="view-detail-label">Vehicle Number</div>
                    <div class="view-detail-value">${grn.vehicleNumber}</div>
                </div>
                <div class="view-detail-item">
                    <div class="view-detail-label">Transport Name</div>
                    <div class="view-detail-value">${grn.transportName}</div>
                </div>
                <div class="view-detail-item">
                    <div class="view-detail-label">LR Number</div>
                    <div class="view-detail-value">${grn.lrNumber}</div>
                </div>
                <div class="view-detail-item">
                    <div class="view-detail-label">Created By</div>
                    <div class="view-detail-value">${grn.createdBy}</div>
                </div>
                <div class="view-detail-item">
                    <div class="view-detail-label">Created Date</div>
                    <div class="view-detail-value">${formatDate(grn.createdDate)}</div>
                </div>
            </div>
        </div>
        
        <div class="view-detail-section">
            <div class="view-detail-title">
                <i class="fas fa-boxes"></i>
                Products Received
            </div>
            <table class="view-products-table">
                <thead>
                    <tr>
                        <th>PRODUCT NAME</th>
                        <th>ORDERED QTY</th>
                        <th>RECEIVED QTY</th>
                        <th>STATUS</th>
                    </tr>
                </thead>
                <tbody>
                    ${productsList}
                </tbody>
            </table>
        </div>

        ${grn.remarks ? `
            <div class="view-detail-section">
                <div class="view-detail-title">
                    <i class="fas fa-comment-alt"></i>
                    Remarks
                </div>
                <div class="view-notes-box">
                    <i class="fas fa-exclamation-triangle"></i>
                    ${grn.remarks}
                </div>
            </div>
        ` : ''}
    `;

    showViewModal('GRN Details', content, 'fas fa-clipboard-check');
    console.log('✅ Viewing GRN:', grnId);
}

/**
 * Edit purchase order
 */
function editPurchaseOrder(poId) {
    const po = purchaseOrders.find(p => p.id === poId);
    if (!po) return;

    editingPOId = poId;
    openCreatePOModal();
    
    // Fill form with existing data
    document.querySelector('#purchaseModal .modal-title').innerHTML = '<i class="fas fa-edit"></i> Edit Purchase Order';
    document.getElementById('poNumber').value = po.poNumber;
    document.getElementById('purchaseDate').value = po.purchaseDate;
    document.getElementById('expectedDate').value = po.expectedDeliveryDate || '';
    document.getElementById('vendorSelect').value = po.vendorId;
    document.getElementById('specialNotes').value = po.notes;
    document.getElementById('autoGenerate').value = po.autoGenerated ? 'yes' : 'no';
    
    // Update vendor info
    const vendor = vendors.find(v => v.id === po.vendorId);
    if (vendor) {
        document.getElementById('vendorContact').value = vendor.phone;
        document.getElementById('vendorEmail').value = vendor.email;
    }

    // Load products
    document.getElementById('productsContainer').innerHTML = '';
    po.products.forEach(() => addProductRow());
    
    console.log('✅ Editing PO:', poId);
}


/* ========================================================================== */
/* 12. APPROVE & DELETE FUNCTIONS */
/* ========================================================================== */

/**
 * Approve purchase order
 */
function approvePurchaseOrder(poId) {
    if (!confirm('Are you sure you want to approve this purchase order?')) return;

    const po = purchaseOrders.find(p => p.id === poId);
    if (!po) return;

    po.status = 'approved';
    
    loadPurchaseOrders();
    updateStatistics();
    populateVendorDropdowns();
    
    showToast('Purchase Order approved successfully!', 'success');
    console.log('✅ PO approved:', poId);
}

/**
 * Delete purchase order
 */
function deletePurchaseOrder(poId) {
    if (!confirm('Are you sure you want to delete this purchase order? This action cannot be undone.')) return;

    const index = purchaseOrders.findIndex(p => p.id === poId);
    if (index === -1) return;

    purchaseOrders.splice(index, 1);
    
    loadPurchaseOrders();
    updateStatistics();
    
    showToast('Purchase Order deleted successfully!', 'success');
    console.log('✅ PO deleted:', poId);
}


/* ========================================================================== */
/* 13. AUDIT TRAIL */
/* ========================================================================== */

/**
 * Render audit trail table
 */
function renderAuditTrail() {
    const auditSection = document.getElementById('auditSection');
    if (auditTrail.length === 0) {
        if (auditSection) auditSection.style.display = 'none';
        return;
    }

    if (auditSection) auditSection.style.display = 'block';
    
    const tbody = document.getElementById('auditTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = '';

    auditTrail.forEach(audit => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong style="color: var(--brand-primary);">${audit.poNumber}</strong></td>
            <td><span class="badge active">${audit.grnNumber}</span></td>
            <td>${audit.productName}</td>
            <td>${audit.orderedQty}</td>
            <td>${audit.receivedQty}</td>
            <td><span class="badge badge-error">${audit.issueType}</span></td>
            <td>${audit.remarks}</td>
            <td>${formatDate(audit.date)}</td>
        `;
        tbody.appendChild(row);
    });

    console.log('✅ Audit trail rendered');
}


/* ========================================================================== */
/* 14. AUTO-GENERATE PO FOR LOW STOCK */
/* ========================================================================== */

/**
 * Check for low stock and auto-generate POs
 */
function checkLowStock() {
    products.forEach(product => {
        if (product.autoGenerate && product.currentStock < product.minQuantity) {
            console.log(`⚠️ Low stock detected: ${product.productName} (${product.currentStock}/${product.minQuantity})`);
            
            // Check if PO already exists for this product
            const existingPO = purchaseOrders.find(po => 
                po.autoGenerated && 
                po.status === 'pending' && 
                po.products.some(p => p.productId === product.id)
            );

            if (!existingPO) {
                generateAutoPO(product);
            }
        }
    });
}

/**
 * Generate automatic purchase order for low stock
 */
function generateAutoPO(product) {
    const vendor = vendors[0];
    const reorderQty = product.minQuantity * 2;

    const autoPO = {
        id: `PO${String(purchaseOrders.length + 1).padStart(3, '0')}`,
        poNumber: `PO-2024-${poCounter}`,
        grnNumber: null,
        purchaseDate: new Date().toISOString().split('T')[0],
        expectedDeliveryDate: null,
        vendorId: vendor.id,
        vendorName: vendor.vendorName,
        products: [{
            productId: product.id,
            productName: product.productName,
            orderedQty: reorderQty,
            receivedQty: 0,
            unitPrice: product.unitPrice || 0,
            discount: 0
        }],
        totalQuantity: reorderQty,
        purchasePrice: (product.unitPrice || 0) * reorderQty,
        discount: 0,
        status: 'pending',
        notes: `Auto-generated PO due to low stock (Current: ${product.currentStock}, Min: ${product.minQuantity})`,
        autoGenerated: true,
        starRatings: 0,
        createdDate: new Date().toISOString().split('T')[0]
    };

    purchaseOrders.unshift(autoPO);
    poCounter++;

    console.log(`✅ Auto-generated PO for ${product.productName}:`, autoPO);
    showToast(`Auto-generated PO for ${product.productName} - Pending approval`, 'info');
    
    loadPurchaseOrders();
    updateStatistics();
}


/* ========================================================================== */
/* 15. PRINT FUNCTIONALITY */
/* ========================================================================== */

/**
 * Print GRN
 */
function printGRN() {
    if (!editingGRNId) {
        showToast('No GRN to print', 'error');
        return;
    }

    const grn = grnRecords.find(g => g.id === editingGRNId);
    if (!grn) return;

    printGRNDocument(grn);
}

/**
 * Print GRN by number
 */
function printGRNByNumber(grnNumber) {
    const grn = grnRecords.find(g => g.grnNumber === grnNumber);
    if (!grn) return;

    printGRNDocument(grn);
}

/**
 * Generate and print GRN document
 */
function printGRNDocument(grn) {
    const po = purchaseOrders.find(p => p.poNumber === grn.poNumber);
    const vendor = po ? vendors.find(v => v.id === po.vendorId) : null;

    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>GRN - ${grn.grnNumber}</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #0CC0BC; padding-bottom: 20px; }
                .header h1 { color: #0CC0BC; margin: 0; }
                .info-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; margin-bottom: 30px; }
                .info-item { margin-bottom: 10px; }
                .info-item strong { display: block; color: #555; font-size: 12px; }
                .info-item span { font-size: 14px; color: #000; }
                table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                th, td { padding: 12px; text-align: left; border: 1px solid #ddd; }
                th { background: #0CC0BC; color: white; }
                .footer { margin-top: 50px; padding-top: 20px; border-top: 1px solid #ddd; }
                .signature-section { display: grid; grid-template-columns: repeat(3, 1fr); gap: 30px; margin-top: 50px; }
                .signature-box { text-align: center; }
                .signature-line { border-top: 1px solid #000; margin-top: 50px; padding-top: 5px; }
                @media print {
                    button { display: none; }
                }
            </style>
        </head>
        <body>
            <div class="header">
                <h1>GOODS RECEIVED NOTE (GRN)</h1>
                <p style="margin: 5px 0; color: #666;">Inventory Management System</p>
            </div>

            <div class="info-grid">
                <div>
                    <div class="info-item">
                        <strong>GRN Number:</strong>
                        <span>${grn.grnNumber}</span>
                    </div>
                    <div class="info-item">
                        <strong>PO Number:</strong>
                        <span>${grn.poNumber}</span>
                    </div>
                    <div class="info-item">
                        <strong>Received Date:</strong>
                        <span>${formatDate(grn.receivedDate)}</span>
                    </div>
                </div>
                <div>
                    ${vendor ? `
                        <div class="info-item">
                            <strong>Vendor Name:</strong>
                            <span>${vendor.vendorName}</span>
                        </div>
                        <div class="info-item">
                            <strong>Vendor Contact:</strong>
                            <span>${vendor.phone}</span>
                        </div>
                    ` : ''}
                </div>
            </div>

            <div class="info-grid">
                <div>
                    <div class="info-item">
                        <strong>Vehicle Number:</strong>
                        <span>${grn.vehicleNumber}</span>
                    </div>
                    <div class="info-item">
                        <strong>Transport Name:</strong>
                        <span>${grn.transportName}</span>
                    </div>
                </div>
                <div>
                    <div class="info-item">
                        <strong>LR Number:</strong>
                        <span>${grn.lrNumber}</span>
                    </div>
                    <div class="info-item">
                        <strong>Created By:</strong>
                        <span>${grn.createdBy}</span>
                    </div>
                </div>
            </div>

            <h3 style="color: #0CC0BC; margin-top: 30px;">Products Received</h3>
            <table>
                <thead>
                    <tr>
                        <th>S.No</th>
                        <th>Product Name</th>
                        <th>Ordered Qty</th>
                        <th>Received Qty</th>
                        <th>Status</th>
                        <th>Remarks</th>
                    </tr>
                </thead>
                <tbody>
                    ${grn.products.map((p, i) => `
                        <tr>
                            <td>${i + 1}</td>
                            <td>${p.productName}</td>
                            <td>${p.orderedQty}</td>
                            <td>${p.receivedQty}</td>
                            <td>${p.status.toUpperCase()}</td>
                            <td>${p.receivedQty < p.orderedQty ? 'Discrepancy' : 'OK'}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>

            ${grn.remarks ? `
                <div style="margin: 20px 0; padding: 15px; background: #f5f5f5; border-left: 4px solid #0CC0BC;">
                    <strong>Remarks:</strong><br>
                    ${grn.remarks}
                </div>
            ` : ''}

            <div class="signature-section">
                <div class="signature-box">
                    <div class="signature-line">Store Keeper</div>
                </div>
                <div class="signature-box">
                    <div class="signature-line">Inventory Manager</div>
                </div>
                <div class="signature-box">
                    <div class="signature-line">Authorized Signatory</div>
                </div>
            </div>

            <div class="footer">
                <p style="text-align: center; color: #888; font-size: 12px;">
                    This is a computer generated document. No signature required.<br>
                    Generated on: ${new Date().toLocaleString('en-IN')}
                </p>
            </div>

            <button onclick="window.print()" style="
                position: fixed; 
                bottom: 20px; 
                right: 20px; 
                padding: 10px 20px; 
                background: #0CC0BC; 
                color: white; 
                border: none; 
                border-radius: 5px; 
                cursor: pointer;
                font-size: 14px;
            ">
                <i class="fas fa-print"></i> Print GRN
            </button>
        </body>
        </html>
    `);
    printWindow.document.close();
    
    console.log('✅ GRN printed:', grn.grnNumber);
}


/* ========================================================================== */
/* 16. PROFESSIONAL EXCEL EXPORT WITH ExcelJS */
/* ========================================================================== */

/**
 * Export purchase orders to Professional Excel
 */
async function exportToExcel() {
    try {
        // Show loading state
        showToast('Preparing Excel export...', 'info');

        // Check if ExcelJS is available
        if (typeof ExcelJS === 'undefined') {
            showToast('ExcelJS library not loaded. Please refresh the page.', 'error');
            return;
        }

        // Use filtered data for export
        const dataToExport = filteredData.length > 0 ? filteredData : purchaseOrders;

        if (dataToExport.length === 0) {
            showToast('No purchase orders found to export', 'warning');
            return;
        }

        // Create professional Excel
        await createProfessionalPurchaseExcel(dataToExport);

        showToast(`Successfully exported ${dataToExport.length} purchase orders!`, 'success');
        console.log('✅ Excel export completed');
    } catch (error) {
        console.error('Excel export error:', error);
        showToast('Failed to export Excel. Please try again.', 'error');
    }
}

/**
 * Create Professional Excel with Styling and Two Sheets
 */
async function createProfessionalPurchaseExcel(purchaseOrders) {
    try {
        if (!purchaseOrders || purchaseOrders.length === 0) {
            throw new Error('No purchase order data available');
        }

        // Create workbook and main worksheet
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Purchase Orders Report');

        // Set default row height
        worksheet.properties.defaultRowHeight = 20;

        /* ========================================================================== */
        /* ROW 1: TITLE ROW */
        /* ========================================================================== */
        worksheet.addRow(['Purchase Orders Management Report']);
        worksheet.mergeCells('A1:M1');

        const titleCell = worksheet.getCell('A1');
        titleCell.font = {
            name: 'Calibri',
            size: 18,
            bold: true,
            color: { argb: 'FFFFFFFF' }
        };
        titleCell.fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: 'FF1976D2' } // Professional blue
        };
        titleCell.alignment = {
            horizontal: 'center',
            vertical: 'middle'
        };
        titleCell.border = {
            top: { style: 'thick', color: { argb: 'FF000000' } },
            left: { style: 'thick', color: { argb: 'FF000000' } },
            bottom: { style: 'thick', color: { argb: 'FF000000' } },
            right: { style: 'thick', color: { argb: 'FF000000' } }
        };

        /* ========================================================================== */
        /* ROW 2: SUMMARY ROW */
        /* ========================================================================== */
        const totalValue = purchaseOrders.reduce((sum, po) => sum + (po.purchasePrice || 0), 0);
        const pendingCount = purchaseOrders.filter(po => po.status === 'pending').length;
        const summaryText = `Generated on: ${new Date().toLocaleDateString('en-IN')} | Total POs: ${
            purchaseOrders.length
        } | Pending: ${pendingCount} | Total Value: ₹${formatCurrency(totalValue)}`;

        worksheet.addRow([summaryText]);
        worksheet.mergeCells('A2:M2');

        const summaryCell = worksheet.getCell('A2');
        summaryCell.font = {
            name: 'Calibri',
            size: 11,
            italic: true,
            color: { argb: 'FF555555' }
        };
        summaryCell.fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: 'FFF0F0F0' }
        };
        summaryCell.alignment = {
            horizontal: 'center',
            vertical: 'middle'
        };
        summaryCell.border = {
            top: { style: 'thin', color: { argb: 'FF000000' } },
            left: { style: 'thin', color: { argb: 'FF000000' } },
            bottom: { style: 'thin', color: { argb: 'FF000000' } },
            right: { style: 'thin', color: { argb: 'FF000000' } }
        };

        /* ========================================================================== */
        /* ROW 3: EMPTY ROW */
        /* ========================================================================== */
        worksheet.addRow([]);

        /* ========================================================================== */
        /* ROW 4: HEADER ROW */
        /* ========================================================================== */
        const headers = [
            'PO Number',
            'Purchase Date',
            'Created Date',
            'Vendor Code',
            'Vendor Name',
            'Products Summary',
            'Total Items',
            'Total Quantity',
            'Purchase Price',
            'Discount',
            'Net Amount',
            'Status',
            'Star Rating'
        ];

        const headerRow = worksheet.addRow(headers);

        // Style header row
        headerRow.eachCell(cell => {
            cell.font = {
                name: 'Calibri',
                size: 12,
                bold: true,
                color: { argb: 'FFFFFFFF' }
            };
            cell.fill = {
                type: 'pattern',
                pattern: 'solid',
                fgColor: { argb: 'FF4472C4' }
            };
            cell.alignment = {
                horizontal: 'center',
                vertical: 'middle',
                wrapText: true
            };
            cell.border = {
                top: { style: 'thick', color: { argb: 'FF000000' } },
                left: { style: 'thick', color: { argb: 'FF000000' } },
                bottom: { style: 'thick', color: { argb: 'FF000000' } },
                right: { style: 'thick', color: { argb: 'FF000000' } }
            };
        });

        /* ========================================================================== */
        /* DATA ROWS (Starting from Row 5) */
        /* ========================================================================== */
        purchaseOrders.forEach((po, index) => {
            // Generate vendor code
            const vendorName = po.vendorName || 'Unknown';
            const vendorCode = vendorName
                .split(' ')
                .map(word => word[0])
                .join('')
                .toUpperCase()
                .substring(0, 2);

            // Get products info
            const products = po.products || [];
            const firstProductName = products.length > 0 ? products[0].productName : 'No Products';
            const totalItems = products.length;
            const productsSummary =
                totalItems > 1
                    ? `${firstProductName}... +${totalItems - 1} more`
                    : firstProductName;

            // Calculate totals
            const totalQuantity = products.reduce((sum, product) => {
                return sum + (product.orderedQty || 0);
            }, 0);

            const purchasePrice = po.purchasePrice || 0;
            const discount = po.discount || 0;
            const netAmount = purchasePrice - discount;

            // Create row data
            const rowData = [
                po.poNumber || `PO-${po.id}`,
                formatDateForExcel(po.purchaseDate),
                formatDateForExcel(po.createdDate),
                vendorCode,
                vendorName,
                productsSummary,
                totalItems,
                totalQuantity,
                purchasePrice,
                discount,
                netAmount,
                (po.status || 'pending').toUpperCase(),
                po.starRatings || 0
            ];

            const dataRow = worksheet.addRow(rowData);

            // Apply styling with conditional formatting
            dataRow.eachCell((cell, colNumber) => {
                const isEvenRow = index % 2 === 0;

                // Base font
                cell.font = {
                    name: 'Calibri',
                    size: 10,
                    color: { argb: 'FF000000' }
                };

                // Default fill color (alternating)
                let fillColor = isEvenRow ? 'FFE3F2FD' : 'FFFFFFFF';

                // Column-specific styling
                switch (colNumber) {
                    case 1: // PO Number
                        cell.font.bold = true;
                        cell.font.color = { argb: 'FF1565C0' };
                        cell.alignment = { horizontal: 'center', vertical: 'middle' };
                        break;

                    case 2: // Purchase Date
                    case 3: // Created Date
                        cell.alignment = { horizontal: 'center', vertical: 'middle' };
                        cell.font.color = { argb: 'FF424242' };
                        break;

                    case 4: // Vendor Code
                        cell.alignment = { horizontal: 'center', vertical: 'middle' };
                        cell.font.bold = true;
                        cell.font.color = { argb: 'FF7B1FA2' };
                        break;

                    case 5: // Vendor Name
                        cell.font.bold = true;
                        cell.font.color = { argb: 'FF1976D2' };
                        break;

                    case 7: // Total Items
                    case 8: // Total Quantity
                        cell.alignment = { horizontal: 'center', vertical: 'middle' };
                        cell.font.color = { argb: 'FF388E3C' };
                        break;

                    case 9: // Purchase Price
                    case 11: // Net Amount
                        cell.alignment = { horizontal: 'right', vertical: 'middle' };
                        cell.font.bold = true;
                        if (colNumber === 9) {
                            cell.font.color = { argb: 'FF2E7D32' };
                            fillColor = isEvenRow ? 'FFC8E6C9' : 'FFE8F5E8';
                        } else {
                            cell.font.color = { argb: 'FF1565C0' };
                            fillColor = isEvenRow ? 'FFBBDEFB' : 'FFE3F2FD';
                        }
                        break;

                    case 10: // Discount
                        cell.alignment = { horizontal: 'right', vertical: 'middle' };
                        if (discount > 0) {
                            cell.font.color = { argb: 'FFFF8F00' };
                            fillColor = isEvenRow ? 'FFFFE0B2' : 'FFFFF3E0';
                        }
                        break;

                    case 12: // Status
                        cell.alignment = { horizontal: 'center', vertical: 'middle' };
                        cell.font.bold = true;
                        const status = po.status?.toLowerCase();
                        if (status === 'pending') {
                            cell.font.color = { argb: 'FFFF8F00' };
                            fillColor = isEvenRow ? 'FFFFE0B2' : 'FFFFF3E0';
                        } else if (status === 'delivered' || status === 'completed') {
                            cell.font.color = { argb: 'FF2E7D32' };
                            fillColor = isEvenRow ? 'FFC8E6C9' : 'FFE8F5E8';
                        } else if (status === 'cancelled') {
                            cell.font.color = { argb: 'FFC62828' };
                            fillColor = isEvenRow ? 'FFFFCDD2' : 'FFFFEBEE';
                        }
                        break;

                    case 13: // Star Rating
                        cell.alignment = { horizontal: 'center', vertical: 'middle' };
                        const rating = po.starRatings || 0;
                        if (rating >= 4) {
                            cell.font.color = { argb: 'FF2E7D32' };
                        } else if (rating >= 2) {
                            cell.font.color = { argb: 'FFFF8F00' };
                        } else {
                            cell.font.color = { argb: 'FFC62828' };
                        }
                        cell.value = rating > 0 ? `${rating}★` : 'Not Rated';
                        break;

                    default:
                        cell.alignment = { horizontal: 'left', vertical: 'middle' };
                }

                // Apply fill color
                cell.fill = {
                    type: 'pattern',
                    pattern: 'solid',
                    fgColor: { argb: fillColor }
                };

                // Apply borders
                cell.border = {
                    top: { style: 'thin', color: { argb: 'FF000000' } },
                    left: { style: 'thin', color: { argb: 'FF000000' } },
                    bottom: { style: 'thin', color: { argb: 'FF000000' } },
                    right: { style: 'thin', color: { argb: 'FF000000' } }
                };

                // Text wrapping for products summary
                if (colNumber === 6) {
                    cell.alignment = {
                        horizontal: 'left',
                        vertical: 'top',
                        wrapText: true
                    };
                }
            });
        });

        /* ========================================================================== */
        /* SET COLUMN WIDTHS */
        /* ========================================================================== */
        worksheet.columns = [
            { width: 20 }, // PO Number
            { width: 15 }, // Purchase Date
            { width: 15 }, // Created Date
            { width: 12 }, // Vendor Code
            { width: 25 }, // Vendor Name
            { width: 35 }, // Products Summary
            { width: 12 }, // Total Items
            { width: 15 }, // Total Quantity
            { width: 18 }, // Purchase Price
            { width: 12 }, // Discount
            { width: 18 }, // Net Amount
            { width: 12 }, // Status
            { width: 15 } // Star Rating
        ];

        /* ========================================================================== */
        /* SET ROW HEIGHTS */
        /* ========================================================================== */
        worksheet.getRow(1).height = 30; // Title
        worksheet.getRow(2).height = 20; // Summary
        worksheet.getRow(4).height = 25; // Header

        // Data rows
        for (let i = 5; i <= purchaseOrders.length + 4; i++) {
            worksheet.getRow(i).height = 18;
        }

        /* ========================================================================== */
        /* CREATE PRODUCT DETAILS SHEET */
        /* ========================================================================== */
        const productSheet = workbook.addWorksheet('Product Details');

        // Product title
        productSheet.addRow(['Product Details by Purchase Order']);
        productSheet.mergeCells('A1:G1');

        const productTitleCell = productSheet.getCell('A1');
        productTitleCell.font = {
            name: 'Calibri',
            size: 16,
            bold: true,
            color: { argb: 'FFFFFFFF' }
        };
        productTitleCell.fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: 'FF388E3C' }
        };
        productTitleCell.alignment = { horizontal: 'center', vertical: 'middle' };
        productTitleCell.border = {
            top: { style: 'thick', color: { argb: 'FF000000' } },
            left: { style: 'thick', color: { argb: 'FF000000' } },
            bottom: { style: 'thick', color: { argb: 'FF000000' } },
            right: { style: 'thick', color: { argb: 'FF000000' } }
        };

        productSheet.addRow([]); // Empty row

        // Product headers
        const productHeaders = [
            'PO Number',
            'Product Name',
            'Category',
            'Quantity',
            'Unit Price',
            'Total Price',
            'Status'
        ];

        const productHeaderRow = productSheet.addRow(productHeaders);

        productHeaderRow.eachCell(cell => {
            cell.font = {
                name: 'Calibri',
                size: 12,
                bold: true,
                color: { argb: 'FFFFFFFF' }
            };
            cell.fill = {
                type: 'pattern',
                pattern: 'solid',
                fgColor: { argb: 'FF388E3C' }
            };
            cell.alignment = { horizontal: 'center', vertical: 'middle' };
            cell.border = {
                top: { style: 'thick', color: { argb: 'FF000000' } },
                left: { style: 'thick', color: { argb: 'FF000000' } },
                bottom: { style: 'thick', color: { argb: 'FF000000' } },
                right: { style: 'thick', color: { argb: 'FF000000' } }
            };
        });

        // Add product data
        let productRowIndex = 0;
        purchaseOrders.forEach(po => {
            const products = po.products || [];
            products.forEach(product => {
                const productData = [
                    po.poNumber || `PO-${po.id}`,
                    product.productName || 'Unknown Product',
                    product.category || 'No Category',
                    product.orderedQty || 0,
                    product.unitPrice || 0,
                    (product.orderedQty || 0) * (product.unitPrice || 0),
                    product.status || 'pending'
                ];

                const productRow = productSheet.addRow(productData);
                const isEvenRow = productRowIndex % 2 === 0;

                productRow.eachCell((cell, colNumber) => {
                    cell.font = { name: 'Calibri', size: 10 };
                    cell.fill = {
                        type: 'pattern',
                        pattern: 'solid',
                        fgColor: { argb: isEvenRow ? 'FFE8F5E8' : 'FFFFFFFF' }
                    };
                    cell.border = {
                        top: { style: 'thin', color: { argb: 'FF000000' } },
                        left: { style: 'thin', color: { argb: 'FF000000' } },
                        bottom: { style: 'thin', color: { argb: 'FF000000' } },
                        right: { style: 'thin', color: { argb: 'FF000000' } }
                    };

                    if (colNumber === 4 || colNumber === 5 || colNumber === 6) {
                        cell.alignment = { horizontal: 'right', vertical: 'middle' };
                    } else {
                        cell.alignment = { horizontal: 'center', vertical: 'middle' };
                    }
                });

                productRowIndex++;
            });
        });

        // Set product sheet column widths
        productSheet.columns = [
            { width: 20 }, // PO Number
            { width: 30 }, // Product Name
            { width: 20 }, // Category
            { width: 12 }, // Quantity
            { width: 15 }, // Unit Price
            { width: 15 }, // Total Price
            { width: 12 } // Status
        ];

        /* ========================================================================== */
        /* SET WORKBOOK PROPERTIES */
        /* ========================================================================== */
        workbook.creator = 'Multi Ecom Admin System';
        workbook.title = 'Purchase Orders Management Report';
        workbook.description = 'Professional purchase orders report with vendor and product details';
        workbook.subject = 'Purchase Orders Report';
        workbook.keywords = 'purchase, orders, vendors, products, management';

        /* ========================================================================== */
        /* GENERATE FILENAME & DOWNLOAD */
        /* ========================================================================== */
        const now = new Date();
        const dateStr = now.toISOString().split('T')[0];
        const timeStr = now.toTimeString().split(' ')[0].replace(/:/g, '');
        const filename = `Purchase_Orders_Report_${dateStr}_${timeStr}.xlsx`;

        // Write and download
        const buffer = await workbook.xlsx.writeBuffer();
        const blob = new Blob([buffer], {
            type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        });

        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);

        console.log('✅ Professional Excel file created and downloaded successfully');
    } catch (error) {
        console.error('Error creating professional Excel:', error);
        throw error;
    }
}


/* ========================================================================== */
/* 17. UTILITY FUNCTIONS */
/* ========================================================================== */

/**
 * Format date for display
 */
function formatDate(dateString) {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

/**
 * Format date for Excel export
 */
function formatDateForExcel(dateString) {
    if (!dateString) return 'N/A';
    try {
        const date = new Date(dateString.replace(' ', 'T'));
        return date.toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        });
    } catch (error) {
        return 'Invalid Date';
    }
}

/**
 * Format currency for display
 */
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(amount || 0);
}

/**
 * Get product by ID
 */
function getProductById(productId) {
    return products.find(p => p.id === productId);
}

/**
 * Get vendor by ID
 */
function getVendorById(vendorId) {
    return vendors.find(v => v.id === vendorId);
}

/**
 * Show toast notification
 */
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    
    if (!toast || !toastMessage) {
        console.log('Toast:', message);
        return;
    }
    
    toast.className = 'toast';
    toast.classList.add(type);
    toastMessage.textContent = message;
    
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => toast.classList.remove('show'), 3000);
}

/**
 * Show VIEW modal with enhanced styling
 */
function showViewModal(title, content, icon = 'fas fa-eye') {
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-overlay" onclick="this.parentElement.remove()"></div>
        <div class="modal-container modal-lg">
            <div class="modal-content">
                <div class="modal-header">
                    <h2 class="modal-title"><i class="${icon}"></i> ${title}</h2>
                    <button class="modal-close" onclick="this.closest('.modal').remove()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body view-modal-body">${content}</div>
                <div class="modal-footer">
                    <button class="btn btn-secondary" onclick="this.closest('.modal').remove()">
                        <i class="fas fa-times"></i> Close
                    </button>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

/**
 * Toggle mobile sidebar
 */
function toggleMobileSidebar() {
    const sidebar = document.getElementById('sidebar');
    if (sidebar) sidebar.classList.toggle('open');
}

/**
 * Refresh data
 */
function refreshData() {
    loadPurchaseOrders();
    updateStatistics();
    renderAuditTrail();
    checkLowStock();
    showToast('Data refreshed successfully!', 'info');
    console.log('✅ Data refreshed');
}

/**
 * Logout function
 */
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        window.location.href = 'login.html';
    }
}


/* ========================================================================== */
/* 18. EVENT LISTENERS */
/* ========================================================================== */

/**
 * Setup all event listeners
 */
function setupEventListeners() {
    // Vendor select change
    const vendorSelect = document.getElementById('vendorSelect');
    if (vendorSelect) {
        vendorSelect.addEventListener('change', function() {
            const selectedOption = this.options[this.selectedIndex];
            if (selectedOption.value) {
                document.getElementById('vendorContact').value = selectedOption.dataset.phone || '';
                document.getElementById('vendorEmail').value = selectedOption.dataset.email || '';
            } else {
                document.getElementById('vendorContact').value = '';
                document.getElementById('vendorEmail').value = '';
            }
        });
    }

    // Search input
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keyup', function(e) {
            if (e.key === 'Enter') {
                applyFilters();
            }
        });
    }

    // Global search
    const globalSearchInput = document.getElementById('globalSearchInput');
    if (globalSearchInput) {
        globalSearchInput.addEventListener('input', function() {
            handleGlobalSearch(this.value);
        });
    }

    console.log('✅ Event listeners setup complete');
}


/* ========================================================================== */
/* END OF PURCHASE MANAGEMENT MODULE */
/* ========================================================================== */

console.log('📦 Purchase Management Module Loaded - Ready to use with Professional Excel Export!');
