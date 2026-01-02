// ========================================================================== //
// VENDOR MANAGEMENT SYSTEM - JAVASCRIPT
// Complete vendor management with Auto PO, GRN, and Audit features
// Version: 1.0.0
// Date: December 24, 2025
// ========================================================================== //

// ========================================================================== //
// 1. DUMMY DATA - VENDORS WITH AUTO PO SETTINGS
// ========================================================================== //

const DUMMY_VENDORS = [
    {
        id: 1,
        vendorName: 'ABC Suppliers Pvt Ltd',
        contact: '+91 98765 43210',
        email: 'contact@abcsuppliers.com',
        location: 'Chennai, Tamil Nadu',
        gst: '33AAAPL1234C1Z9',
        rating: 4.8,
        status: 'active',
        autoPOEnabled: true,
        poFrequency: 'weekly',
        minStockTrigger: 10,
        lastOrderDate: '2025-12-20',
        totalOrders: 45,
        avatar: 'AB'
    },
    {
        id: 2,
        vendorName: 'XYZ Materials Corporation',
        contact: '+91 98765 43211',
        email: 'sales@xyzmaterials.com',
        location: 'Coimbatore, Tamil Nadu',
        gst: '33BBBPL5678D2Y8',
        rating: 4.5,
        status: 'active',
        autoPOEnabled: true,
        poFrequency: 'monthly',
        minStockTrigger: 15,
        lastOrderDate: '2025-12-18',
        totalOrders: 32,
        avatar: 'XY'
    },
    {
        id: 3,
        vendorName: 'Global Trading Solutions',
        contact: '+91 98765 43212',
        email: 'info@globaltrading.com',
        location: 'Bangalore, Karnataka',
        gst: '29CCCPL9012E3X7',
        rating: 4.3,
        status: 'active',
        autoPOEnabled: false,
        poFrequency: 'daily',
        minStockTrigger: 5,
        lastOrderDate: '2025-12-22',
        totalOrders: 28,
        avatar: 'GT'
    },
    {
        id: 4,
        vendorName: 'Prime Vendors & Co',
        contact: '+91 98765 43213',
        email: 'orders@primevendors.com',
        location: 'Mumbai, Maharashtra',
        gst: '27DDDPL3456F4W6',
        rating: 4.1,
        status: 'active',
        autoPOEnabled: true,
        poFrequency: 'weekly',
        minStockTrigger: 20,
        lastOrderDate: '2025-12-15',
        totalOrders: 38,
        avatar: 'PV'
    },
    {
        id: 5,
        vendorName: 'Elite Supply Chain',
        contact: '+91 98765 43214',
        email: 'contact@elitesupply.com',
        location: 'Delhi NCR',
        gst: '07EEEPL7890G5V5',
        rating: 3.9,
        status: 'inactive',
        autoPOEnabled: false,
        poFrequency: 'monthly',
        minStockTrigger: 8,
        lastOrderDate: '2025-11-30',
        totalOrders: 15,
        avatar: 'ES'
    },
    {
        id: 6,
        vendorName: 'Metro Industrial Supplies',
        contact: '+91 98765 43215',
        email: 'sales@metrosupplies.com',
        location: 'Pune, Maharashtra',
        gst: '27FFFPL2468H6U4',
        rating: 4.6,
        status: 'active',
        autoPOEnabled: true,
        poFrequency: 'weekly',
        minStockTrigger: 12,
        lastOrderDate: '2025-12-21',
        totalOrders: 41,
        avatar: 'MI'
    },
    {
        id: 7,
        vendorName: 'Universal Parts & Equipment',
        contact: '+91 98765 43216',
        email: 'info@universalparts.com',
        location: 'Hyderabad, Telangana',
        gst: '36GGGPL1357I7T3',
        rating: 4.4,
        status: 'active',
        autoPOEnabled: false,
        poFrequency: 'monthly',
        minStockTrigger: 18,
        lastOrderDate: '2025-12-19',
        totalOrders: 25,
        avatar: 'UP'
    },
    {
        id: 8,
        vendorName: 'Reliable Hardware Solutions',
        contact: '+91 98765 43217',
        email: 'orders@reliablehardware.com',
        location: 'Ahmedabad, Gujarat',
        gst: '24HHHPL8024J8S2',
        rating: 4.7,
        status: 'active',
        autoPOEnabled: true,
        poFrequency: 'weekly',
        minStockTrigger: 10,
        lastOrderDate: '2025-12-23',
        totalOrders: 52,
        avatar: 'RH'
    }
];

// ========================================================================== //
// 2. FAILED DELIVERIES AUDIT DATA
// Tracks vendors who failed to deliver as per PO requirements
// ========================================================================== //

