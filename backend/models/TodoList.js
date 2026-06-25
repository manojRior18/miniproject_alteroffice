const mongoose = require("mongoose");
const todoListSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    user : {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    }
},
{
    timestamps: true,
});
module.exports = mongoose.model("TodoList", todoListSchema);