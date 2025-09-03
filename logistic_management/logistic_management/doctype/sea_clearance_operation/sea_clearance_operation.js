// Copyright (c) 2025, nasiransari97177@gmail.com and contributors
// For license information, please see license.txt

frappe.ui.form.on('Sea Clearance Operation', {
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
                je.sea_clearance_operation = frm.doc.name;
                je.expense_account = frm.doc.expense_account;
                je.branch = frm.doc.branch;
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
            sales_order.custom_sea_clearance_operation=frm.doc.name;
            sales_order.custom_cgl_file_no=frm.doc.name;
            sales_order.custom_master_no=frm.doc.mawb_no;
            sales_order.customer = frm.doc.customer;
            sales_order.company= "Circle Global Logistic LTD";
            frappe.set_route("Form", "Sales Invoice", sales_order.name);
        }, "Create");
    }
});
frappe.ui.form.on('Sea Clearance Operation', {
    refresh(frm) {
        // Optional: You can do something on refresh
    },
    operation_type(frm) {
        if (frm.doc.operation_type === "Import") 
        {
            frm.set_value("activity", "221-Custom Clearance Ocean")
                .then(() => {
                    frm.refresh_field("activity");
                });
        }
    }
});