const FAILED_DELIVERIES = [
    {
        id: 1,
        poNumber: 'PO-2025-089',
        vendorId: 5,
        vendorName: 'Elite Supply Chain',
        productName: 'Steel Rods',
        expectedQty: 100,
        receivedQty: 75,
        status: 'partial',
        reason: 'Shortage in warehouse stock',
        date: '2025-12-15',
        grnNumber: 'GRN-2025-145',
        actionTaken: 'PO Extended'
    },
    {
        id: 2,
        poNumber: 'PO-2025-092',
        vendorId: 3,
        vendorName: 'Global Trading Solutions',
        productName: 'Cement Bags',
        expectedQty: 200,
        receivedQty: 0,
        status: 'not-delivered',
        reason: 'Transportation delay - vehicle breakdown',
        date: '2025-12-18',
        grnNumber: 'GRN-2025-148',
        actionTaken: 'PO Pending'
    },
    {
        id: 3,
        poNumber: 'PO-2025-095',
        vendorId: 7,
        vendorName: 'Universal Parts & Equipment',
        productName: 'Hydraulic Oil',
        expectedQty: 50,
        receivedQty: 40,
        status: 'damaged',
        reason: '10 units damaged during transit',
        date: '2025-12-20',
        grnNumber: 'GRN-2025-151',
        actionTaken: 'Replacement Requested'
    }
];

// ========================================================================== //
// 3. GLOBAL VARIABLES
// ========================================================================== //

let vendorData = [...DUMMY_VENDORS]; // Working copy of vendor data
let failedDeliveriesData = [...FAILED_DELIVERIES]; // Failed deliveries copy
let filteredVendors = []; // Stores filtered results
let currentVendorId = null; // Tracks current vendor in edit/view mode
let searchTimeout = null; // Debounce timer for search

// ========================================================================== //
// 4. INITIALIZATION - RUNS WHEN PAGE LOADS
// ========================================================================== //

document.addEventListener('DOMContentLoaded', () => {
    console.log('%c🚀 Vendor Management System Initializing...', 'color: #0CC0BC; font-size: 16px; font-weight: bold;');
    
    // Check authentication
    if (!checkAuthentication()) {
        return;
    }
    
    // Initialize page data
    initializePage();
    
    // Setup event listeners
    setupEventListeners();
    
    // Show welcome toast
    showToast('Vendor Management loaded successfully!', 'success');
    
    // Log statistics
    console.log(`📊 Total Vendors: ${vendorData.length}`);
    console.log(`🤖 Auto PO Enabled: ${vendorData.filter(v => v.autoPOEnabled).length}`);
    console.log(`⚠️ Failed Deliveries: ${failedDeliveriesData.length}`);
    console.log('%c✨ System Ready!', 'color: #00B894; font-size: 14px; font-weight: bold;');
});

// ========================================================================== //
// 5. AUTHENTICATION CHECK
// Verifies user is logged in before allowing access
// ========================================================================== //

function checkAuthentication() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    
    if (!isLoggedIn) {
        console.warn('⚠️ User not authenticated. Redirecting to login...');
        window.location.href = 'index.html';
        return false;
    }
    
    console.log('✅ Authentication verified');
    return true;
}

// ========================================================================== //
// 6. LOGOUT FUNCTION
// Clears session and redirects to login
// ========================================================================== //

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        // Clear all authentication data
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userId');
        localStorage.removeItem('username');
        localStorage.removeItem('userEmail');
        localStorage.removeItem('userType');
        
        console.log('👋 User logged out');
        showToast('Logged out successfully', 'success');
        
        // Redirect to login after 1 second
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    }
}

// ========================================================================== //
// 7. INITIALIZE PAGE
// Loads all data and updates UI components
// ========================================================================== //

function initializePage() {
    console.log('🔄 Initializing page components...');
    
    // Update statistics cards
    updateStatCards();
    
    // Render vendor table
    renderVendorTable();
    
    // Render failed deliveries table
    renderFailedDeliveriesTable();
    
    console.log('✅ Page initialized successfully');
}

// ========================================================================== //
// 8. UPDATE STATISTICS CARDS
// Calculates and displays vendor statistics
// ========================================================================== //

function updateStatCards() {
    console.log('📊 Updating statistics cards...');
    
    // Total vendors
    const totalVendors = vendorData.length;
    const totalVendorsEl = document.getElementById('totalVendors');
    if (totalVendorsEl) {
        totalVendorsEl.textContent = totalVendors;
    }
    
    // Auto PO enabled vendors
    const autoPoVendors = vendorData.filter(v => v.autoPOEnabled).length;
    const autoPoVendorsEl = document.getElementById('autoPoVendors');
    if (autoPoVendorsEl) {
        autoPoVendorsEl.textContent = autoPoVendors;
    }
    
    // Failed deliveries count
    const failedCount = failedDeliveriesData.length;
    const failedDeliveriesEl = document.getElementById('failedDeliveries');
    if (failedDeliveriesEl) {
        failedDeliveriesEl.textContent = failedCount;
    }
    
    console.log(`✅ Stats updated - Total: ${totalVendors}, Auto PO: ${autoPoVendors}, Failed: ${failedCount}`);
}

// ========================================================================== //
// 9. RENDER VENDOR TABLE
// Displays vendors in table format with actions
// ========================================================================== //

