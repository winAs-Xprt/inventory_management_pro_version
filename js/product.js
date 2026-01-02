console.log('✅ JavaScript file loaded successfully!');

// DATA
let categories = [
    { id: 1, categoryName: 'Electronics', created_At: '2024-01-15' },
    { id: 2, categoryName: 'Furniture', created_At: '2024-01-16' },
    { id: 3, categoryName: 'Stationery', created_At: '2024-01-17' }
];

let vendors = [
    { id: 1, vendorName: 'Tech Solutions Ltd', isActive: true },
    { id: 2, vendorName: 'Office Mart India', isActive: true },
    { id: 3, vendorName: 'Furniture World', isActive: true }
];

let units = ['Piece', 'Pack', 'Box', 'Set', 'Dozen', 'Unit', 'Kilogram (kg)', 'Liter (L)'];

let products = [
    {
        id: 1, productName: 'Wireless Mouse', categoryId: 1, vendorId: 1,
        productImage: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400',
        description: 'Ergonomic wireless mouse', useCase: 'Office Use',
        currentQuantity: 150, minQuantityThreshold: 20, unitOfMeasurement: 'Piece',
        purchasePrice: 450, sellingPrice: 650, productCode: 'ELEC-WM-001',
        status: 'normal', brand: 'Logitech', updated_At: '2024-12-20'
    },
    {
        id: 2, productName: 'Office Chair', categoryId: 2, vendorId: 3,
        productImage: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=400',
        description: 'Executive chair', useCase: 'Seating',
        currentQuantity: 8, minQuantityThreshold: 10, unitOfMeasurement: 'Piece',
        purchasePrice: 5500, sellingPrice: 7500, productCode: 'FURN-OC-002',
        status: 'low', brand: 'ErgoMax', updated_At: '2024-12-18'
    },
    {
        id: 3, productName: 'A4 Paper', categoryId: 3, vendorId: 2,
        productImage: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400',
        description: '500 sheets', useCase: 'Printing',
        currentQuantity: 250, minQuantityThreshold: 50, unitOfMeasurement: 'Pack',
        purchasePrice: 180, sellingPrice: 250, productCode: 'STAT-A4-003',
        status: 'normal', brand: 'JK Copier', updated_At: '2024-12-22'
    }
];

let filteredProducts = [...products];
let currentPage = 1;
const PRODUCTS_PER_PAGE = 10;

// INITIALIZE
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Initializing app...');
    updateDropdowns();
    updateStats();
    renderTable();
    setupFilters();
    console.log('✅ App ready!');
});

// UPDATE DROPDOWNS
function updateDropdowns() {
    const catDropdown = document.getElementById('productCategory');
    const filterCat = document.getElementById('filterCategory');
    const vendorDropdown = document.getElementById('productVendor');
    const filterVendor = document.getElementById('filterVendor');
    const unitDropdown = document.getElementById('productUnit');
    
    if (catDropdown) {
        categories.forEach(c => {
            catDropdown.add(new Option(c.categoryName, c.id));
        });
    }
    
    if (filterCat) {
        categories.forEach(c => {
            filterCat.add(new Option(c.categoryName, c.id));
        });
    }
    
    if (vendorDropdown) {
        vendors.forEach(v => {
            vendorDropdown.add(new Option(v.vendorName, v.id));
        });
    }
    
    if (filterVendor) {
        vendors.forEach(v => {
            filterVendor.add(new Option(v.vendorName, v.id));
        });
    }
    
    if (unitDropdown) {
        units.forEach(u => {
            unitDropdown.add(new Option(u, u));
        });
    }
}

// UPDATE STATS
function updateStats() {
    document.getElementById('totalProducts').textContent = products.length;
    document.getElementById('activeCategories').textContent = categories.length;
    document.getElementById('lowStockItems').textContent = products.filter(p => p.status !== 'normal').length;
    const totalValue = products.reduce((sum, p) => sum + (p.purchasePrice * p.currentQuantity), 0);
    document.getElementById('totalValue').textContent = '₹' + totalValue.toLocaleString();
}

// RENDER TABLE
function renderTable() {
    const tbody = document.getElementById('productTableBody');
    if (!tbody) return;
    
    if (filteredProducts.length === 0) {
        tbody.innerHTML = '<tr><td colspan="13" style="text-align:center; padding:40px"><h3>No Products Found</h3></td></tr>';
        return;
    }
    
    tbody.innerHTML = filteredProducts.map(p => `
        <tr>
            <td><img src="${p.productImage}" class="product-image" style="width:50px; height:50px; border-radius:8px;" onerror="this.src='https://via.placeholder.com/50'"></td>
            <td><strong>${p.productName}</strong><br><small style="color:#999">${p.brand}</small></td>
            <td><span style="background:#E6FFFE; color:#076A70; padding:4px 10px; border-radius:12px; font-size:11px; font-weight:600">${getCategoryName(p.categoryId)}</span></td>
            <td><code style="font-size:10px">${p.productCode}</code></td>
            <td><strong style="color:${getStockColor(p.status)}">${p.currentQuantity}</strong></td>
            <td>${p.minQuantityThreshold}</td>
            <td>${p.unitOfMeasurement}</td>
            <td>₹${p.purchasePrice.toLocaleString()}</td>
            <td>${getVendorName(p.vendorId)}</td>
            <td>${p.useCase}</td>
            <td><span class="status-badge ${p.status}" style="padding:5px 12px; border-radius:14px; font-size:10px; font-weight:700">${p.status.toUpperCase()}</span></td>
            <td>${p.updated_At}</td>
            <td>
                <button class="action-btn edit" onclick="editProduct(${p.id})" style="background:#098899; color:white; padding:6px 10px; border:none; border-radius:6px; cursor:pointer; margin:0 3px"><i class="fas fa-edit"></i></button>
                <button class="action-btn delete" onclick="deleteProduct(${p.id})" style="background:#E74C3C; color:white; padding:6px 10px; border:none; border-radius:6px; cursor:pointer; margin:0 3px"><i class="fas fa-trash"></i></button>
            </td>
        </tr>
    `).join('');
}

