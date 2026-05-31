const accountModel = require("../models/accounts.model")

async function createAccountController(req, res){

    const user = req.user;

    const account = await accountModel.create({
        user: user._id,
    })

    res.status(201).json({
        message: "Account created successfully...!!",
        account
    })

}

async function getAccountsController(req, res){

    const user = req.user;

    const accounts = await accountModel.find({user: user._id})

    res.status(200).json({
        message: "Accounts fetched successfully...!!",
        accounts
    })

}

const getAccountBalanceController = async (req, res) => {
    const {accountId} = req.params;

    const account = await accountModel.findOne({
        _id: accountId,
        user: req.user._id
    })

    if(!account){
        return res.status(404).json({
            message: "Account not found...!!"
        })
    }

    const balance = await account.getBalance();

    res.status(200).json({
        message: "Account balance fetched successfully...!!",
        balance
    })
}

module.exports = {
    createAccountController,
    getAccountsController,
    getAccountBalanceController
}