function renderVendorTable() {
    console.log('🔄 Rendering vendor table...');
    
    const tbody = document.getElementById('vendorTableBody');
    
    if (!tbody) {
        console.error('❌ Vendor table body not found');
        return;
    }
    
    // Use filtered data if available, otherwise use all vendors
    const dataToDisplay = filteredVendors.length > 0 ? filteredVendors : vendorData;
    
    // Check if no data available
    if (dataToDisplay.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="8" class="empty-state">
                    <i class="fas fa-store"></i>
                    <h3>No Vendors Found</h3>
                    <p>No vendors match your current filters. Try adjusting your search criteria.</p>
                </td>
            </tr>
        `;
        console.log('⚠️ No vendors to display');
        return;
    }
    
    // Generate table rows
    tbody.innerHTML = dataToDisplay.map(vendor => {
        // Auto PO badge
        const autoPOBadge = vendor.autoPOEnabled 
            ? '<span class="status-badge enabled">Enabled</span>' 
            : '<span class="status-badge inactive">Disabled</span>';
        
        // Status badge
        const statusBadge = vendor.status === 'active'
            ? '<span class="status-badge active">Active</span>'
            : '<span class="status-badge inactive">Inactive</span>';
        
        // Rating stars
        const fullStars = Math.floor(vendor.rating);
        const halfStar = vendor.rating % 1 >= 0.5;
        let starsHTML = '';
        
        for (let i = 0; i < fullStars; i++) {
            starsHTML += '<i class="fas fa-star" style="color: #FDCB6E;"></i>';
        }
        if (halfStar) {
            starsHTML += '<i class="fas fa-star-half-alt" style="color: #FDCB6E;"></i>';
        }
        
        // Calculate gradient color for avatar
        const gradients = [
            'linear-gradient(135deg, #667eea, #764ba2)',
            'linear-gradient(135deg, #0CC0BC, #076A70)',
            'linear-gradient(135deg, #fa709a, #fee140)',
            'linear-gradient(135deg, #4facfe, #00f2fe)',
            'linear-gradient(135deg, #43e97b, #38f9d7)',
            'linear-gradient(135deg, #f093fb, #f5576c)',
            'linear-gradient(135deg, #fda085, #f6d365)',
            'linear-gradient(135deg, #a8edea, #fed6e3)'
        ];
        const avatarGradient = gradients[vendor.id % gradients.length];
        
        return `
            <tr>
                <td><strong style="color: var(--brand-primary);">#${vendor.id}</strong></td>
                <td>
                    <div style="display: flex; align-items: center; gap: 12px;">
                        <div style="width: 40px; height: 40px; border-radius: 50%; background: ${avatarGradient}; color: white; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 13px; box-shadow: var(--shadow-sm);">
                            ${vendor.avatar}
                        </div>
                        <div>
                            <div style="font-weight: 600; margin-bottom: 3px; color: var(--text-primary);">${vendor.vendorName}</div>
                            <div style="font-size: 11px; color: var(--text-muted);">
                                <i class="fas fa-shopping-bag" style="font-size: 10px;"></i> ${vendor.totalOrders} Orders
                            </div>
                        </div>
                    </div>
                </td>
                <td>
                    <div style="margin-bottom: 4px;">
                        <i class="fas fa-phone" style="color: var(--brand-primary); font-size: 11px; margin-right: 4px;"></i>
                        <strong>${vendor.contact}</strong>
                    </div>
                    <div style="font-size: 11px; color: var(--text-muted);">
                        <i class="fas fa-envelope" style="font-size: 10px; margin-right: 4px;"></i>
                        ${vendor.email}
                    </div>
                </td>
                <td>
                    <div style="font-weight: 600; margin-bottom: 4px; color: var(--text-primary);">
                        <i class="fas fa-map-marker-alt" style="color: var(--brand-primary); font-size: 11px; margin-right: 4px;"></i>
                        ${vendor.location}
                    </div>
                    <div style="font-size: 11px; color: var(--text-muted);">GST: ${vendor.gst}</div>
                </td>
                <td>${autoPOBadge}</td>
                <td>
                    <div style="display: flex; align-items: center; gap: 4px; margin-bottom: 3px;">
                        ${starsHTML}
                    </div>
                    <div style="font-weight: 700; color: var(--text-primary); font-size: 14px;">
                        ${vendor.rating}/5.0
                    </div>
                </td>
                <td>${statusBadge}</td>
                <td>
                    <button class="table-action-btn view" onclick="viewVendor(${vendor.id})" title="View Details">
                        <i class="fas fa-eye"></i>
                        View
                    </button>
                    <button class="table-action-btn edit" onclick="editVendor(${vendor.id})" title="Edit Vendor">
                        <i class="fas fa-edit"></i>
                        Edit
                    </button>
                    <button class="table-action-btn delete" onclick="deleteVendor(${vendor.id})" title="Delete Vendor">
                        <i class="fas fa-trash"></i>
                        Delete
                    </button>
                </td>
            </tr>
        `;
    }).join('');
    
    console.log(`✅ Rendered ${dataToDisplay.length} vendors in table`);
}

// ========================================================================== //
// 10. RENDER FAILED DELIVERIES TABLE
// Shows audit trail of failed/partial deliveries
// ========================================================================== //

function renderFailedDeliveriesTable() {
    console.log('🔄 Rendering failed deliveries table...');
    
    const tbody = document.getElementById('failedDeliveriesBody');
    
    if (!tbody) {
        console.error('❌ Failed deliveries table body not found');
        return;
    }
    
    if (failedDeliveriesData.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="8" class="empty-state">
                    <i class="fas fa-check-circle" style="color: var(--success);"></i>
                    <h3>No Failed Deliveries</h3>
                    <p>All deliveries are on track. Great job!</p>
                </td>
            </tr>
        `;
        console.log('✅ No failed deliveries');
        return;
    }
    
    tbody.innerHTML = failedDeliveriesData.map(delivery => {
        // Status badge based on delivery status
        let statusBadge = '';
        let statusColor = '';
        
        if (delivery.status === 'partial') {
            statusBadge = '<span class="status-badge pending">Partial</span>';
            statusColor = 'var(--warning)';
        } else if (delivery.status === 'not-delivered') {
            statusBadge = '<span class="status-badge inactive">Not Delivered</span>';
            statusColor = 'var(--error)';
        } else if (delivery.status === 'damaged') {
            statusBadge = '<span class="status-badge inactive">Damaged</span>';
            statusColor = 'var(--error)';
        }
        
        return `
            <tr>
                <td>
                    <strong style="color: var(--brand-primary);">${delivery.poNumber}</strong>
                    <div style="font-size: 10px; color: var(--text-muted); margin-top: 2px;">${delivery.date}</div>
                </td>
                <td>
                    <strong>${delivery.vendorName}</strong>
                    <div style="font-size: 10px; color: var(--text-muted); margin-top: 2px;">ID: ${delivery.vendorId}</div>
                </td>
                <td><strong>${delivery.productName}</strong></td>
                <td><strong style="color: var(--success);">${delivery.expectedQty}</strong></td>
                <td><strong style="color: ${statusColor};">${delivery.receivedQty}</strong></td>
                <td>${statusBadge}</td>
                <td>
                    <div style="font-size: 12px; max-width: 220px; line-height: 1.4;">
                        <i class="fas fa-info-circle" style="color: var(--info); margin-right: 4px;"></i>
                        ${delivery.reason}
                    </div>
                </td>
                <td>
                    <button class="table-action-btn view" onclick="viewGRN('${delivery.grnNumber}')" title="View GRN">
                        <i class="fas fa-file-alt"></i>
                        GRN
                    </button>
                    <button class="table-action-btn edit" onclick="extendPO('${delivery.poNumber}')" title="Extend PO">
                        <i class="fas fa-clock"></i>
                        Extend
                    </button>
                </td>
            </tr>
        `;
    }).join('');
    
    console.log(`✅ Rendered ${failedDeliveriesData.length} failed deliveries`);
}

