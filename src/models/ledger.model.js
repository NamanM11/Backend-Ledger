const mongoose = require("mongoose");

const ledgerSchema = new mongoose.Schema({

    account :{
        type: mongoose.Schema.Types.ObjectId,
        ref:"account",
        required:[ true, " Ledger must be associated with an account"],
        index: true,
        immutable: true
    },
    amount :{
        type:Number,
        required:[ true, " ledger must be accociated with a transaction"],
        index: true,
        immutable:true
    },
    type:{
        type: String,
        enum:{
            values:["CREDIT", "DEBIT"],
            message: " Type can be either DEBIT or CREDIT"
        },
        required: [ true, " Ledger type is required"],
        immutable: true
    }

})
//indexing act as filter, example here amount and account is indexed, according to the given information we 
// will go the index and in that index we will search for the amount or account. if found directly go to that account for full information



//Ledger should never be Modified, and to prvent that we would use different properties/hooks of database
function preventLedgerModification(){
    throw new Error("Ledger entries are imutable and cannot be modified or deleted");
}

ledgerSchema.pre('findOneAndUpdate', preventLedgerModification);
ledgerSchema.pre('updateOne', preventLedgerModification);
ledgerSchema.pre('deleteOne', preventLedgerModification);
ledgerSchema.pre('remove', preventLedgerModification);
ledgerSchema.pre('deleteMany', preventLedgerModification);
ledgerSchema.pre('updateMany', preventLedgerModification);
ledgerSchema.pre('findOneAndDelete', preventLedgerModification);
ledgerSchema.pre('findOneAndReplace', preventLedgerModification);
 
const ledgerModel = mongoose.model('ledger', ledgerSchema);
 
module.exports = ledgerModel