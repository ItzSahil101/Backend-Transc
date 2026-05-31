const mongoose = require("mongoose");

const ledgerSchema = new mongoose.Schema(
  {
    account: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "account",
      required: [true, "Account is required...!!"],
      index: true,
      immutable: true,
    },

    amount: {
      type: Number,
      required: [true, "Amount is required...!!"],
      immutable: true,
    },

    transcation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "transcation",
      required: [true, "Transcation is required...!!"],
      index: true,
      immutable: true,
    },

    type: {
      type: String,
      enum: {
        values: ["Debit", "Credit"],
        message: "Type can only be Debit or Credit...!!",
      },
      required: [true, "Type is required...!!"],
      immutable: true,
    },
  },
  {
    timestamps: true,
  }
);

function preventLedgerModification() {
  throw new Error("Ledger entries cannot be modified or deleted...!!");
}

ledgerSchema.pre("findOneAndUpdate", preventLedgerModification);
ledgerSchema.pre("updateOne", preventLedgerModification);
ledgerSchema.pre("updateMany", preventLedgerModification);
ledgerSchema.pre("deleteOne", preventLedgerModification);
ledgerSchema.pre("deleteMany", preventLedgerModification);
ledgerSchema.pre("findOneAndDelete", preventLedgerModification);
ledgerSchema.pre("findOneAndRemove", preventLedgerModification);

const ledgerModel = mongoose.model("ledger", ledgerSchema);

module.exports = ledgerModel;