// ========================================================================== //
// 11. MODAL FUNCTIONS - ADD VENDOR
// Opens modal to add new vendor
// ========================================================================== //

function openAddVendorModal() {
    console.log('➕ Opening add vendor modal...');
    
    currentVendorId = null; // Reset current vendor
    
    // Reset form
    const form = document.getElementById('vendorForm');
    if (form) {
        form.reset();
    }
    
    // Update modal title
    const modalTitle = document.getElementById('modalTitle');
    if (modalTitle) {
        modalTitle.textContent = 'Add New Vendor';
    }
    
    // Show modal
    const modal = document.getElementById('vendorModal');
    if (modal) {
        modal.classList.add('active');
        console.log('✅ Add vendor modal opened');
    }
}

// ========================================================================== //
// 12. MODAL FUNCTIONS - EDIT VENDOR
// Opens modal with vendor data pre-filled
// ========================================================================== //

function editVendor(vendorId) {
    console.log(`✏️ Opening edit modal for vendor ID: ${vendorId}`);
    
    currentVendorId = vendorId;
    
    // Find vendor data
    const vendor = vendorData.find(v => v.id === vendorId);
    
    if (!vendor) {
        console.error(`❌ Vendor not found with ID: ${vendorId}`);
        showToast('Vendor not found!', 'error');
        return;
    }
    
    // Populate form with vendor data
    document.getElementById('vendorName').value = vendor.vendorName;
    document.getElementById('vendorContact').value = vendor.contact;
    document.getElementById('vendorEmail').value = vendor.email;
    document.getElementById('vendorLocation').value = vendor.location;
    document.getElementById('vendorGST').value = vendor.gst;
    document.getElementById('vendorRating').value = vendor.rating;
    document.getElementById('autoPoEnabled').value = vendor.autoPOEnabled.toString();
    document.getElementById('poFrequency').value = vendor.poFrequency;
    document.getElementById('minStockTrigger').value = vendor.minStockTrigger;
    
    // Update modal title
    const modalTitle = document.getElementById('modalTitle');
    if (modalTitle) {
        modalTitle.textContent = 'Edit Vendor';
    }
    
    // Show modal
    const modal = document.getElementById('vendorModal');
    if (modal) {
        modal.classList.add('active');
        console.log(`✅ Edit modal opened for: ${vendor.vendorName}`);
    }
}

// ========================================================================== //
// 13. MODAL FUNCTIONS - CLOSE VENDOR MODAL
// Closes the add/edit vendor modal
// ========================================================================== //

function closeVendorModal() {
    console.log('❌ Closing vendor modal...');
    
    const modal = document.getElementById('vendorModal');
    if (modal) {
        modal.classList.remove('active');
    }
    
    const form = document.getElementById('vendorForm');
    if (form) {
        form.reset();
    }
    
    currentVendorId = null;
    console.log('✅ Vendor modal closed');
}

// ========================================================================== //
// 14. SAVE VENDOR
// Creates new vendor or updates existing one
// ========================================================================== //

