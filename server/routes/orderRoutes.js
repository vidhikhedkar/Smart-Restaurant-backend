const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
const {
    createOrder,
    getOrders,
    updateOrderStatus,
    getOrderById
} = require("../controllers/orderController");

router.post("/", createOrder);
router.get("/:id", getOrderById);
router.get("/", auth, role("kitchen"), getOrders);
router.put("/:id", auth, role("kitchen"), updateOrderStatus);

module.exports = router;
