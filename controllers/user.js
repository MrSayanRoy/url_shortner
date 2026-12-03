async function handleUserSignUp(req, res){
    const {} = req.body;
    await User.create({
        name,email,password,
    });
}