function saveVendor() {
    console.log('💾 Saving vendor...');
    
    // Get form values
    const vendorName = document.getElementById('vendorName').value.trim();
    const contact = document.getElementById('vendorContact').value.trim();
    const email = document.getElementById('vendorEmail').value.trim();
    const location = document.getElementById('vendorLocation').value.trim();
    const gst = document.getElementById('vendorGST').value.trim();
    const rating = parseFloat(document.getElementById('vendorRating').value);
    const autoPOEnabled = document.getElementById('autoPoEnabled').value === 'true';
    const poFrequency = document.getElementById('poFrequency').value;
    const minStockTrigger = parseInt(document.getElementById('minStockTrigger').value) || 0;
    
    // Basic validation
    if (!vendorName || !contact || !location) {
        console.warn('⚠️ Validation failed: Required fields missing');
        showToast('Please fill all required fields!', 'error');
        return;
    }
    
    // Validate phone number (10 digits)
    const phoneRegex = /^[0-9]{10}$/;
    const cleanedPhone = contact.replace(/[\s\-\+]/g, '').slice(-10);
    if (!phoneRegex.test(cleanedPhone)) {
        console.warn('⚠️ Validation failed: Invalid phone number');
        showToast('Please enter a valid 10-digit phone number!', 'error');
        return;
    }
    
    // Validate email if provided
    if (email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            console.warn('⚠️ Validation failed: Invalid email');
            showToast('Please enter a valid email address!', 'error');
            return;
        }
    }
    
    if (currentVendorId) {
        // UPDATE EXISTING VENDOR
        const vendorIndex = vendorData.findIndex(v => v.id === currentVendorId);
        
        if (vendorIndex !== -1) {
            vendorData[vendorIndex] = {
                ...vendorData[vendorIndex],
                vendorName,
                contact,
                email,
                location,
                gst,
                rating,
                autoPOEnabled,
                poFrequency,
                minStockTrigger
            };
            
            console.log(`✅ Vendor updated successfully: ${vendorName}`);
            showToast(`Vendor "${vendorName}" updated successfully!`, 'success');
        }
    } else {
        // CREATE NEW VENDOR
        const newVendor = {
            id: vendorData.length > 0 ? Math.max(...vendorData.map(v => v.id)) + 1 : 1,
            vendorName,
            contact,
            email,
            location,
            gst,
            rating,
            status: 'active',
            autoPOEnabled,
            poFrequency,
            minStockTrigger,
            lastOrderDate: new Date().toISOString().split('T')[0],
            totalOrders: 0,
            avatar: vendorName.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2)
        };
        
        vendorData.push(newVendor);
        
        console.log(`✅ New vendor created: ${vendorName}`);
        showToast(`Vendor "${vendorName}" added successfully!`, 'success');
    }
    
    // Refresh UI
    updateStatCards();
    renderVendorTable();
    closeVendorModal();
}

// ========================================================================== //
// 15. VIEW VENDOR DETAILS
// Shows complete vendor information in modal
// ========================================================================== //

