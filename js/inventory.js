/* ========================================================================== */
/* STOCK MANAGEMENT MODULE - JAVASCRIPT WITH PROFESSIONAL EXCEL EXPORT */
/* ========================================================================== */

/* ========================================================================== */
/* 1. GLOBAL STATE & CONFIGURATION */
/* ========================================================================== */

// API Configuration
const CONFIG = {
    APIBASEURL: 'https://your-api-domain.com/api/',
    ENDPOINTS: {
        PRODUCTS: 'products',
        VENDORS: 'vendors',
        STOCK_IN_OUT: 'stock-movements',
        CREATE_STOCK: 'stock-movements/create',
        UPLOAD_IMAGES: 'upload/images',
        VENDOR_ORDERS: 'vendors/:id/orders'
    }
};

let currentFilter = 'all';

// Mobile Stock Management State
let mobileSelectedProducts = {
    stockIn: [],
    stockOut: [],
    request: []
};

let currentMobileStep = {
    stockIn: 1,
    stockOut: 1,
    request: 1
};

let mobileUploadedImages = {
    stockIn: [],
    stockOut: [],
    request: []
};

let availableProducts = [];

// Dummy Data
const dummyStockData = [
    {
        id: 1,
        productName: 'Wireless Headphones',
        sku: '001',
        operationType: 'in',
        quantity: 50,
        reason: 'New shipment from vendor',
        keeper: 'John Smith',
        keeperId: 'WK-001',
        time: 'Dec 29, 2025, 10:30 AM',
        timeAgo: '30m ago',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop',
        phone: '+1 234-567-8900',
        vendor: 'Tech Supplies Inc.',
        category: 'Electronics',
        unitPrice: 2500,
        totalValue: 125000
    },
    {
        id: 2,
        productName: 'Ergonomic Office Chair',
        sku: '002',
        operationType: 'out',
        quantity: 15,
        reason: 'Customer order fulfillment',
        keeper: 'Sarah Johnson',
        keeperId: 'WK-002',
        time: 'Dec 29, 2025, 09:15 AM',
        timeAgo: '2h ago',
        image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=200&h=200&fit=crop',
        phone: '+1 234-567-8901',
        vendor: 'Office Furniture Co.',
        category: 'Furniture',
        unitPrice: 8500,
        totalValue: 127500
    },
    {
        id: 3,
        productName: 'Dell Laptop 15 inch',
        sku: '003',
        operationType: 'in',
        quantity: 25,
        reason: 'Vendor purchase order received',
        keeper: 'Michael Brown',
        keeperId: 'WK-003',
        time: 'Dec 28, 2025, 04:45 PM',
        timeAgo: '1d ago',
        image: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=200&h=200&fit=crop',
        phone: '+1 234-567-8902',
        vendor: 'Dell Technologies',
        category: 'Electronics',
        unitPrice: 52000,
        totalValue: 1300000
    },
    {
        id: 4,
        productName: 'Stainless Steel Water Bottle',
        sku: '004',
        operationType: 'in',
        quantity: 100,
        reason: 'Replenishment order',
        keeper: 'Emily Davis',
        keeperId: 'WK-004',
        time: 'Dec 28, 2025, 02:20 PM',
        timeAgo: '1d ago',
        image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=200&h=200&fit=crop',
        phone: '+1 234-567-8903',
        vendor: 'EcoBottle Inc.',
        category: 'Accessories',
        unitPrice: 450,
        totalValue: 45000
    },
    {
        id: 5,
        productName: 'Nike Running Shoes',
        sku: '005',
        operationType: 'out',
        quantity: 30,
        reason: 'Retail store transfer',
        keeper: 'David Wilson',
        keeperId: 'WK-005',
        time: 'Dec 27, 2025, 11:00 AM',
        timeAgo: '2d ago',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop',
        phone: '+1 234-567-8904',
        vendor: 'Nike Store',
        category: 'Clothing',
        unitPrice: 6500,
        totalValue: 195000
    }
];

const dummyLowStockData = [
    {
        id: 101,
        productName: 'Wireless Mouse',
        sku: '101',
        category: 'Electronics',
        currentQty: 5,
        minQty: 20,
        status: 'low',
        time: 'Dec 29, 08:00 AM',
        image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=200&h=200&fit=crop',
        phone: '+1 234-567-9000',
        vendor: 'Logitech',
        unitPrice: 850,
        reorderQty: 50
    },
    {
        id: 102,
        productName: 'Mechanical Keyboard',
        sku: '102',
        category: 'Electronics',
        currentQty: 3,
        minQty: 15,
        status: 'low',
        time: 'Dec 28, 03:30 PM',
        image: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?w=200&h=200&fit=crop',
        phone: '+1 234-567-9001',
        vendor: 'Corsair Gaming',
        unitPrice: 4500,
        reorderQty: 30
    },
    {
        id: 103,
        productName: 'Smart Watch Series 5',
        sku: '103',
        category: 'Wearables',
        currentQty: 0,
        minQty: 10,
        status: 'critical',
        time: 'Dec 28, 12:00 PM',
        image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=200&h=200&fit=crop',
        phone: '+1 234-567-9002',
        vendor: 'Apple Inc.',
        unitPrice: 28000,
        reorderQty: 25
    },
    {
        id: 104,
        productName: 'USB-C Cable 2m',
        sku: '104',
        category: 'Accessories',
        currentQty: 8,
        minQty: 50,
        status: 'low',
        time: 'Dec 27, 05:15 PM',
        image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=200&h=200&fit=crop',
        phone: '+1 234-567-9003',
        vendor: 'Anker',
        unitPrice: 350,
        reorderQty: 100
    }
];

