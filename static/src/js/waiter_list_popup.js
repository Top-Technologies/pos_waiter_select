/** @odoo-module **/

import { Component } from "@odoo/owl";
import { Dialog } from "@web/core/dialog/dialog";

export class WaiterListPopup extends Component {
    static template = "pos_waiter_select.WaiterListPopup";
    static components = { Dialog };
    static props = {
        title: { type: String, optional: true },
        list: { type: Array, optional: true },
        getPayload: { type: Function, optional: true },
        close: { type: Function, optional: true },
    };

    selectItem(item) {
        if (this.props.getPayload) {
            this.props.getPayload(item);
        }
        this.props.close();
    }
}
