from odoo import api, fields, models


class PosOrder(models.Model):
    _inherit = "pos.order"

    waiter_id = fields.Many2one(
        comodel_name="hr.employee",
        string="Waiter",
        index=True,
    )

    @api.model
    def _order_fields(self, ui_order):
        res = super()._order_fields(ui_order)
        if "waiter_id" in ui_order:
            res["waiter_id"] = ui_order["waiter_id"] or False
        return res

    def _export_for_ui(self, order):
        res = super()._export_for_ui(order)
        res["waiter_id"] = order.waiter_id.id if order.waiter_id else False
        return res
