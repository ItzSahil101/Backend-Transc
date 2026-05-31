const mongoose = require("mongoose")

const transcationSchema = new mongoose.Schema({

    fromAccount: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "account",
        required: [true, "From account is required...!!"],
        index: true
    },
    toAccount: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "account",
        required: [true, "To account is required...!!"],
        index: true
    },
    status: {
        type: String,
        enum: {
            values: ["Pending", "Completed", "Failed", "Reversed"],
            message: "Status can only be Pending, Completed, Reversed or Failed...!!",
        },
        default: "Pending",
    },
    amount: {
        type: Number,
        required: [true, "Amount is required...!!"],
        min: [0.01, "Amount must be greater than zero...!!"],
    },
    idempotencyKey: {
        type: String,
        required: [true, "Idempotency key is required...!!"],
        unique: true,
        index: true
    },

},{
    timestamps: true
})

const transcationModel = mongoose.model("transcation", transcationSchema)
module.exports = transcationModel