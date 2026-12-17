/** @odoo-module **/

import { patch } from "@web/core/utils/patch";
import { useService } from "@web/core/utils/hooks";
import { _t } from "@web/core/l10n/translation";
import { ControlButtons } from "@point_of_sale/app/screens/product_screen/control_buttons/control_buttons";
import { SelectionPopup } from "@point_of_sale/app/utils/input_popups/selection_popup";
import { makeAwaitable } from "@point_of_sale/app/store/make_awaitable_dialog";

patch(ControlButtons.prototype, {
    setup() {
        super.setup(...arguments);
        this.orm = useService("orm");
    },

    get selectedWaiterName() {
        return this.currentOrder?.waiter_name || _t("Select Waiter");
    },

    async onSelectWaiter() {
        if (!this.currentOrder) {
            return;
        }
        const employees = await this.orm.call("pos.config", "get_waiters_for_pos", [
            this.pos.config.id,
        ]);
        const list = employees.map((employee) => ({
            id: employee.id,
            label: employee.name,
            item: employee,
            isSelected: employee.id === this.currentOrder?.waiter_id,
        }));
        const selected = await makeAwaitable(this.dialog, SelectionPopup, {
            title: _t("Select a waiter"),
            list,
        });
        if (selected) {
            this.currentOrder.waiter_id = selected.id;
            this.currentOrder.waiter_name = selected.name;
            this.currentOrder.setDirty();
        }
    },
});
