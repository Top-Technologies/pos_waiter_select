{
    "name": "POS Waiter Selection",
    "version": "18.0.1.0.0",
    "category": "Point of Sale",
    "summary": "Select a waiter from a list after Internal Note in POS and save it on the order",
    "depends": ["point_of_sale", "hr"],
    "data": [
        "security/ir.model.access.csv",
        "views/pos_config_views.xml",
        "views/pos_order_views.xml",
        "views/pos_waiter_list_views.xml",
    ],
    "assets": {
        "point_of_sale._assets_pos": [
            "pos_waiter_select/static/src/xml/waiter_button.xml",
            "pos_waiter_select/static/src/xml/order_receipt.xml",
            "pos_waiter_select/static/src/js/waiter_button.js",
            "pos_waiter_select/static/src/js/pos_order.js",
        ],
    },
    "installable": True,
    "application": False,
    "license": "LGPL-3",
}