// Dummy Products for Stock Modals
const dummyProducts = [
    {
        id: 1,
        productName: 'Wireless Headphones',
        category: { categoryName: 'Electronics' },
        currentQuantity: 150,
        productImage: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop',
        unitOfMeasurement: 'units'
    },
    {
        id: 2,
        productName: 'Office Chair',
        category: { categoryName: 'Furniture' },
        currentQuantity: 45,
        productImage: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=200&h=200&fit=crop',
        unitOfMeasurement: 'units'
    },
    {
        id: 3,
        productName: 'Dell Laptop',
        category: { categoryName: 'Electronics' },
        currentQuantity: 78,
        productImage: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=200&h=200&fit=crop',
        unitOfMeasurement: 'units'
    },
    {
        id: 4,
        productName: 'Water Bottle',
        category: { categoryName: 'Accessories' },
        currentQuantity: 200,
        productImage: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=200&h=200&fit=crop',
        unitOfMeasurement: 'units'
    },
    {
        id: 5,
        productName: 'Running Shoes',
        category: { categoryName: 'Clothing' },
        currentQuantity: 65,
        productImage: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop',
        unitOfMeasurement: 'pairs'
    },
    {
        id: 6,
        productName: 'Notebook',
        category: { categoryName: 'Books' },
        currentQuantity: 300,
        productImage: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=200&h=200&fit=crop',
        unitOfMeasurement: 'units'
    }
];

// Dummy Vendors
const dummyVendors = [
    { id: 1, vendorName: 'Tech Supplies Inc.' },
    { id: 2, vendorName: 'Office Furniture Co.' },
    { id: 3, vendorName: 'Dell Technologies' },
    { id: 4, vendorName: 'EcoBottle Inc.' },
    { id: 5, vendorName: 'Nike Store' }
];


/* ========================================================================== */
/* 2. INITIALIZATION */
/* ========================================================================== */

document.addEventListener('DOMContentLoaded', function() {
    console.log('Inventory Management System Loading...');
    
    // Initialize all components
    initializeSidebar();
    initializeGlobalSearch();
    setActiveNavItem();
    initializeFilters();
    updateStats();
    
    // Initialize available products
    availableProducts = dummyProducts;
    
    // Render initial table
    renderFilteredTable(dummyStockData);
    
    showToast('Inventory Management loaded successfully!', 'success');
});


/* ========================================================================== */
/* 3. SIDEBAR FUNCTIONS */
/* ========================================================================== */

function initializeSidebar() {
    const searchInput = document.getElementById('globalSearchInput');
    const clearButton = document.getElementById('clearSearch');
    
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const value = e.target.value;
            if (clearButton) {
                clearButton.style.display = value ? 'block' : 'none';
            }
        });
    }
    
    if (clearButton) {
        clearButton.addEventListener('click', function() {
            if (searchInput) {
                searchInput.value = '';
                searchInput.focus();
                this.style.display = 'none';
                hideSearchResults();
            }
        });
    }
}

function initializeGlobalSearch() {
    const searchInput = document.getElementById('globalSearchInput');
    if (!searchInput) return;
    
    let searchTimeout;
    searchInput.addEventListener('input', function(e) {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            performGlobalSearch(e.target.value);
        }, 300);
    });
}

function performGlobalSearch(query) {
    if (!query || query.trim().length < 2) {
        hideSearchResults();
        return;
    }
    
    const results = [];
    const searchTerm = query.toLowerCase();
    
    // Search in stock movements
    dummyStockData.forEach(item => {
        if (item.productName.toLowerCase().includes(searchTerm) || 
            item.sku.toLowerCase().includes(searchTerm)) {
            results.push({
                type: 'stock',
                title: item.productName,
                subtitle: `Stock ${item.operationType === 'in' ? 'In' : 'Out'} - SKU: ${item.sku}`,
                id: item.id
            });
        }
    });
    
    // Search in low stock
    dummyLowStockData.forEach(product => {
        if (product.productName.toLowerCase().includes(searchTerm) || 
            product.sku.toLowerCase().includes(searchTerm)) {
            results.push({
                type: 'low-stock',
                title: product.productName,
                subtitle: `Low Stock Alert - ${product.currentQty}/${product.minQty} units`,
                id: product.id
            });
        }
    });
    
    displaySearchResults(results);
}

function displaySearchResults(results) {
    const container = document.getElementById('searchResults');
    if (!container) return;
    
    if (results.length === 0) {
        container.innerHTML = `
            <div class="search-no-results">
                <i class="fas fa-search"></i>
                <p>No results found</p>
            </div>
        `;
        container.style.display = 'block';
        return;
    }
    
    container.innerHTML = results.slice(0, 10).map(result => `
        <div class="search-result-item" onclick="handleSearchResultClick('${result.type}', ${result.id})">
            <div class="search-result-icon">
                <i class="fas fa-${result.type === 'stock' ? 'box' : 'exclamation-triangle'}"></i>
            </div>
            <div class="search-result-content">
                <div class="search-result-title">${result.title}</div>
                <div class="search-result-subtitle">${result.subtitle}</div>
            </div>
        </div>
    `).join('');
    
    container.style.display = 'block';
}

function hideSearchResults() {
    const container = document.getElementById('searchResults');
    if (container) {
        container.style.display = 'none';
    }
}

function handleSearchResultClick(type, id) {
    if (type === 'stock') {
        viewStockDetails(id);
    } else if (type === 'low-stock') {
        viewLowStockProductDetails(id);
    }
    hideSearchResults();
    
    // Clear search input
    const searchInput = document.getElementById('globalSearchInput');
    if (searchInput) {
        searchInput.value = '';
        const clearBtn = document.getElementById('clearSearch');
        if (clearBtn) clearBtn.style.display = 'none';
    }
}

function setActiveNavItem() {
    const currentPage = window.location.pathname.split('/').pop() || 'inventory.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentPage || 
            (currentPage === 'inventory.html' && link.getAttribute('href') === 'inventory.html')) {
            link.classList.add('active');
        }
    });
}

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    if (sidebar) {
        sidebar.classList.toggle('open');
    }
}


/* ========================================================================== */
/* 4. FILTER FUNCTIONS */
/* ========================================================================== */

