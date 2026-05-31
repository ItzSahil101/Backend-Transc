const express = require("express")
const authMiddleware = require("../middleware/auth.middleware")
const accountContoller = require("../controllers/account.controller")

const router = express.Router()

router.post("/", authMiddleware.authMiddleware, accountContoller.createAccountController)

router.get("/", authMiddleware.authMiddleware, accountContoller.getAccountsController)

router.get("/balance/:accountId", authMiddleware.authMiddleware, accountContoller.getAccountBalanceController)

module.exports = router