function viewVendor(vendorId) {
    console.log(`👁️ Viewing vendor details for ID: ${vendorId}`);
    
    const vendor = vendorData.find(v => v.id === vendorId);
    
    if (!vendor) {
        console.error(`❌ Vendor not found with ID: ${vendorId}`);
        showToast('Vendor not found!', 'error');
        return;
    }
    
    // Auto PO status
    const autoPOStatus = vendor.autoPOEnabled
        ? `<span class="status-badge enabled">Enabled</span> - Frequency: <strong>${vendor.poFrequency}</strong>, Min Stock: <strong>${vendor.minStockTrigger}</strong>`
        : '<span class="status-badge inactive">Disabled</span>';
    
    // Rating stars
    const fullStars = Math.floor(vendor.rating);
    const halfStar = vendor.rating % 1 >= 0.5;
    let starsHTML = '';
    
    for (let i = 0; i < fullStars; i++) {
        starsHTML += '<i class="fas fa-star" style="color: #FDCB6E; font-size: 18px;"></i>';
    }
    if (halfStar) {
        starsHTML += '<i class="fas fa-star-half-alt" style="color: #FDCB6E; font-size: 18px;"></i>';
    }
    
    // Populate modal content
    const modalBody = `
        <div style="padding: 10px;">
            <!-- Vendor Header -->
            <div style="display: flex; align-items: center; gap: 24px; margin-bottom: 32px; padding: 20px; background: linear-gradient(135deg, var(--brand-light), var(--bg-tertiary)); border-radius: var(--border-radius); border: 1px solid var(--border-color);">
                <div style="width: 90px; height: 90px; border-radius: 50%; background: linear-gradient(135deg, var(--brand-primary), var(--brand-secondary)); color: white; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 32px; box-shadow: var(--shadow-lg);">
                    ${vendor.avatar}
                </div>
                <div style="flex: 1;">
                    <h2 style="margin: 0 0 8px 0; font-size: 24px; color: var(--text-primary);">${vendor.vendorName}</h2>
                    <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 8px;">
                        ${starsHTML}
                        <span style="font-weight: 700; font-size: 18px; color: var(--text-primary);">${vendor.rating}/5.0</span>
                    </div>
                    <div style="display: flex; align-items: center; gap: 12px;">
                        <span style="color: var(--text-muted);">Vendor ID: <strong>#${vendor.id}</strong></span>
                        <span>•</span>
                        ${vendor.status === 'active' ? '<span class="status-badge active">Active</span>' : '<span class="status-badge inactive">Inactive</span>'}
                    </div>
                </div>
            </div>
            
            <!-- Contact Information -->
            <div style="margin-bottom: 24px;">
                <h3 style="font-size: 16px; font-weight: 700; color: var(--text-primary); margin-bottom: 16px; display: flex; align-items: center; gap: 8px;">
                    <i class="fas fa-address-card" style="color: var(--brand-primary);"></i>
                    Contact Information
                </h3>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px;">
                    <div style="background: var(--bg-tertiary); padding: 14px; border-radius: var(--border-radius); border: 1px solid var(--border-color);">
                        <div style="font-size: 11px; color: var(--text-muted); margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.5px;">Phone Number</div>
                        <div style="font-weight: 600; font-size: 14px; color: var(--text-primary);">
                            <i class="fas fa-phone" style="color: var(--brand-primary); margin-right: 6px;"></i>
                            ${vendor.contact}
                        </div>
                    </div>
                    <div style="background: var(--bg-tertiary); padding: 14px; border-radius: var(--border-radius); border: 1px solid var(--border-color);">
                        <div style="font-size: 11px; color: var(--text-muted); margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.5px;">Email Address</div>
                        <div style="font-weight: 600; font-size: 14px; color: var(--text-primary); word-break: break-all;">
                            <i class="fas fa-envelope" style="color: var(--brand-primary); margin-right: 6px;"></i>
                            ${vendor.email}
                        </div>
                    </div>
                    <div style="background: var(--bg-tertiary); padding: 14px; border-radius: var(--border-radius); border: 1px solid var(--border-color);">
                        <div style="font-size: 11px; color: var(--text-muted); margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.5px;">Location</div>
                        <div style="font-weight: 600; font-size: 14px; color: var(--text-primary);">
                            <i class="fas fa-map-marker-alt" style="color: var(--brand-primary); margin-right: 6px;"></i>
                            ${vendor.location}
                        </div>
                    </div>
                    <div style="background: var(--bg-tertiary); padding: 14px; border-radius: var(--border-radius); border: 1px solid var(--border-color);">
                        <div style="font-size: 11px; color: var(--text-muted); margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.5px;">GST Number</div>
                        <div style="font-weight: 600; font-size: 14px; color: var(--text-primary);">
                            <i class="fas fa-file-invoice" style="color: var(--brand-primary); margin-right: 6px;"></i>
                            ${vendor.gst}
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Auto PO Configuration -->
            <div style="background: var(--brand-light); padding: 16px; border-radius: var(--border-radius); margin-bottom: 24px; border: 2px solid var(--brand-primary);">
                <h3 style="font-size: 16px; font-weight: 700; color: var(--text-primary); margin-bottom: 12px; display: flex; align-items: center; gap: 8px;">
                    <i class="fas fa-robot" style="color: var(--brand-primary);"></i>
                    Auto PO Configuration
                </h3>
                <div style="font-size: 14px; color: var(--text-secondary);">${autoPOStatus}</div>
            </div>
            
            <!-- Statistics -->
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px;">
                <div style="background: linear-gradient(135deg, var(--brand-primary), var(--brand-secondary)); padding: 20px; border-radius: var(--border-radius); color: white; text-align: center; box-shadow: var(--shadow-md);">
                    <div style="font-size: 32px; font-weight: 700; margin-bottom: 4px;">${vendor.totalOrders}</div>
                    <div style="font-size: 12px; opacity: 0.9; text-transform: uppercase; letter-spacing: 0.5px;">Total Orders</div>
                </div>
                <div style="background: linear-gradient(135deg, #f093fb, #f5576c); padding: 20px; border-radius: var(--border-radius); color: white; text-align: center; box-shadow: var(--shadow-md);">
                    <div style="font-size: 20px; font-weight: 700; margin-bottom: 4px;">${vendor.lastOrderDate}</div>
                    <div style="font-size: 12px; opacity: 0.9; text-transform: uppercase; letter-spacing: 0.5px;">Last Order Date</div>
                </div>
                <div style="background: linear-gradient(135deg, #4facfe, #00f2fe); padding: 20px; border-radius: var(--border-radius); color: white; text-align: center; box-shadow: var(--shadow-md);">
                    <div style="font-size: 32px; font-weight: 700; margin-bottom: 4px;">${vendor.rating}</div>
                    <div style="font-size: 12px; opacity: 0.9; text-transform: uppercase; letter-spacing: 0.5px;">Rating Score</div>
                </div>
            </div>
        </div>
    `;
    
    const modalBodyEl = document.getElementById('vendorDetailsBody');
    if (modalBodyEl) {
        modalBodyEl.innerHTML = modalBody;
    }
    
    const modal = document.getElementById('viewVendorModal');
    if (modal) {
        modal.classList.add('active');
        console.log(`✅ Viewing vendor: ${vendor.vendorName}`);
    }
}

// ========================================================================== //
// 16. CLOSE VIEW VENDOR MODAL
// ========================================================================== //

