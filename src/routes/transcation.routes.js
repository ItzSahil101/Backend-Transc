const { Router } = require("express")
const authMiddleware = require("../middleware/auth.middleware")
const transcationController = require("../controllers/transcation.controller")

const transcationRoutes = Router()

transcationRoutes.post(
    "/",
    authMiddleware.authMiddleware,
    transcationController.createTransaction
)

transcationRoutes.post(
    "/system/initial-funds",
    authMiddleware.authSystemUserMiddleware,
    transcationController.createInitialFundsTransaction
)

module.exports = transcationRoutes