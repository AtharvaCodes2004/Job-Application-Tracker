import analyzeResume from "../Services/AIService.js"
import { resumeParser } from "../Services/ResumeParser.js"

export const analyseResumeController = async(req, res)=>{
    
    try{
        const file = req.file

        if(!file){
            return res.status(400).json({message:"No resume uploaded"})
        }

        const resumeText = await resumeParser(file.buffer)

        const feedback = await analyzeResume(resumeText)

        res.status(200).json({
            success:true,
            feedback
        })
    }catch(error){
        console.log(error)

        res.status(500).json({
            success: false,
            message: "Failed to analyze resume"
        })
    }
}
