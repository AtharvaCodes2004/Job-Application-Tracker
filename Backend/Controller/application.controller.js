import db from "../config/db.js"

export const getAllApplications = async(req, res)=>{
    console.log("Route is working")
    const user_id = req.user.id
    try{
        const result = await db.query("SELECT * FROM applications WHERE user_id=$1",[user_id])
        res.status(200).json({data: result.rows, success: true})
    }catch(error){
        res.status(500).json({message:"Couldn't fetch the data", success: false})

        console.log(error)
    }
    //res.status(200).json({jobApplication: jobApplication, success: true})
    // console.log("Success")
}

export const getApplication = async(req, res)=>{
    const id = Number(req.params.id)
    const user_id = req.user.id
    console.log("Raw params", id)

    if (!id || isNaN(id)) {
    return res.status(400).json({
      message: "Invalid ID",
      success: false,
    });
  }
    try{
        const result = await db.query("SELECT * FROM applications WHERE id=$1 AND user_id=$2", [id, user_id])
        if(result.rows.length === 0){
            return res.status(404).json({message:"Application not found", success: false})
        }
        res.status(200).json({data: result.rows[0], success:true})
    }catch(error){
        res.status(500).json({message:"Internal server error", success:false})
        console.log(error)
    }
}
export const createApplication = async(req, res)=>{
    const {company, role, status, applied_date} = req.body
    const user_id = req.user.id
    if(!company || !role || !status || !applied_date){
        return res.status(400).json({message: "Please fill all the fields", success:false})
    } 
    try{
        const result = await db.query("INSERT INTO applications(company, role, status, applied_date, user_id) VALUES($1, $2, $3, $4, $5) RETURNING *", [company, role, status, applied_date, user_id])

        res.status(201).json({data:result.rows[0], success:true})
    }catch(error){
        console.log(error)
        res.status(500).json({message:"Internal server error", success:false})
    }
}

export const updateApplication = async(req, res)=>{
    const {company ,role, status, applied_date} = req.body
    const {id} = req.params
    const user_id = req.user.id

    if(!company || !role || !status || !applied_date){
        return res.status(400).json({message: "Not a valid id"})
    }
    try{
        const result = await db.query("UPDATE applications SET company=$1, role=$2, status=$3, applied_date=$4 WHERE id=$5 AND user_id=$6 RETURNING *",[company, role, status, applied_date, id, user_id])
        
        if(result.rows.length === 0){
            return res.status(404).json({message: "Application not found", success: false})
        }
        res.status(200).json({data:result.rows[0], success:true})
    }catch(error){
        console.log(error)
        res.status(500).json({message:"Couldn't update application", success:false})
    }
}

export const deleteApplication = async(req, res)=>{
    const {id} = req.params
    const user_id = req.user.id
    if(!id){
        return res.status(400).json({message:"Invalid id", success:false})
    }
    try{
        const result = await db.query("DELETE FROM applications WHERE id=$1 AND user_id=$2",[id, user_id])

        if(result.rowCount === 0){
            return res.status(404).json({message:"Application not found", success:false})
        }
        res.status(200).json({message: "Application deleted", success:true})
    }catch(error){
        console.log(error)
        res.status(500).json({message:"Error deleteing applications", success:false})
    }
    
}