function closeViewVendorModal() {
    console.log('❌ Closing view vendor modal...');
    
    const modal = document.getElementById('viewVendorModal');
    if (modal) {
        modal.classList.remove('active');
        console.log('✅ View vendor modal closed');
    }
}

// ========================================================================== //
// 17. DELETE VENDOR
// Removes vendor from system with confirmation
// ========================================================================== //

function deleteVendor(vendorId) {
    console.log(`🗑️ Delete request for vendor ID: ${vendorId}`);
    
    const vendor = vendorData.find(v => v.id === vendorId);
    
    if (!vendor) {
        console.error(`❌ Vendor not found with ID: ${vendorId}`);
        showToast('Vendor not found!', 'error');
        return;
    }
    
    // Confirmation dialog
    if (confirm(`Are you sure you want to delete "${vendor.vendorName}"?\n\nThis action cannot be undone.`)) {
        // Remove vendor from array
        vendorData = vendorData.filter(v => v.id !== vendorId);
        
        console.log(`✅ Vendor deleted: ${vendor.vendorName}`);
        showToast(`Vendor "${vendor.vendorName}" deleted successfully!`, 'success');
        
        // Refresh UI
        updateStatCards();
        renderVendorTable();
    } else {
        console.log('❌ Delete cancelled by user');
    }
}

// ========================================================================== //
// 18. FILTER FUNCTIONS - APPLY FILTERS
// Apply filters to vendor list
// ========================================================================== //

function applyFilters() {
    console.log('🔍 Applying filters...');
    
    const searchTerm = document.getElementById('searchVendor').value.toLowerCase().trim();
    const statusFilter = document.getElementById('filterStatus').value;
    const autoPoFilter = document.getElementById('filterAutoPO').value;
    
    console.log(`Search: "${searchTerm}", Status: "${statusFilter}", Auto PO: "${autoPoFilter}"`);
    
    // Reset filtered vendors
    filteredVendors = vendorData.filter(vendor => {
        // Search filter (name, contact, email, location)
        const matchesSearch = !searchTerm || 
            vendor.vendorName.toLowerCase().includes(searchTerm) ||
            vendor.contact.includes(searchTerm) ||
            vendor.email.toLowerCase().includes(searchTerm) ||
            vendor.location.toLowerCase().includes(searchTerm);
        
        // Status filter
        const matchesStatus = !statusFilter || vendor.status === statusFilter;
        
        // Auto PO filter
        const matchesAutoPO = !autoPoFilter || 
            (autoPoFilter === 'enabled' && vendor.autoPOEnabled) ||
            (autoPoFilter === 'disabled' && !vendor.autoPOEnabled);
        
        return matchesSearch && matchesStatus && matchesAutoPO;
    });
    
    // Render filtered results
    renderVendorTable();
    
    console.log(`✅ Filters applied - ${filteredVendors.length} vendors matched`);
    showToast(`Found ${filteredVendors.length} vendor(s) matching your filters`, 'info');
}

// ========================================================================== //
// 19. FILTER FUNCTIONS - CLEAR FILTERS
// Resets all filters and shows all vendors
// ========================================================================== //

function clearFilters() {
    console.log('🔄 Clearing all filters...');
    
    // Reset filter inputs
    document.getElementById('searchVendor').value = '';
    document.getElementById('filterStatus').value = '';
    document.getElementById('filterAutoPO').value = '';
    
    // Clear filtered vendors
    filteredVendors = [];
    
    // Render all vendors
    renderVendorTable();
    
    console.log('✅ All filters cleared');
    showToast('Filters cleared successfully!', 'success');
}

// ========================================================================== //
// 20. GRN VIEW FUNCTION
// View Goods Received Note details
// ========================================================================== //

function viewGRN(grnNumber) {
    console.log(`📄 Viewing GRN: ${grnNumber}`);
    showToast(`Opening GRN: ${grnNumber}`, 'info');
    
    // In real implementation, this would open a GRN details modal
    alert(`GRN Number: ${grnNumber}\n\nThis would open the GRN details modal with:\n• Received quantities\n• Vehicle/Transport details\n• LR number\n• Storekeeper signature\n• Quality inspection report\n\n(Feature to be implemented in next version)`);
}

// ========================================================================== //
// 21. EXTEND PO FUNCTION
// Extends purchase order for failed/partial deliveries
// ========================================================================== //

function extendPO(poNumber) {
    console.log(`⏱️ Extending PO: ${poNumber}`);
    
    if (confirm(`Extend Purchase Order: ${poNumber}?\n\nThis will:\n• Create a new PO for remaining quantity\n• Update GRN status\n• Notify vendor\n\nProceed?`)) {
        console.log(`✅ PO ${poNumber} extended`);
        showToast(`PO ${poNumber} extended successfully!`, 'success');
        
        // In real implementation, this would:
        // 1. Calculate remaining quantity
        // 2. Create new PO
        // 3. Update GRN status
        // 4. Send notification to vendor
    } else {
        console.log('❌ PO extension cancelled');
    }
}

// ========================================================================== //
// 22. EXPORT TO EXCEL
// Exports vendor data to CSV/Excel file
// ========================================================================== //