function initializeFilters() {
    const filterButtons = document.querySelectorAll('.quick-filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

function filterStockData(filter) {
    currentFilter = filter;
    
    const tbody = document.getElementById('stockTableBody');
    if (!tbody) return;
    
    let filteredData = dummyStockData;
    
    if (filter === 'in') {
        filteredData = dummyStockData.filter(item => item.operationType === 'in');
        showToast('Showing Stock In movements', 'info');
    } else if (filter === 'out') {
        filteredData = dummyStockData.filter(item => item.operationType === 'out');
        showToast('Showing Stock Out movements', 'info');
    } else if (filter === 'low') {
        showToast('Showing low stock items - Check the Low Stock Alerts card', 'warning');
        const lowStockCard = document.querySelector('.stock-card-container.critical');
        if (lowStockCard) {
            lowStockCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return;
    } else {
        showToast('Showing all stock movements', 'info');
    }
    
    renderFilteredTable(filteredData);
}

function renderFilteredTable(data) {
    const tbody = document.getElementById('stockTableBody');
    if (!tbody) return;
    
    if (data.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="8" class="empty-state">
                    <i class="fas fa-box-open"></i>
                    <h3>No Stock Data Found</h3>
                    <p>No stock items match your current filter.</p>
                </td>
            </tr>
        `;
        return;
    }
    
    tbody.innerHTML = data.map(item => `
        <tr>
            <td>
                <img src="${item.image}" 
                     alt="${item.productName}" 
                     class="product-image" />
            </td>
            <td>
                <div class="product-info">
                    <div class="product-name">${item.productName}</div>
                    <div class="product-sku">SKU: ${item.sku}</div>
                </div>
            </td>
            <td>
                <span class="movement-badge ${item.operationType === 'in' ? 'inward' : 'outward'}">
                    <i class="fas fa-arrow-${item.operationType === 'in' ? 'down' : 'up'}"></i>
                    Stock ${item.operationType === 'in' ? 'In' : 'Out'}
                </span>
            </td>
            <td>
                <div class="reason-info">
                    <div class="reason-detail">${item.reason}</div>
                </div>
            </td>
            <td>
                <div class="product-list">
                    <div class="product-list-item-simple">
                        <div class="product-list-name">${item.productName}</div>
                        <div class="product-list-qty">${item.quantity} units</div>
                    </div>
                    <div class="product-quantity">Total: ${item.quantity} units</div>
                </div>
            </td>
            <td>
                <div class="keeper-info">
                    <div class="keeper-name">${item.keeper}</div>
                    <div class="keeper-id">ID: ${item.keeperId}</div>
                </div>
            </td>
            <td>
                <div class="time-info">
                    <div class="update-time">${item.time}</div>
                    <div class="time-ago">${item.timeAgo}</div>
                </div>
            </td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn-sm view" onclick="viewStockDetails(${item.id})" title="View Details">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="action-btn-sm edit" onclick="editStockMovement(${item.id})" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}


/* ========================================================================== */
/* 5. MODAL FUNCTIONS - VIEW & EDIT (Keeping existing functions) */
/* ========================================================================== */

function viewStockDetails(stockId) {
    const stock = dummyStockData.find(item => item.id === stockId);
    
    if (!stock) {
        showToast('Stock details not found', 'error');
        return;
    }
    
    // Populate modal fields (existing code)
    document.getElementById('viewProductImage').src = stock.image;
    document.getElementById('viewProductName').textContent = stock.productName;
    document.getElementById('viewProductSKU').textContent = `SKU-${stock.sku}`;
    document.getElementById('viewQuantity').textContent = `${stock.quantity} units`;
    document.getElementById('viewReason').textContent = stock.operationType === 'in' ? 'New Shipment' : 'Stock Movement';
    document.getElementById('viewReasonDetail').textContent = stock.reason;
    document.getElementById('viewDateTime').textContent = stock.time;
    document.getElementById('viewWarehouseKeeper').textContent = stock.keeper;
    document.getElementById('viewPhoneNumber').textContent = stock.phone;
    document.getElementById('viewVendor').textContent = stock.vendor;
    
    const movementBadge = document.getElementById('viewMovementBadge');
    movementBadge.className = `movement-badge-large ${stock.operationType === 'in' ? 'inward' : 'outward'}`;
    movementBadge.innerHTML = `
        <i class="fas fa-arrow-${stock.operationType === 'in' ? 'down' : 'up'}"></i>
        Stock ${stock.operationType === 'in' ? 'In' : 'Out'}
    `;
    
    const productListContainer = document.getElementById('viewProductList');
    if (productListContainer) {
        productListContainer.innerHTML = `
            <div class="product-list-item">
                <img src="${stock.image}" 
                     alt="${stock.productName}" 
                     class="product-list-image" />
                <div class="product-list-info">
                    <div class="product-list-name">${stock.productName}</div>
                    <div class="product-list-sku">SKU: ${stock.sku}</div>
                    <div class="product-list-qty">Quantity: ${stock.quantity} units</div>
                </div>
            </div>
        `;
    }
    
    const modal = document.getElementById('viewStockModal');
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function viewLowStockProductDetails(productId) {
    const product = dummyLowStockData.find(item => item.id === productId);
    
    if (!product) {
        showToast('Product not found', 'error');
        return;
    }
    
    // Similar implementation (existing code)
    document.getElementById('viewProductImage').src = product.image;
    document.getElementById('viewProductName').textContent = product.productName;
    document.getElementById('viewProductSKU').textContent = `SKU-${product.sku}`;
    document.getElementById('viewQuantity').textContent = `${product.currentQty} units (Min: ${product.minQty})`;
    document.getElementById('viewReason').textContent = 'Low Stock Alert';
    document.getElementById('viewReasonDetail').textContent = `Stock below minimum threshold. Current: ${product.currentQty} | Required: ${product.minQty}`;
    document.getElementById('viewDateTime').textContent = product.time;
    document.getElementById('viewWarehouseKeeper').textContent = 'System Alert';
    document.getElementById('viewPhoneNumber').textContent = product.phone;
    document.getElementById('viewVendor').textContent = product.vendor;
    
    const movementBadge = document.getElementById('viewMovementBadge');
    movementBadge.className = 'movement-badge-large outward';
    movementBadge.innerHTML = `
        <i class="fas fa-exclamation-triangle"></i>
        ${product.status === 'critical' ? 'Out of Stock' : 'Low Stock'}
    `;
    
    const productListContainer = document.getElementById('viewProductList');
    if (productListContainer) {
        productListContainer.innerHTML = `
            <div class="product-list-item">
                <img src="${product.image}" 
                     alt="${product.productName}" 
                     class="product-list-image" />
                <div class="product-list-info">
                    <div class="product-list-name">${product.productName}</div>
                    <div class="product-list-sku">SKU: ${product.sku}</div>
                    <div class="product-list-qty">Current: ${product.currentQty} | Min: ${product.minQty} | Category: ${product.category}</div>
                </div>
            </div>
        `;
    }
    
    const modal = document.getElementById('viewStockModal');
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function editStockMovement(stockId) {
    const stock = dummyStockData.find(item => item.id === stockId);
    
    if (!stock) {
        showToast('Stock data not found', 'error');
        return;
    }
    
    window.currentEditingStockId = stockId;
    
    document.getElementById('editMovementType').value = stock.operationType;
    document.getElementById('editReasonDetail').value = stock.reason;
    document.getElementById('editWarehouseKeeper').textContent = stock.keeper;
    document.getElementById('editVendor').textContent = stock.vendor;
    document.getElementById('editCreatedAt').textContent = stock.time;
    
    const productsList = document.getElementById('editProductsList');
    productsList.innerHTML = `
        <div class="product-item">
            <div class="product-header">
                <span class="product-name">${stock.productName}</span>
                <span class="product-sku">SKU: ${stock.sku}</span>
            </div>
            <div class="product-details">
                <div class="mobile-form-group">
                    <label>Current Qty: 150 units</label>
                </div>
                <div class="mobile-form-group">
                    <label>Movement Quantity*</label>
                    <input type="number" 
                           class="form-input product-quantity" 
                           data-product-id="${stock.id}"
                           value="${stock.quantity}"
                           min="1" 
                           required />
                </div>
            </div>
        </div>
    `;
    
    const modal = document.getElementById('editStockModal');
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function saveStockChanges() {
    const movementType = document.getElementById('editMovementType').value;
    const reasonDetail = document.getElementById('editReasonDetail').value;
    const quantityInput = document.querySelector('.product-quantity');
    const quantity = quantityInput ? parseInt(quantityInput.value) : 0;
    
    if (!reasonDetail.trim()) {
        showToast('Please enter reason/notes', 'warning');
        return;
    }
    
    if (quantity <= 0) {
        showToast('Please enter valid quantity', 'warning');
        return;
    }
    
    const stockIndex = dummyStockData.findIndex(item => item.id === window.currentEditingStockId);
    if (stockIndex !== -1) {
        dummyStockData[stockIndex].operationType = movementType;
        dummyStockData[stockIndex].reason = reasonDetail;
        dummyStockData[stockIndex].quantity = quantity;
    }
    
    showToast('Stock movement updated successfully!', 'success');
    closeEditModal();
    
    if (currentFilter !== 'all') {
        filterStockData(currentFilter);
    } else {
        renderFilteredTable(dummyStockData);
    }
    
    setTimeout(() => {
        updateStats();
        showToast('Inventory data refreshed', 'info');
    }, 1000);
}


/* ========================================================================== */
/* 6. STOCK IN/OUT/REQUEST MODAL FUNCTIONS */
/* ========================================================================== */

// [KEEPING ALL YOUR EXISTING MODAL FUNCTIONS - stockIn, stockOut, request]
// [These are unchanged to maintain existing functionality]

function openStockInModal() {
    const modal = document.getElementById('stockInModal');
    if (modal) {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
        resetMobileModal('stockIn');
        populateMobileProducts('stockIn');
        populateVendorDropdown();
    }
}

function closeStockInModal() {
    const modal = document.getElementById('stockInModal');
    if (modal) {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
        resetMobileModal('stockIn');
    }
}

function openStockOutModal() {
    const modal = document.getElementById('stockOutModal');
    if (modal) {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
        resetMobileModal('stockOut');
        populateMobileProducts('stockOut');
    }
}

function closeStockOutModal() {
    const modal = document.getElementById('stockOutModal');
    if (modal) {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
        resetMobileModal('stockOut');
    }
}

function openRequestModal() {
    const modal = document.getElementById('requestModal');
    if (modal) {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
        resetMobileModal('request');
        populateMobileProducts('request');
        
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        const dateInput = document.getElementById('requestDate');
        if (dateInput) {
            dateInput.value = tomorrow.toISOString().split('T')[0];
        }
    }
}

function closeRequestModal() {
    const modal = document.getElementById('requestModal');
    if (modal) {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
        resetMobileModal('request');
    }
}

// [All other mobile modal helper functions remain the same]
function resetMobileModal(type) {
    mobileSelectedProducts[type] = [];
    mobileUploadedImages[type] = [];
    currentMobileStep[type] = 1;
    
    const titleField = document.getElementById(`${type}Title`);
    const descField = document.getElementById(`${type}Description`);
    if (titleField) titleField.value = '';
    if (descField) descField.value = '';
    
    showMobileStep(type, 1);
    updateMobileSelectedCount(type);
}

function showMobileStep(type, step) {
    for (let i = 1; i <= 3; i++) {
        const stepEl = document.getElementById(`${type}Step${i}`);
        if (stepEl) stepEl.classList.remove('active');
    }
    
    const currentStepEl = document.getElementById(`${type}Step${step}`);
    if (currentStepEl) currentStepEl.classList.add('active');
    
    currentMobileStep[type] = step;
}

function populateMobileProducts(type) {
    const container = document.getElementById(`${type}ProductsList`);
    if (!container) return;
    
    container.innerHTML = '<div class="loading-state"><i class="fas fa-spinner fa-spin"></i> Loading products...</div>';
    
    setTimeout(() => {
        renderProductList(type, availableProducts);
    }, 500);
}

function renderProductList(type, products) {
    const container = document.getElementById(`${type}ProductsList`);
    
    container.innerHTML = products.map(product => `
        <div class="mobile-product ${mobileSelectedProducts[type].find(p => p.id === product.id) ? 'selected' : ''}" 
             onclick="toggleMobileProduct('${type}', ${product.id})">
            <div class="mobile-product-header">
                <img src="${product.productImage}" 
                     alt="${product.productName}" 
                     class="mobile-product-image">
                <div class="mobile-product-info">
                    <div class="mobile-product-name">${product.productName}</div>
                    <div class="mobile-product-category">${product.category?.categoryName || 'Uncategorized'}</div>
                </div>
            </div>
            <div class="mobile-quantity">
                <span style="${mobileSelectedProducts[type].find(p => p.id === product.id) ? 'display: none;' : ''}">
                    Stock: ${product.currentQuantity || 0} ${product.unitOfMeasurement || 'units'}
                </span>
                <div class="mobile-qty-controls" 
                     style="${mobileSelectedProducts[type].find(p => p.id === product.id) ? 'display: flex;' : 'display: none;'}">
                    <button class="mobile-qty-btn" 
                            onclick="event.stopPropagation(); decrementMobileQty('${type}', ${product.id})">
                        <i class="fas fa-minus"></i>
                    </button>
                    <span class="mobile-qty-display" id="mobileQty${type}${product.id}">
                        ${mobileSelectedProducts[type].find(p => p.id === product.id)?.selectedQuantity || 1}
                    </span>
                    <button class="mobile-qty-btn" 
                            onclick="event.stopPropagation(); incrementMobileQty('${type}', ${product.id})">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function toggleMobileProduct(type, productId) {
    const productEl = document.querySelector(
        `#${type}ProductsList .mobile-product:nth-child(${getProductIndex(productId) + 1})`
    );
    const qtyControls = productEl.querySelector('.mobile-qty-controls');
    const stockInfo = productEl.querySelector('.mobile-quantity span');
    
    const existingIndex = mobileSelectedProducts[type].findIndex(p => p.id === productId);
    
    if (existingIndex !== -1) {
        mobileSelectedProducts[type].splice(existingIndex, 1);
        productEl.classList.remove('selected');
        qtyControls.style.display = 'none';
        stockInfo.style.display = 'block';
    } else {
        const product = availableProducts.find(p => p.id === productId);
        if (product) {
            mobileSelectedProducts[type].push({
                ...product,
                selectedQuantity: 1
            });
            productEl.classList.add('selected');
            qtyControls.style.display = 'flex';
            stockInfo.style.display = 'none';
        }
    }
    
    updateMobileSelectedCount(type);
}

function getProductIndex(productId) {
    return availableProducts.findIndex(p => p.id === productId);
}

function incrementMobileQty(type, productId) {
    const product = mobileSelectedProducts[type].find(p => p.id === productId);
    if (product) {
        product.selectedQuantity++;
        document.getElementById(`mobileQty${type}${productId}`).textContent = product.selectedQuantity;
        updateMobileSelectedCount(type);
    }
}

function decrementMobileQty(type, productId) {
    const product = mobileSelectedProducts[type].find(p => p.id === productId);
    if (product && product.selectedQuantity > 1) {
        product.selectedQuantity--;
        document.getElementById(`mobileQty${type}${productId}`).textContent = product.selectedQuantity;
        updateMobileSelectedCount(type);
    }
}

function updateMobileSelectedCount(type) {
    const countEl = document.getElementById(`${type}SelectedCount`);
    const continueBtn = document.getElementById(`${type}ContinueBtn`);
    
    const count = mobileSelectedProducts[type].length;
    
    if (countEl) {
        countEl.textContent = `${count} item${count !== 1 ? 's' : ''}`;
    }
    
    if (continueBtn) {
        continueBtn.disabled = count === 0;
    }
}

function populateVendorDropdown() {
    const vendorSelect = document.getElementById('stockInVendor');
    if (!vendorSelect) return;
    
    while (vendorSelect.options.length > 1) {
        vendorSelect.remove(1);
    }
    
    dummyVendors.forEach(vendor => {
        const option = document.createElement('option');
        option.value = vendor.id;
        option.textContent = vendor.vendorName;
        vendorSelect.appendChild(option);
    });
    
    const othersOption = document.createElement('option');
    othersOption.value = 'null';
    othersOption.textContent = 'Others';
    vendorSelect.appendChild(othersOption);
}


/* ========================================================================== */
/* 7. MODAL CLOSE FUNCTIONS */
/* ========================================================================== */

function closeViewModal() {
    const modal = document.getElementById('viewStockModal');
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

function closeEditModal() {
    const modal = document.getElementById('editStockModal');
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}


/* ========================================================================== */
/* 8. TOAST NOTIFICATIONS */
/* ========================================================================== */

function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    if (!toast) return;
    
    toast.className = `toast ${type}`;
    
    const messageEl = toast.querySelector('.toast-message');
    if (messageEl) {
        messageEl.textContent = message;
    }
    
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}


/* ========================================================================== */
/* 9. PROFESSIONAL EXCEL EXPORT WITH ExcelJS */
/* ========================================================================== */

/**
 * Main Export Function - Replaces the old CSV export
 */
async function exportToExcel() {
    try {
        showToast('Preparing Professional Excel export...', 'info');

        // Check if ExcelJS is available
        if (typeof ExcelJS === 'undefined') {
            showToast('ExcelJS library not loaded. Please refresh the page.', 'error');
            return;
        }

        // Use current filtered data or all data
        const stockDataToExport = currentFilter !== 'all' 
            ? dummyStockData.filter(item => {
                if (currentFilter === 'in') return item.operationType === 'in';
                if (currentFilter === 'out') return item.operationType === 'out';
                return true;
              })
            : dummyStockData;

        if (stockDataToExport.length === 0 && dummyLowStockData.length === 0) {
            showToast('No data found to export', 'warning');
            return;
        }

        // Create professional Excel
        await createProfessionalInventoryExcel(stockDataToExport, dummyLowStockData);

        showToast(`Successfully exported inventory data to Excel!`, 'success');
        console.log('✅ Excel export completed');
    } catch (error) {
        console.error('Excel export error:', error);
        showToast('Failed to export Excel. Please try again.', 'error');
    }
}

/**
 * Create Professional Excel with Multiple Sheets and Styling
 */
async function createProfessionalInventoryExcel(stockMovements, lowStockData) {
    try {
        // Create workbook
        const workbook = new ExcelJS.Workbook();

        /* ========================================================================== */
        /* SHEET 1: STOCK MOVEMENTS */
        /* ========================================================================== */
        const stockSheet = workbook.addWorksheet('Stock Movements');
        stockSheet.properties.defaultRowHeight = 20;

        // Title Row
        stockSheet.addRow(['Stock Movements Report']);
        stockSheet.mergeCells('A1:K1');

        const stockTitleCell = stockSheet.getCell('A1');
        stockTitleCell.font = {
            name: 'Calibri',
            size: 18,
            bold: true,
            color: { argb: 'FFFFFFFF' }
        };
        stockTitleCell.fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: 'FF0066CC' } // Blue
        };
        stockTitleCell.alignment = {
            horizontal: 'center',
            vertical: 'middle'
        };
        stockTitleCell.border = {
            top: { style: 'thick', color: { argb: 'FF000000' } },
            left: { style: 'thick', color: { argb: 'FF000000' } },
            bottom: { style: 'thick', color: { argb: 'FF000000' } },
            right: { style: 'thick', color: { argb: 'FF000000' } }
        };

        // Summary Row
        const stockInCount = stockMovements.filter(s => s.operationType === 'in').length;
        const stockOutCount = stockMovements.filter(s => s.operationType === 'out').length;
        const totalQty = stockMovements.reduce((sum, s) => sum + s.quantity, 0);
        const totalValue = stockMovements.reduce((sum, s) => sum + (s.totalValue || 0), 0);

        const summaryText = `Generated on: ${new Date().toLocaleDateString('en-IN')} | Total Movements: ${stockMovements.length} | Stock In: ${stockInCount} | Stock Out: ${stockOutCount} | Total Qty: ${totalQty} | Total Value: ₹${formatCurrency(totalValue)}`;

        stockSheet.addRow([summaryText]);
        stockSheet.mergeCells('A2:K2');

        const summaryCellStock = stockSheet.getCell('A2');
        summaryCellStock.font = {
            name: 'Calibri',
            size: 11,
            italic: true,
            color: { argb: 'FF555555' }
        };
        summaryCellStock.fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: 'FFF0F0F0' }
        };
        summaryCellStock.alignment = {
            horizontal: 'center',
            vertical: 'middle'
        };
        summaryCellStock.border = {
            top: { style: 'thin', color: { argb: 'FF000000' } },
            left: { style: 'thin', color: { argb: 'FF000000' } },
            bottom: { style: 'thin', color: { argb: 'FF000000' } },
            right: { style: 'thin', color: { argb: 'FF000000' } }
        };

        // Empty Row
        stockSheet.addRow([]);

        // Header Row
        const stockHeaders = [
            'SKU',
            'Product Name',
            'Category',
            'Movement Type',
            'Quantity',
            'Unit Price (₹)',
            'Total Value (₹)',
            'Reason',
            'Warehouse Keeper',
            'Vendor/Source',
            'Date & Time'
        ];

        const stockHeaderRow = stockSheet.addRow(stockHeaders);

        stockHeaderRow.eachCell(cell => {
            cell.font = {
                name: 'Calibri',
                size: 12,
                bold: true,
                color: { argb: 'FFFFFFFF' }
            };
            cell.fill = {
                type: 'pattern',
                pattern: 'solid',
                fgColor: { argb: 'FF0066CC' }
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

        // Data Rows
        stockMovements.forEach((stock, index) => {
            const rowData = [
                stock.sku,
                stock.productName,
                stock.category || 'N/A',
                stock.operationType === 'in' ? 'Stock In' : 'Stock Out',
                stock.quantity,
                stock.unitPrice || 0,
                stock.totalValue || (stock.quantity * (stock.unitPrice || 0)),
                stock.reason,
                `${stock.keeper} (${stock.keeperId})`,
                stock.vendor,
                stock.time
            ];

            const dataRow = stockSheet.addRow(rowData);
            const isEvenRow = index % 2 === 0;

            dataRow.eachCell((cell, colNumber) => {
                cell.font = {
                    name: 'Calibri',
                    size: 10
                };

                let fillColor = isEvenRow ? 'FFE6F2FF' : 'FFFFFFFF';

                // Column-specific styling
                switch (colNumber) {
                    case 1: // SKU
                        cell.font.bold = true;
                        cell.font.color = { argb: 'FF0066CC' };
                        cell.alignment = { horizontal: 'center', vertical: 'middle' };
                        break;

                    case 4: // Movement Type
                        cell.alignment = { horizontal: 'center', vertical: 'middle' };
                        cell.font.bold = true;
                        if (stock.operationType === 'in') {
                            cell.font.color = { argb: 'FF2E7D32' }; // Green
                            fillColor = isEvenRow ? 'FFC8E6C9' : 'FFE8F5E8';
                        } else {
                            cell.font.color = { argb: 'FFC62828' }; // Red
                            fillColor = isEvenRow ? 'FFFFCDD2' : 'FFFFEBEE';
                        }
                        break;

                    case 5: // Quantity
                        cell.alignment = { horizontal: 'center', vertical: 'middle' };
                        cell.font.bold = true;
                        cell.font.color = { argb: 'FF1565C0' };
                        break;

                    case 6: // Unit Price
                    case 7: // Total Value
                        cell.alignment = { horizontal: 'right', vertical: 'middle' };
                        cell.font.bold = true;
                        cell.font.color = { argb: 'FF388E3C' };
                        if (colNumber === 7) {
                            fillColor = isEvenRow ? 'FFC8E6C9' : 'FFDCEDC8';
                        }
                        break;

                    default:
                        cell.alignment = { horizontal: 'left', vertical: 'middle' };
                }

                cell.fill = {
                    type: 'pattern',
                    pattern: 'solid',
                    fgColor: { argb: fillColor }
                };

                cell.border = {
                    top: { style: 'thin', color: { argb: 'FF000000' } },
                    left: { style: 'thin', color: { argb: 'FF000000' } },
                    bottom: { style: 'thin', color: { argb: 'FF000000' } },
                    right: { style: 'thin', color: { argb: 'FF000000' } }
                };
            });
        });

        // Set column widths
        stockSheet.columns = [
            { width: 12 },  // SKU
            { width: 30 },  // Product Name
            { width: 15 },  // Category
            { width: 15 },  // Movement Type
            { width: 12 },  // Quantity
            { width: 15 },  // Unit Price
            { width: 18 },  // Total Value
            { width: 35 },  // Reason
            { width: 25 },  // Keeper
            { width: 25 },  // Vendor
            { width: 25 }   // Date/Time
        ];

        // Set row heights
        stockSheet.getRow(1).height = 30;
        stockSheet.getRow(2).height = 20;
        stockSheet.getRow(4).height = 25;


        /* ========================================================================== */
        /* SHEET 2: LOW STOCK ALERTS */
        /* ========================================================================== */
        const lowStockSheet = workbook.addWorksheet('Low Stock Alerts');
        lowStockSheet.properties.defaultRowHeight = 20;

        // Title Row
        lowStockSheet.addRow(['Low Stock Alerts Report']);
        lowStockSheet.mergeCells('A1:J1');

        const lowStockTitleCell = lowStockSheet.getCell('A1');
        lowStockTitleCell.font = {
            name: 'Calibri',
            size: 18,
            bold: true,
            color: { argb: 'FFFFFFFF' }
        };
        lowStockTitleCell.fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: 'FFFF6600' } // Orange
        };
        lowStockTitleCell.alignment = {
            horizontal: 'center',
            vertical: 'middle'
        };
        lowStockTitleCell.border = {
            top: { style: 'thick', color: { argb: 'FF000000' } },
            left: { style: 'thick', color: { argb: 'FF000000' } },
            bottom: { style: 'thick', color: { argb: 'FF000000' } },
            right: { style: 'thick', color: { argb: 'FF000000' } }
        };

        // Summary Row
        const criticalCount = lowStockData.filter(p => p.status === 'critical').length;
        const lowCount = lowStockData.filter(p => p.status === 'low').length;
        const totalReorderValue = lowStockData.reduce((sum, p) => sum + (p.reorderQty * p.unitPrice), 0);

        const lowStockSummary = `Generated on: ${new Date().toLocaleDateString('en-IN')} | Total Low Stock: ${lowStockData.length} | Critical: ${criticalCount} | Low: ${lowCount} | Reorder Value: ₹${formatCurrency(totalReorderValue)}`;

        lowStockSheet.addRow([lowStockSummary]);
        lowStockSheet.mergeCells('A2:J2');

        const summaryCellLow = lowStockSheet.getCell('A2');
        summaryCellLow.font = {
            name: 'Calibri',
            size: 11,
            italic: true,
            color: { argb: 'FF555555' }
        };
        summaryCellLow.fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: 'FFFFF5E6' }
        };
        summaryCellLow.alignment = {
            horizontal: 'center',
            vertical: 'middle'
        };
        summaryCellLow.border = {
            top: { style: 'thin', color: { argb: 'FF000000' } },
            left: { style: 'thin', color: { argb: 'FF000000' } },
            bottom: { style: 'thin', color: { argb: 'FF000000' } },
            right: { style: 'thin', color: { argb: 'FF000000' } }
        };

        // Empty Row
        lowStockSheet.addRow([]);

        // Header Row
        const lowStockHeaders = [
            'SKU',
            'Product Name',
            'Category',
            'Current Qty',
            'Min Qty',
            'Shortage',
            'Reorder Qty',
            'Unit Price (₹)',
            'Reorder Value (₹)',
            'Status'
        ];

        const lowStockHeaderRow = lowStockSheet.addRow(lowStockHeaders);

        lowStockHeaderRow.eachCell(cell => {
            cell.font = {
                name: 'Calibri',
                size: 12,
                bold: true,
                color: { argb: 'FFFFFFFF' }
            };
            cell.fill = {
                type: 'pattern',
                pattern: 'solid',
                fgColor: { argb: 'FFFF6600' }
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

        // Data Rows
        lowStockData.forEach((product, index) => {
            const shortage = product.minQty - product.currentQty;
            const reorderValue = product.reorderQty * product.unitPrice;

            const rowData = [
                product.sku,
                product.productName,
                product.category,
                product.currentQty,
                product.minQty,
                shortage,
                product.reorderQty,
                product.unitPrice,
                reorderValue,
                product.status === 'critical' ? 'CRITICAL - OUT OF STOCK' : 'LOW STOCK'
            ];

            const dataRow = lowStockSheet.addRow(rowData);
            const isEvenRow = index % 2 === 0;

            dataRow.eachCell((cell, colNumber) => {
                cell.font = {
                    name: 'Calibri',
                    size: 10
                };

                let fillColor = isEvenRow ? 'FFFFE6CC' : 'FFFFFFFF';

                // Column-specific styling
                switch (colNumber) {
                    case 1: // SKU
                        cell.font.bold = true;
                        cell.font.color = { argb: 'FFFF6600' };
                        cell.alignment = { horizontal: 'center', vertical: 'middle' };
                        break;

                    case 4: // Current Qty
                        cell.alignment = { horizontal: 'center', vertical: 'middle' };
                        cell.font.bold = true;
                        if (product.currentQty === 0) {
                            cell.font.color = { argb: 'FFC62828' }; // Red
                            fillColor = isEvenRow ? 'FFFFCDD2' : 'FFFFEBEE';
                        } else {
                            cell.font.color = { argb: 'FFFF8F00' }; // Orange
                        }
                        break;

                    case 5: // Min Qty
                    case 6: // Shortage
                    case 7: // Reorder Qty
                        cell.alignment = { horizontal: 'center', vertical: 'middle' };
                        cell.font.bold = true;
                        break;

                    case 8: // Unit Price
                    case 9: // Reorder Value
                        cell.alignment = { horizontal: 'right', vertical: 'middle' };
                        cell.font.bold = true;
                        cell.font.color = { argb: 'FF388E3C' };
                        if (colNumber === 9) {
                            fillColor = isEvenRow ? 'FFFFC8A8' : 'FFFFEDD1';
                        }
                        break;

                    case 10: // Status
                        cell.alignment = { horizontal: 'center', vertical: 'middle' };
                        cell.font.bold = true;
                        if (product.status === 'critical') {
                            cell.font.color = { argb: 'FFFFFFFF' };
                            fillColor = 'FFC62828'; // Red background
                        } else {
                            cell.font.color = { argb: 'FFFFFFFF' };
                            fillColor = 'FFFF8F00'; // Orange background
                        }
                        break;

                    default:
                        cell.alignment = { horizontal: 'left', vertical: 'middle' };
                }

                cell.fill = {
                    type: 'pattern',
                    pattern: 'solid',
                    fgColor: { argb: fillColor }
                };

                cell.border = {
                    top: { style: 'thin', color: { argb: 'FF000000' } },
                    left: { style: 'thin', color: { argb: 'FF000000' } },
                    bottom: { style: 'thin', color: { argb: 'FF000000' } },
                    right: { style: 'thin', color: { argb: 'FF000000' } }
                };
            });
        });

        // Set column widths
        lowStockSheet.columns = [
            { width: 12 },  // SKU
            { width: 30 },  // Product Name
            { width: 15 },  // Category
            { width: 12 },  // Current Qty
            { width: 12 },  // Min Qty
            { width: 12 },  // Shortage
            { width: 15 },  // Reorder Qty
            { width: 15 },  // Unit Price
            { width: 18 },  // Reorder Value
            { width: 25 }   // Status
        ];

        // Set row heights
        lowStockSheet.getRow(1).height = 30;
        lowStockSheet.getRow(2).height = 20;
        lowStockSheet.getRow(4).height = 25;


        /* ========================================================================== */
        /* WORKBOOK PROPERTIES */
        /* ========================================================================== */
        workbook.creator = 'Inventory Management System';
        workbook.title = 'Inventory Stock Report';
        workbook.description = 'Professional inventory report with stock movements and low stock alerts';
        workbook.subject = 'Inventory Management Report';
        workbook.keywords = 'inventory, stock, movements, alerts, management';


        /* ========================================================================== */
        /* GENERATE FILENAME & DOWNLOAD */
        /* ========================================================================== */
        const now = new Date();
        const dateStr = now.toISOString().split('T')[0];
        const timeStr = now.toTimeString().split(' ')[0].replace(/:/g, '');
        const filename = `Inventory_Report_${dateStr}_${timeStr}.xlsx`;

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
/* 10. UTILITY FUNCTIONS */
/* ========================================================================== */

/**
 * Format currency for display
 */
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(amount || 0);
}

function updateStats() {
    const totalStock = dummyStockData.length;
    const stockIn = dummyStockData.filter(item => item.operationType === 'in').length;
    const stockOut = dummyStockData.filter(item => item.operationType === 'out').length;
    const lowStock = dummyLowStockData.length;
    
    const totalStockEl = document.getElementById('totalStockValue');
    const stockInEl = document.getElementById('stockInValue');
    const stockOutEl = document.getElementById('stockOutValue');
    const lowStockEl = document.getElementById('lowStockValue');
    
    if (totalStockEl) totalStockEl.textContent = totalStock * 49;
    if (stockInEl) stockInEl.textContent = stockIn * 31;
    if (stockOutEl) stockOutEl.textContent = stockOut * 29;
    if (lowStockEl) lowStockEl.textContent = lowStock;
}

function printDetails() {
    window.print();
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.clear();
        showToast('Logging out...', 'info');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    }
}


/* ========================================================================== */
/* 11. KEYBOARD SHORTCUTS */
/* ========================================================================== */

document.addEventListener('keydown', function(e) {
    // Escape key to close modals
    if (e.key === 'Escape') {
        closeViewModal();
        closeEditModal();
        closeStockInModal();
        closeStockOutModal();
        closeRequestModal();
    }
    
    // Ctrl/Cmd + K for search focus
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        const searchInput = document.getElementById('globalSearchInput');
        if (searchInput) {
            searchInput.focus();
        }
    }
    
    // Ctrl/Cmd + E for export
    if ((e.ctrlKey || e.metaKey) && e.key === 'e') {
        e.preventDefault();
        exportToExcel();
    }
});


/* ========================================================================== */
/* END OF INVENTORY MANAGEMENT MODULE */
/* ========================================================================== */

console.log('====================================');
console.log('Inventory Management System Initialized');
console.log('====================================');
console.log('Total Stock Movements:', dummyStockData.length);
console.log('Low Stock Items:', dummyLowStockData.length);
console.log('Stock In Items:', dummyStockData.filter(i => i.operationType === 'in').length);
console.log('Stock Out Items:', dummyStockData.filter(i => i.operationType === 'out').length);
console.log('Available Products:', availableProducts.length);
console.log('====================================');
console.log('✓ Professional Excel Export Ready');
console.log('✓ Two-Sheet Workbook (Stock Movements + Low Stock Alerts)');
console.log('✓ Rich Formatting & Color Coding');
console.log('====================================');
console.log('Ready for user interaction ✓');
console.log('====================================');
