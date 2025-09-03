// Copyright (c) 2025, nasiransari97177@gmail.com and contributors
// For license information, please see license.txt

frappe.ui.form.on("Accrual Expense Item", {
    amount(frm, cdt, cdn) {
        let row = locals[cdt][cdn];
        frappe.model.set_value(cdt, cdn, "total_amount", (row.rate || 0) * (row.qty || 0) + (row.tax_amount || 0));
    },
    qty(frm, cdt, cdn) {
        let row = locals[cdt][cdn];
        frappe.model.set_value(cdt, cdn, "total_amount", (row.rate || 0) * (row.qty || 0) + (row.tax_amount || 0));
    },
    tax_amount(frm, cdt, cdn) {
        let row = locals[cdt][cdn];
        frappe.model.set_value(cdt, cdn, "total_amount", (row.rate || 0) * (row.qty || 0) + (row.tax_amount || 0));
    }
});
// frappe.ui.form.on('Accrual Expense', {
//     refresh(frm) {
//         calculate_totals(frm);
//     },
//     expense_items_add(frm) {
//         calculate_totals(frm);
//     },
//     expense_items_remove(frm) {
//         calculate_totals(frm);
//     }
// });

// frappe.ui.form.on("Accrual Expense Item", {
//     rate(frm, cdt, cdn) {
//         update_row_and_totals(frm, cdt, cdn);
//     },
//     qty(frm, cdt, cdn) {
//         update_row_and_totals(frm, cdt, cdn);
//     },
//     tax_amount(frm, cdt, cdn) {
//         update_row_and_totals(frm, cdt, cdn);
//     }
// });

// function update_row_and_totals(frm, cdt, cdn) {
//     let row = locals[cdt][cdn];
//     let amount = (row.rate || 0) * (row.qty || 0);
//     frappe.model.set_value(cdt, cdn, "amount", amount);

//     let tax_amount = amount * 0.15;
//     frappe.model.set_value(cdt, cdn, "tax_amount", tax_amount);

//     let total_amount = amount + tax_amount;
//     frappe.model.set_value(cdt, cdn, "total_amount", total_amount);

   
//     setTimeout(() => {
//         calculate_totals(frm);
//     }, 100);
// }
// function calculate_totals(frm) {
//     let total_details = 0;
//     let vat_amount = 0;
//     (frm.doc.item || []).forEach(row => {
//         total_details += (row.amount || 0);
//         vat_amount += (row.tax_amount || 0);
//     });
//     frm.set_value("total_details", total_details);
//     frm.set_value("vat_amount", vat_amount);
//     frm.set_value("amount", total_details + vat_amount);
// }
frappe.ui.form.on('Accrual Expense', {
    refresh(frm) {
        calculate_totals(frm);
    },
    expense_items_add(frm) {
        calculate_totals(frm);
    },
    expense_items_remove(frm) {
        calculate_totals(frm);
    }
});

frappe.ui.form.on("Accrual Expense Item", {
    rate(frm, cdt, cdn) {
        update_row_and_totals(frm, cdt, cdn);
    },
    qty(frm, cdt, cdn) {
        update_row_and_totals(frm, cdt, cdn);
    },
    tax_rate(frm, cdt, cdn) {
        update_row_and_totals(frm, cdt, cdn);
    }
});

function update_row_and_totals(frm, cdt, cdn) {
    let row = locals[cdt][cdn];
    let rate = flt(row.rate || 0);
    let qty = flt(row.qty || 0);
    let tax_rate = flt(row.tax_rate || 0); // Use dynamic tax rate

    let amount = rate * qty;
    let tax_amount = amount * (tax_rate / 100);
    let total_amount = amount + tax_amount;

    frappe.model.set_value(cdt, cdn, "amount", amount);
    frappe.model.set_value(cdt, cdn, "tax_amount", tax_amount);
    frappe.model.set_value(cdt, cdn, "total_amount", total_amount);

    // Update totals after short delay
    setTimeout(() => {
        calculate_totals(frm);
    }, 100);
}

function calculate_totals(frm) {
    let total_details = 0;
    let vat_amount = 0;
    
    (frm.doc.item || []).forEach(row => {
        total_details += flt(row.amount || 0);
        vat_amount += flt(row.tax_amount || 0);
    });

    frm.set_value("total_details", total_details);
    frm.set_value("vat_amount", vat_amount);
    frm.set_value("amount", total_details + vat_amount);
}
frappe.ui.form.on("Accrual Expense", {
    rate(frm) {
        if (!frm.doc.rate) return;

        frm.doc.item.forEach(row => {
           
            if (!row.base_rate) {
                row.base_rate = row.rate || 0;
            }
            row.rate = row.base_rate * frm.doc.rate;
        });
        frm.refresh_field("item");
    }
});

frappe.ui.form.on("Accrual Expense Item", {
    rate(frm, cdt, cdn) {
        let row = locals[cdt][cdn];
        if (!row.base_rate) {
     
            row.base_rate = row.rate || 0;
        }

        if (frm.doc.rate && row.base_rate) {
            let new_rate = row.base_rate * frm.doc.rate;
            if (row.rate !== new_rate) {
                frappe.model.set_value(cdt, cdn, "rate", new_rate);
            }
        }
    }
});
