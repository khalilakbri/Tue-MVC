import fs from "fs/promises"
import path from "path"

const index = async (req,res)=>{
    try{
        const filePath = path.join(process.cwd(),"src","product.txt")
        const data = await fs.readFile(filePath,"utf8")
        res.send(data)
    }catch(err){
        res.status(500).send("Error happend")
    }
}

const create = async (req,res)=>{
    const filePath = path.join(process.cwd(),"src","product.txt")
    const name = req.query.name
    await fs.appendFile(filePath,"\n"+name)

    res.send("Product saved")
}

export {index, create}