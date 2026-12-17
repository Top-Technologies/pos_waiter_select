from odoo import api, fields, models


class PosConfig(models.Model):
    _inherit = "pos.config"

    waiter_ids = fields.Many2many(
        comodel_name="hr.employee",
        string="Allowed Waiters",
        help="Employees available for waiter selection in this Point of Sale.",
    )

    @api.model
    def get_waiters_for_pos(self, config_id):
        config = self.browse(config_id).exists()
        config.ensure_one()
        config.check_access_rights("read")
        config.check_access_rule("read")
        return config.waiter_ids.sudo().filtered("active").read(["name"])