// SETUP FILTERS
function setupFilters() {
    const search = document.getElementById('searchProduct');
    if (search) {
        search.addEventListener('input', applyFilters);
    }
    
    const filterCat = document.getElementById('filterCategory');
    if (filterCat) {
        filterCat.addEventListener('change', applyFilters);
    }
    
    const filterVend = document.getElementById('filterVendor');
    if (filterVend) {
        filterVend.addEventListener('change', applyFilters);
    }
    
    const filterStock = document.getElementById('filterStock');
    if (filterStock) {
        filterStock.addEventListener('change', applyFilters);
    }
}

// APPLY FILTERS
function applyFilters() {
    const search = document.getElementById('searchProduct').value.toLowerCase();
    const categoryId = document.getElementById('filterCategory').value;
    const vendorId = document.getElementById('filterVendor').value;
    const status = document.getElementById('filterStock').value;
    
    filteredProducts = products.filter(p => {
        const matchSearch = !search || p.productName.toLowerCase().includes(search) || p.productCode.toLowerCase().includes(search);
        const matchCategory = !categoryId || p.categoryId == categoryId;
        const matchVendor = !vendorId || p.vendorId == vendorId;
        const matchStatus = !status || p.status === status;
        
        return matchSearch && matchCategory && matchVendor && matchStatus;
    });
    
    renderTable();
}

// CLEAR FILTERS
function clearFilters() {
    document.getElementById('searchProduct').value = '';
    document.getElementById('filterCategory').value = '';
    document.getElementById('filterVendor').value = '';
    document.getElementById('filterStock').value = '';
    document.getElementById('dateFrom').value = '';
    document.getElementById('dateTo').value = '';
    filteredProducts = [...products];
    renderTable();
    showToast('Filters cleared!', 'info');
}

// REFRESH
function refreshProducts() {
    renderTable();
    updateStats();
    showToast('Refreshed!', 'success');
}

// MODALS
function openAddCategoryModal() {
    document.getElementById('categoryModal').classList.add('show');
}

function closeCategoryModal() {
    document.getElementById('categoryModal').classList.remove('show');
}

function saveCategory() {
    const name = document.getElementById('categoryName').value.trim();
    if (!name) {
        alert('Please enter category name');
        return;
    }
    categories.push({ id: categories.length + 1, categoryName: name, created_At: new Date().toISOString() });
    updateDropdowns();
    closeCategoryModal();
    updateStats();
    showToast('Category added!', 'success');
}

function openAddProductModal() {
    document.getElementById('productModal').classList.add('show');
    document.getElementById('productForm').reset();
}

function closeProductModal() {
    document.getElementById('productModal').classList.remove('show');
}

function editProduct(id) {
    alert('Edit product: ' + id);
}

function deleteProduct(id) {
    if (confirm('Delete this product?')) {
        products = products.filter(p => p.id !== id);
        filteredProducts = [...products];
        renderTable();
        updateStats();
        showToast('Product deleted!', 'success');
    }
}

function saveProduct() {
    alert('Save product feature - to be implemented');
    closeProductModal();
}

// EXCEL
function exportProducts() {
    showToast('Export feature - requires XLSX library', 'info');
}

function openUploadExcelModal() {
    document.getElementById('uploadExcelModal').classList.add('show');
}

function closeUploadExcelModal() {
    document.getElementById('uploadExcelModal').classList.remove('show');
}

function downloadSampleTemplate() {
    showToast('Template download - requires XLSX library', 'info');
}

function triggerFileInput() {
    document.getElementById('excelFileInput').click();
}

function handleFileSelect(event) {
    alert('File selected: ' + event.target.files[0].name);
}

function processExcelFile() {
    alert('Process Excel - to be implemented');
}

function triggerProductImageInput() {
    document.getElementById('productImageInput').click();
}

function removeProductImage() {
    document.getElementById('productImagePreviewContainer').style.display = 'none';
    document.getElementById('productImageUploadZone').style.display = 'flex';
}

// UTILITIES
function getCategoryName(id) {
    return categories.find(c => c.id === id)?.categoryName || 'Unknown';
}

function getVendorName(id) {
    return vendors.find(v => v.id === id)?.vendorName || 'Unknown';
}

function getStockColor(status) {
    return status === 'normal' ? '#00B894' : status === 'low' ? '#FDCB6E' : '#E74C3C';
}

// TOAST
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    if (toast && toastMessage) {
        toastMessage.textContent = message;
        toast.className = 'toast-notification ' + type;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3000);
    }
}

// MOBILE
function toggleMobileSidebar() {
    document.getElementById('sidebar').classList.toggle('open');
}

function logout() {
    if (confirm('Logout?')) {
        window.location.href = 'login.html';
    }
}

console.log('✅ All functions loaded!');