function exportToExcel() {
    console.log('📊 Starting Excel export...');
    showToast('Preparing Excel export...', 'info');
    
    // Prepare data for export
    const dataToExport = filteredVendors.length > 0 ? filteredVendors : vendorData;
    
    console.log(`Exporting ${dataToExport.length} vendors`);
    
    // Create CSV content
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "ID,Vendor Name,Contact,Email,Location,GST,Rating,Status,Auto PO,PO Frequency,Min Stock Trigger,Total Orders,Last Order Date\n";
    
    dataToExport.forEach(vendor => {
        const row = [
            vendor.id,
            `"${vendor.vendorName}"`,
            vendor.contact,
            vendor.email,
            `"${vendor.location}"`,
            vendor.gst,
            vendor.rating,
            vendor.status,
            vendor.autoPOEnabled ? 'Enabled' : 'Disabled',
            vendor.poFrequency,
            vendor.minStockTrigger,
            vendor.totalOrders,
            vendor.lastOrderDate
        ].join(',');
        csvContent += row + "\n";
    });
    
    // Create download link
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    const filename = `Vendor_Data_${new Date().toISOString().split('T')[0]}.csv`;
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    console.log(`✅ Excel exported: ${filename}`);
    showToast(`Exported ${dataToExport.length} vendors to Excel!`, 'success');
}

// ========================================================================== //
// 23. REFRESH DATA
// Reloads all vendor data
// ========================================================================== //

function refreshData() {
    console.log('🔄 Refreshing data...');
    showToast('Refreshing vendor data...', 'info');
    
    // Simulate data refresh (in real app, would fetch from API)
    setTimeout(() => {
        clearFilters();
        updateStatCards();
        renderVendorTable();
        renderFailedDeliveriesTable();
        
        console.log('✅ Data refreshed successfully');
        showToast('Vendor data refreshed successfully!', 'success');
    }, 1000);
}

// ========================================================================== //
// 24. EVENT LISTENERS SETUP
// Attaches event listeners for real-time search and interactions
// ========================================================================== //

function setupEventListeners() {
    console.log('🎧 Setting up event listeners...');
    
    // Real-time search with debounce
    const searchInput = document.getElementById('searchVendor');
    if (searchInput) {
        searchInput.addEventListener('input', () => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(applyFilters, 300); // 300ms debounce
        });
        console.log('✅ Search input listener attached');
    }
    
    // Close modals when clicking overlay
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal-overlay')) {
            closeVendorModal();
            closeViewVendorModal();
        }
    });
    
    // ESC key to close modals
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeVendorModal();
            closeViewVendorModal();
        }
    });
    
    // Close sidebar when clicking outside on mobile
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
    
    console.log('✅ Event listeners setup completed');
}

// ========================================================================== //
// 25. MOBILE SIDEBAR TOGGLE
// Opens/closes sidebar on mobile devices
// ========================================================================== //

function toggleMobileSidebar() {
    console.log('📱 Toggling mobile sidebar...');
    
    const sidebar = document.getElementById('sidebar');
    if (sidebar) {
        sidebar.classList.toggle('open');
        const isOpen = sidebar.classList.contains('open');
        console.log(`✅ Mobile sidebar ${isOpen ? 'opened' : 'closed'}`);
    }
}

// ========================================================================== //
// 26. TOAST NOTIFICATION
// Shows temporary notification messages
// ========================================================================== //

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    
    if (!toast || !toastMessage) {
        console.warn('⚠️ Toast elements not found');
        return;
    }
    
    // Set message
    toastMessage.textContent = message;
    
    // Remove previous type classes
    toast.classList.remove('error', 'warning', 'info', 'success');
    
    // Add type class
    if (type !== 'success') {
        toast.classList.add(type);
    }
    
    // Show toast
    toast.classList.add('show');
    
    // Hide after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
    
    console.log(`🔔 Toast: [${type.toUpperCase()}] ${message}`);
}

// ========================================================================== //
// 27. UTILITY FUNCTIONS
// ========================================================================== //

// Format date to readable format
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { 
        day: '2-digit', 
        month: 'short', 
        year: 'numeric' 
    });
}

// Format currency in Indian format
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0
    }).format(amount);
}

// Generate random avatar color
function getAvatarColor(id) {
    const colors = [
        '#667eea', '#0CC0BC', '#fa709a', '#4facfe',
        '#43e97b', '#f093fb', '#fda085', '#a8edea'
    ];
    return colors[id % colors.length];
}

// ========================================================================== //
// 28. CONSOLE STYLING & FINAL MESSAGE
// ========================================================================== //

console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #0CC0BC;');
console.log('%c🎉 Vendor Management System Ready!', 'color: #0CC0BC; font-size: 20px; font-weight: bold;');
console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #0CC0BC;');
console.log('%c📊 System Statistics:', 'color: #667eea; font-size: 14px; font-weight: bold;');
console.log(`   • Total Vendors: ${vendorData.length}`);
console.log(`   • Auto PO Enabled: ${vendorData.filter(v => v.autoPOEnabled).length}`);
console.log(`   • Failed Deliveries: ${failedDeliveriesData.length}`);
console.log(`   • Active Vendors: ${vendorData.filter(v => v.status === 'active').length}`);
console.log('%c✨ All systems operational!', 'color: #00B894; font-size: 14px; font-weight: bold;');
console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #0CC0BC;');

// ========================================================================== //
// END OF VENDOR MANAGEMENT SYSTEM
// ========================================================================== //
