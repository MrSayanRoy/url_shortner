//const sessionIdToUserMap = new Map();
const jwt = require('jsonwebtoken');
const secret = "thehonored0ne"

    //sessionIdToUserMap.set(id, user);

function setUser(id, user) {
    const payload = {
        id,
        ...user,
    };

    return jwt.sign(payload, secret);
}

//function getUser(id){
    //return sessionIdToUserMap.get(id);
//}

function getUser(token) {
    try {
        return jwt.verify(token, secret);
    } catch (error) {
        return null;
    }
}

module.exports = {
    setUser,
    getUser,
};