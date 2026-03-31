# Frontend INR Currency Formatting Guide

## 🎯 Overview

This guide shows exactly how to display amounts in Indian Rupees (₹) throughout the Vidyanexus frontend application.

**CRITICAL RULE**:
- ✅ **DO format** in JavaScript/HTML for display
- ❌ **DO NOT store** ₹ symbol in database (numeric columns only)

---

## 📘 JavaScript Formatting Function

### Standard Function (Copy-Paste Ready)

```javascript
/**
 * Format amount as Indian Rupee currency
 * @param {number} amount - Numeric amount (e.g., 50000.50)
 * @param {boolean} showSymbol - Show ₹ symbol (default: true)
 * @returns {string} Formatted string (e.g., "₹50,000.50")
 */
function formatINR(amount, showSymbol = true) {
    if (amount === null || amount === undefined || isNaN(amount)) {
        return showSymbol ? '₹0.00' : '0.00';
    }

    const formatted = new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(amount);

    return formatted;
}

// Usage examples:
console.log(formatINR(50000));        // ₹50,000.00
console.log(formatINR(1234.56));      // ₹1,234.56
console.log(formatINR(1500000));      // ₹15,00,000.00
console.log(formatINR(0));            // ₹0.00
console.log(formatINR(null));         // ₹0.00
```

### Short Format (No Decimals)

```javascript
function formatINRShort(amount) {
    if (amount === null || amount === undefined || isNaN(amount)) {
        return '₹0';
    }

    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
}

// Examples:
console.log(formatINRShort(50000));    // ₹50,000
console.log(formatINRShort(1234.56));  // ₹1,235 (rounded)
```

### Compact Format (Lakhs/Crores)

```javascript
function formatINRCompact(amount) {
    if (amount === null || amount === undefined || isNaN(amount)) {
        return '₹0';
    }

    // For amounts >= 1 crore
    if (amount >= 10000000) {
        return '₹' + (amount / 10000000).toFixed(2) + ' Cr';
    }
    // For amounts >= 1 lakh
    if (amount >= 100000) {
        return '₹' + (amount / 100000).toFixed(2) + ' L';
    }
    // For amounts >= 1 thousand
    if (amount >= 1000) {
        return '₹' + (amount / 1000).toFixed(2) + ' K';
    }

    return formatINR(amount);
}

// Examples:
console.log(formatINRCompact(50000));         // ₹50.00 K
console.log(formatINRCompact(500000));        // ₹5.00 L
console.log(formatINRCompact(15000000));      // ₹1.50 Cr
console.log(formatINRCompact(500));           // ₹500.00
```

---

## 🎨 HTML Display Examples

### Example 1: Invoice Amount Card

```html
<div class="card">
    <h3>Total Amount</h3>
    <p id="total-amount" class="text-3xl font-bold text-green-600">
        <!-- JavaScript will populate this -->
    </p>
</div>

<script>
    // Assume data fetched from API
    const invoiceData = {
        total_amount: 72000.00,  // Comes from database as number
        paid_amount: 36000.00,
        balance: 36000.00
    };

    // Display formatted amounts
    document.getElementById('total-amount').textContent = formatINR(invoiceData.total_amount);
    // Output: ₹72,000.00
</script>
```

### Example 2: Fee Summary Table

```html
<table class="w-full border-collapse">
    <thead>
        <tr>
            <th>Category</th>
            <th>Amount</th>
        </tr>
    </thead>
    <tbody id="fee-table-body">
        <!-- JavaScript will populate -->
    </tbody>
    <tfoot>
        <tr class="font-bold">
            <td>Total</td>
            <td id="fee-total"></td>
        </tr>
    </tfoot>
</table>

<script>
    // Fetch from API
    const feeStructures = [
        { category: 'Tuition Fee', amount: 50000.00 },
        { category: 'Transport Fee', amount: 15000.00 },
        { category: 'Lab Fee', amount: 5000.00 },
        { category: 'Library Fee', amount: 2000.00 }
    ];

    let total = 0;
    const tbody = document.getElementById('fee-table-body');

    feeStructures.forEach(fee => {
        const row = tbody.insertRow();
        row.innerHTML = `
            <td>${fee.category}</td>
            <td class="text-right">${formatINR(fee.amount)}</td>
        `;
        total += fee.amount;
    });

    document.getElementById('fee-total').textContent = formatINR(total);
    // Output: ₹72,000.00
</script>
```

### Example 3: Dashboard Stats Cards

