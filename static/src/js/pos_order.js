/** @odoo-module **/

import { patch } from "@web/core/utils/patch";
import { PosOrder } from "@point_of_sale/app/models/pos_order";

patch(PosOrder.prototype, {
    setup(vals) {
        super.setup(...arguments);
        this.waiter_id = vals.waiter_id || false;
        this.waiter_name = vals.waiter_name || "";
    },

    serialize() {
        const data = super.serialize(...arguments);
        data.waiter_id = this.waiter_id || false;
        return data;
    },

    export_for_printing() {
        return {
            ...super.export_for_printing(...arguments),
            waiterName: this.waiter_name || "",
        };
    },
});
