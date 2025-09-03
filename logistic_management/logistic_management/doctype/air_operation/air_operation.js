// Copyright (c) 2025, nasiransari97177@gmail.com and contributors
// For license information, please see license.txt

// frappe.ui.form.on('Air Operation', {
//     refresh: function(frm) {
//         frm.add_custom_button("Expense", () => {
//             frappe.model.with_doctype("Journal Entry", () => {
//                 let je = frappe.model.get_new_doc("Journal Entry");
//                 je.accounts = [{
//                     account: frm.doc.expense_account
//                 }];
//                 frappe.set_route("Form", "Journal Entry", je.name);
//             });
//         }, "Create");
//         frm.add_custom_button("Invoice", () => {
//             frappe.new_doc("Sales Invoice");
//         }, "Create");

//         frm.add_custom_button("Credit Notice", () => {
//             const doc = frappe.model.get_new_doc("Sales Invoice");
//             doc.is_return = 1;
//             frappe.set_route("Form", "Sales Invoice", doc.name);
//         }, "Create");

//         frm.add_custom_button("Debit Notice", () => {
//             frappe.new_doc("Purchase Invoice");
//         }, "Create");

//         frm.add_custom_button("Performa Invoice", () => {
//             frappe.new_doc("Sales Order");
//         }, "Create");
//     }
// });
frappe.ui.form.on('Air Operation', {
    refresh: function(frm) {
        frm.add_custom_button("Expense", () => {
            if (!frm.doc.expense_account || !frm.doc.expense_account) {
                frappe.msgprint("Please fill in the Expense Account and Expense Amount.");
                return;
            }

            frappe.model.with_doctype("Accrual Expense", () => {
                let je = frappe.model.get_new_doc("Accrual Expense");
                je.date = frappe.datetime.now_date();
                je.company = frm.doc.company;
                je.air_operation = frm.doc.name;
                je.expense_account = frm.doc.expense_account;
                je.branch = frm.doc.branch;
                je.master_no=frm.doc.mawb_no,
                je.manual_ref_no=frm.doc.manual_ref_no,
                je.expense_no = frm.doc.name;
                je.file_serial = frm.doc.name;
                je.prepared_by = frappe.session.user; 

                if (frm.doc.item) {
                    let row = frappe.model.add_child(je, "Accrual Expense Item", "accounts");
                    row.account = frm.doc.expense_account;
                    row.debit_in_account_currency = frm.doc.expense_amount || 0;
                    row.branch = frm.doc.branch;
                    row.activity = frm.doc.activity;
                }

                frappe.set_route("Form", "Accrual Expense", je.name);
            });
        }, "Create");

        
        frm.add_custom_button("Invoice", () => {
            let invoice = frappe.model.get_new_doc("Sales Invoice");
            invoice.customer = frm.doc.customer;
            invoice.due_date = frappe.datetime.add_days(frappe.datetime.now_date(), 30);
            frappe.set_route("Form", "Sales Invoice", invoice.name);
        }, "Create");

      
        frm.add_custom_button("Credit Notice", () => {
            let credit_note = frappe.model.get_new_doc("Sales Invoice");
            credit_note.is_return = 1;
            credit_note.customer = frm.doc.customer;
            frappe.set_route("Form", "Sales Invoice", credit_note.name);
        }, "Create");

       
        frm.add_custom_button("Debit Notice", () => {
            let purchase_invoice = frappe.model.get_new_doc("Purchase Invoice");
            purchase_invoice.supplier = frm.doc.supplier;
            frappe.set_route("Form", "Purchase Invoice", purchase_invoice.name);
        }, "Create");

      
        frm.add_custom_button("Performa Invoice", () => {
            let sales_order = frappe.model.get_new_doc("Sales Invoice");
            sales_order.customer = frm.doc.customer;
            sales_order.custom_departure_date=frm.doc.departure_date,
            sales_order.custom_arrival_date=frm.doc.arrival_date,
            sales_order.custom_master_no=frm.doc.mawb_no,
            sales_order.custom_air_operation=frm.doc.name,
            sales_order.custom_cgl_ref_no=frm.doc.manual_ref_no,
             sales_order.custom_aod=frm.doc.aod,
              sales_order.custom_aol=frm.doc.aol,
            frappe.set_route("Form", "Sales Invoice", sales_order.name);
        }, "Create");
    }
});
frappe.ui.form.on('Air Operation', {
    refresh: function(frm) {
        frm.events.set_activity_query(frm);
    },

    operation_type: function(frm) {
        frm.events.set_activity_query(frm);
    },

    set_activity_query: function(frm) {
        if (frm.doc.operation_type === "Import") {
            frm.set_query('activity', function() {
                return {
                    filters: {
                        activity_type: ['in', ['Import']]
                    }
                };
            });
        } else if (frm.doc.operation_type === "Export") {
            frm.set_query('activity', function() {
                return {
                    filters: {
                        activity_type: ['in', ['Export']]
                    }
                };
            });
        } else {
            frm.set_query('activity', function() {
                return {};
            });
        }
    }
});
frappe.ui.form.on('Air Operation', {
    refresh(frm) {
  
    },

    operation_type(frm) {
        if (frm.doc.operation_type === "Export") {
            frm.set_value("activity", "111-Air Freight Operation Export");
        } else if (frm.doc.operation_type === "Import") {
            frm.set_value("activity", "123-Air Freight Operation Import");
        }
        frm.refresh_field("activity");
    }
});

