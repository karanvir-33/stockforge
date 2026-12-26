const { Schema } = require('mongoose');
const passportLocalMongoose = require('passport-local-mongoose').default;

const UserSchema = new Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
    }
});

UserSchema.plugin(passportLocalMongoose);

module.exports = { UserSchema };