```html
<div class="grid grid-cols-3 gap-4">
    <!-- Card 1: Total Revenue -->
    <div class="card bg-blue-50">
        <p class="text-sm text-gray-600">Total Revenue</p>
        <h2 id="total-revenue" class="text-2xl font-bold text-blue-600"></h2>
    </div>

    <!-- Card 2: Pending Fees -->
    <div class="card bg-yellow-50">
        <p class="text-sm text-gray-600">Pending Fees</p>
        <h2 id="pending-fees" class="text-2xl font-bold text-yellow-600"></h2>
    </div>

    <!-- Card 3: Collected Today -->
    <div class="card bg-green-50">
        <p class="text-sm text-gray-600">Collected Today</p>
        <h2 id="collected-today" class="text-2xl font-bold text-green-600"></h2>
    </div>
</div>

<script>
    // Fetch dashboard stats from API
    fetch('/api/dashboard/stats', {
        headers: {
            'Authorization': 'Bearer ' + localStorage.getItem('token')
        }
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById('total-revenue').textContent = formatINR(data.total_revenue);
        document.getElementById('pending-fees').textContent = formatINR(data.pending_fees);
        document.getElementById('collected-today').textContent = formatINR(data.collected_today);
    });

    // Example output:
    // Total Revenue: ₹25,00,000.00
    // Pending Fees: ₹3,50,000.00
    // Collected Today: ₹75,000.00
</script>
```

### Example 4: Invoice Input Form

```html
<form id="invoice-form">
    <div class="form-group">
        <label for="amount">Amount (₹)</label>
        <input
            type="number"
            id="amount"
            name="amount"
            step="0.01"
            min="0"
            placeholder="Enter amount in rupees"
            required
        />
        <small class="text-gray-500">
            Preview: <span id="amount-preview">₹0.00</span>
        </small>
    </div>

    <button type="submit">Create Invoice</button>
</form>

<script>
    // Real-time preview while typing
    document.getElementById('amount').addEventListener('input', function(e) {
        const amount = parseFloat(e.target.value) || 0;
        document.getElementById('amount-preview').textContent = formatINR(amount);
    });

    // Form submission
    document.getElementById('invoice-form').addEventListener('submit', function(e) {
        e.preventDefault();

        const formData = {
            recipient_id: document.getElementById('recipient').value,
            total_amount: parseFloat(document.getElementById('amount').value),  // Send as number
            // ... other fields
        };

        // Send to API (amount is numeric, not formatted)
        fetch('/api/invoices', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + localStorage.getItem('token')
            },
            body: JSON.stringify(formData)
        })
        .then(res => res.json())
        .then(data => {
            alert('Invoice created: ' + formatINR(data.total_amount));
        });
    });
</script>
```

---

## 📊 Chart.js Integration (For Reports)

### Bar Chart with INR Labels

```html
<canvas id="revenue-chart"></canvas>

<script src="https://cdn.jsdelivr.net/npm/chart.js@3.9.1/dist/chart.min.js"></script>
<script>
    const ctx = document.getElementById('revenue-chart').getContext('2d');

    const revenueData = {
        labels: ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
        datasets: [{
            label: 'Monthly Revenue',
            data: [450000, 520000, 480000, 550000, 600000, 580000],  // Numeric values
            backgroundColor: 'rgba(75, 192, 192, 0.2)',
            borderColor: 'rgba(75, 192, 192, 1)',
            borderWidth: 1
        }]
    };

    new Chart(ctx, {
        type: 'bar',
        data: revenueData,
        options: {
            plugins: {
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return formatINR(context.parsed.y);  // Format in tooltip
                        }
                    }
                }
            },
            scales: {
                y: {
                    ticks: {
                        callback: function(value) {
                            return formatINRCompact(value);  // Compact format on Y-axis
                        }
                    }
                }
            }
        }
    });
</script>
```

---

## 🔄 React Component Example

```jsx
import React from 'react';

// Utility function
const formatINR = (amount) => {
    if (amount === null || amount === undefined || isNaN(amount)) {
        return '₹0.00';
    }

    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(amount);
};

// Component
const InvoiceCard = ({ invoice }) => {
    return (
        <div className="card">
            <h3>Invoice #{invoice.invoice_no}</h3>

            <div className="flex justify-between">
                <span>Total Amount:</span>
                <span className="font-bold">{formatINR(invoice.total_amount)}</span>
            </div>

            <div className="flex justify-between">
                <span>Paid:</span>
                <span className="text-green-600">{formatINR(invoice.paid_amount)}</span>
            </div>

            <div className="flex justify-between border-t pt-2">
                <span>Balance:</span>
                <span className="font-bold text-red-600">
                    {formatINR(invoice.total_amount - invoice.paid_amount)}
                </span>
            </div>
        </div>
    );
};

export default InvoiceCard;
```

---

## 📱 Mobile-Friendly Display

### Responsive Amount Display

```html
<style>
    /* Desktop: Full format */
    .amount-display {
        font-size: 1.5rem;
        font-weight: bold;
    }

    /* Mobile: Compact format */
    @media (max-width: 640px) {
        .amount-full { display: none; }
        .amount-compact { display: inline; }
    }

    @media (min-width: 641px) {
        .amount-full { display: inline; }
        .amount-compact { display: none; }
    }
</style>

<div class="amount-display">
    <span class="amount-full" id="amount-full"></span>
    <span class="amount-compact" id="amount-compact"></span>
</div>

<script>
    const amount = 15000000;  // 1.5 crore

    document.getElementById('amount-full').textContent = formatINR(amount);
    // Desktop: ₹1,50,00,000.00

    document.getElementById('amount-compact').textContent = formatINRCompact(amount);
    // Mobile: ₹1.50 Cr
</script>
```

---

## 🎯 Common Use Cases

