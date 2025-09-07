const { profile } = require("console");
const JWT = require("jsonwebtoken");

const secret = "$Dev-Utkarsh$";

function createTokensForUser(user){
    const payload = {
        _id: user._id,
        email: user.email,
        fullName: user.fullName,
        profileImageURL: user.profileImageURL,
        role: user.role,
    }
    const token = JWT.sign(payload,secret,);
    return token;
}

function validateToken(token){
    const payload = JWT.verify(token,secret);
    return payload;
}


module.exports = {
    createTokensForUser,
    validateToken,
}