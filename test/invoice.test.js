var test = require('node:test');
var assert = require('node:assert/strict');
var invoice = require('../lib/invoice');
var pricing = require('../lib/pricing');

var orders = [
  {
    id: 1001,
    coupon: '',
    items: [
      { id: 'rice', name: 'Rice', price: 100, qty: 2, hsn: '1006', gstRate: 5 },
      { id: 'ghee', name: 'Ghee', price: 200, qty: 1, hsn: '0405', gstRate: 12 }
    ],
    expectedInvoice: { subtotal: 400, discount: 0, tax: 34, cgst: 17, sgst: 17, total: 434, rates: [5, 12] }
  },
  {
    id: 1002,
    coupon: 'SAVE10',
    items: [
      { id: 'rice', name: 'Rice', price: 200, qty: 2, hsn: '1006', gstRate: 5 },
      { id: 'ghee', name: 'Ghee', price: 200, qty: 1, hsn: '0405', gstRate: 12 }
    ],
    expectedInvoice: { subtotal: 600, discount: 64.4, tax: 44, cgst: 22, sgst: 22, total: 579.6, rates: [5, 12] }
  },
  {
    id: 1004,
    coupon: 'SAVE10',
    items: [
      { id: 'rice', name: 'Rice', price: 100, qty: 10, hsn: '1006', gstRate: 5 },
      { id: 'ghee', name: 'Ghee', price: 248, qty: 5, hsn: '0405', gstRate: 12 }
    ],
    expectedInvoice: { subtotal: 2240, discount: 243.88, tax: 198.8, cgst: 99.4, sgst: 99.4, total: 2194.92, rates: [5, 12] }
  },
  {
    id: 1008,
    coupon: '',
    items: [
      { id: 'tea', name: 'Tea', price: 150, qty: 2, hsn: '0902', gstRate: 18 },
      { id: 'coffee', name: 'Coffee', price: 100, qty: 1, hsn: '0901', gstRate: 18 }
    ],
    expectedInvoice: { subtotal: 400, discount: 0, tax: 72, cgst: 36, sgst: 36, total: 472, rates: [18, 18] }
  }
];

orders.forEach(function (order) {
  test('CURRENT BEHAVIOUR: invoice order #' + order.id + ' calculations', function () {
    var actual = invoice.computeInvoiceFigures(order);
    var checkout = pricing.computeTotals(order.items, order.coupon);

    assert.deepEqual({
      subtotal: actual.subtotal,
      discount: actual.discount,
      tax: actual.tax,
      cgst: actual.cgst,
      sgst: actual.sgst,
      total: actual.total,
      rates: actual.rows.map(function (row) { return row.gstPercent; })
    }, order.expectedInvoice);

    assert.equal(checkout.subtotal, order.id === 1001 || order.id === 1008 ? 400 : order.id === 1002 ? 600 : 2240);
    assert.equal(actual.rows.length, checkout.lines.length);
  });
});

