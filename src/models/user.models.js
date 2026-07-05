const mongoose = require("mongoose")
const bcrypt = require("bcryptjs")

const userSchema =new  mongoose.Schema({
    email:{
        type: String, 
        required:[true,"Email is required for creating an account"],
        trim: true,
        lowercase: true,
        match: [/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, "Invalid email address" ],
        unique:[true, "Email already exist"]
    },

    name: {
        type: String,
        required:[true, "Name is required for creating account"],
    },

    password:{
        type:String,
        required:[true,"Password is required for creating account"],
        minlength:[6,"password should contain more than 6 character"],
        select: false           //its is false, meaning that whenever we are calling users data using any query, the password will not be shown along with user data, until it is specified
    },
    systemUser:{
        type: Boolean,
        default: false,
        immutable: true,
        select: false
    }

},{     //adding n e w property
    timestamps: true    //timining when user data is created and last updated
})



userSchema.pre("save", async function(next){    //before saving users data this function will execute
      
    //hashing password before saving password
    if(!this.isModified("password")){
        return     
    }
    const hash= await bcrypt.hash(this.password,10)

    return 
     
})

userSchema.methods.comparePassword = async function(password){

    return await bcrypt.compare(password, this.password)   // password: Password entered by the user  //this.password: Hashed password from the database
}

const userModel = mongoose.model("user",userSchema)

module.exports = userModel