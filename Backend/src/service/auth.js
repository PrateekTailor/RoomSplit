import jwt from "jsonwebtoken";
const secretkey = process.env.Secret;
function setuser(user){
    return jwt.sign({
        _id:user._id,
        email:user.email
    },secretkey,{
        expiresIn:"7d"
    });
}
function getuser(token){
    if(!token)return null;
    try {
        return jwt.verify(token,secretkey)
    } catch (error) {
        console.log(error.message);
    }
}
export {setuser,getuser};