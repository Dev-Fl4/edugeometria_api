import authService from "../services/auth.service.js"
const authController = {
    register: async (req, res) =>{
        try {
            const {name, password, plan, email} = req.body;
            if(
                !name ||
                !password ||
                !plan ||
                !email
            ){
                return res.status(400).json({message: 'params required'})
            }
            const response = await authService.registerService({name, password, plan, email})

            res.status(201).json({message: response.message, userId: response.userId});
        } catch (error) {
            res.status(400).json({message: error.message})
        }
    },
    login: async (req, res) =>{
        try {
            const {email, password} = req.body;
            if(
                !email ||
                !password
            ){
                return res.status(400).json({message: 'params required'})
            }
            const response = await authService.loginService({email, password});
            res.status(200).json(response)
        } catch (error) {
            res.status(400).json({error: error.message || error})
        }
    },
    userData: async (req, res) =>{
        try {
            const {user_id} = req.params;
            if(!user_id){
                return res.status(400).json({message: 'params required'})
            }
            const response = await authService.userData(user_id);
            res.status(200).json(response);
        } catch (error) {
            res.status(400).json({error: error.message || error})
        }
    },
    checkEmail: async (req, res) =>{
        try {
            const {email} = req.query;
            if(!email){
                return res.status(400).json({message: 'email required'});
            }
            const response = await authService.checkEmailService(email);

            res.status(200).json(response)
        } catch (error) {
            res.status(400).json({error: error.message || error})
        }
    },
    verifyEmail: async (req, res) =>{
        try {
            const {token} = req.query;
            if(!token){
                return res.status(400).json({message: 'token required'})
            }
            const response = await authService.verifyEmail({token});

            res.status(200).json(response)
        } catch (error) {
            res.status(400).json({error: error.message || error})
        }
    }
}

export default authController;