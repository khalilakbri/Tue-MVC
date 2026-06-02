
// index: for retriveing all data
const index = (req,res)=>{
    // retreive data from database
    res.send("List of all users")
}

// find: for finding
const find = (req,res)=>{
    const id = req.params.id
    res.send(`User with id of ${id} is found.`)
}

//create: for inserting

// store: for saving in database

// update: to update

// delete/destroy: to remove records

export {index, find}