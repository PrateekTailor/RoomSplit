
const Genreateinvitecode = () =>{
    const Character =  "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

    let inviteCode = "";

    for(let i = 0;i < 6;i++){
        let randomindex = Math.floor(
            Math.random() * Character.length
        );
        inviteCode += Character[randomindex];
    }

    return inviteCode;
}

export default Genreateinvitecode;