### 1. Student Fee Card (Parent Dashboard)

```javascript
// Fetch from API
fetch(`/api/students/${studentId}/fees`)
    .then(res => res.json())
    .then(data => {
        document.getElementById('total-fees').textContent = formatINR(data.total_fees);
        document.getElementById('paid-fees').textContent = formatINR(data.paid_fees);
        document.getElementById('pending-fees').textContent = formatINR(data.pending_fees);

        // Show payment status
        const status = data.pending_fees > 0 ? 'Pending' : 'Fully Paid';
        document.getElementById('payment-status').textContent = status;
    });
```

### 2. Invoice List (Accounts Dashboard)

```javascript
fetch('/api/invoices?status=pending')
    .then(res => res.json())
    .then(data => {
        const tbody = document.getElementById('invoice-tbody');
        tbody.innerHTML = '';

        data.invoices.forEach(invoice => {
            const row = tbody.insertRow();
            row.innerHTML = `
                <td>${invoice.invoice_no}</td>
                <td>${invoice.recipient_name}</td>
                <td class="text-right">${formatINR(invoice.total_amount)}</td>
                <td class="text-right">${formatINR(invoice.paid_amount)}</td>
                <td class="text-right text-red-600 font-bold">
                    ${formatINR(invoice.total_amount - invoice.paid_amount)}
                </td>
                <td>
                    <span class="badge ${invoice.status === 'overdue' ? 'badge-danger' : 'badge-warning'}">
                        ${invoice.status}
                    </span>
                </td>
            `;
        });
    });
```

### 3. Stock Item Price (Store Management)

```javascript
fetch('/api/stock')
    .then(res => res.json())
    .then(data => {
        const container = document.getElementById('stock-items');

        data.items.forEach(item => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <h4>${item.item_name}</h4>
                <p>In Stock: ${item.quantity_in_stock} ${item.unit}</p>
                <p class="text-lg font-bold">
                    Unit Price: ${formatINR(item.unit_price)}
                </p>
                <p class="text-sm text-gray-600">
                    Total Value: ${formatINR(item.quantity_in_stock * item.unit_price)}
                </p>
            `;
            container.appendChild(card);
        });
    });
```

---

## ⚠️ Common Mistakes to Avoid

### ❌ WRONG: Storing formatted string in database
```javascript
// WRONG!
const formData = {
    total_amount: '₹50,000.00'  // ❌ Database will reject this
};
```

### ✅ CORRECT: Store number, format for display
```javascript
// CORRECT!
const formData = {
    total_amount: 50000.00  // ✅ Store as number
};

// Display it formatted
document.getElementById('amount').textContent = formatINR(formData.total_amount);
```

### ❌ WRONG: Parsing formatted string
```javascript
// WRONG!
const amount = parseFloat('₹50,000.00');  // Returns NaN
```

### ✅ CORRECT: Keep data as number
```javascript
// CORRECT!
const amount = 50000.00;
const formatted = formatINR(amount);
```

---

## 📦 Reusable Module

Create a file: `utils/currency.js`

```javascript
/**
 * Currency Utilities for Vidyanexus
 */

export const formatINR = (amount, showSymbol = true) => {
    if (amount === null || amount === undefined || isNaN(amount)) {
        return showSymbol ? '₹0.00' : '0.00';
    }

    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(amount);
};

export const formatINRShort = (amount) => {
    if (amount === null || amount === undefined || isNaN(amount)) {
        return '₹0';
    }

    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
};

export const formatINRCompact = (amount) => {
    if (amount === null || amount === undefined || isNaN(amount)) {
        return '₹0';
    }

    if (amount >= 10000000) {
        return '₹' + (amount / 10000000).toFixed(2) + ' Cr';
    }
    if (amount >= 100000) {
        return '₹' + (amount / 100000).toFixed(2) + ' L';
    }
    if (amount >= 1000) {
        return '₹' + (amount / 1000).toFixed(2) + ' K';
    }

    return formatINR(amount);
};

export const parseINR = (formattedString) => {
    // Remove ₹, commas, and spaces
    const cleaned = formattedString.replace(/[₹,\s]/g, '');
    return parseFloat(cleaned) || 0;
};
```

**Usage**:
```javascript
import { formatINR, formatINRCompact } from './utils/currency.js';

console.log(formatINR(50000));         // ₹50,000.00
console.log(formatINRCompact(500000)); // ₹5.00 L
```

---

## ✅ Testing Checklist

- [ ] All amounts display with ₹ symbol
- [ ] Thousands separators use Indian system (₹1,00,000 not ₹100,000)
- [ ] Decimals always show .00 even for whole numbers
- [ ] Null/undefined amounts show as ₹0.00
- [ ] Input fields accept numeric values only
- [ ] Form submissions send numeric values (not formatted strings)
- [ ] Charts/graphs show formatted tooltips
- [ ] Mobile view uses compact format for large numbers
- [ ] No ₹ symbol stored in database DECIMAL columns
- [ ] Search "₹" in database returns no results in numeric columns

---

**END OF FRONTEND INR FORMATTING GUIDE**

**Copy the `formatINR` function to every HTML/JS file that displays amounts!**
