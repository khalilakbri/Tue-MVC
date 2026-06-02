// always put the promise inside a function

const addNumber = (a,b)=>{
    const mypromise = new Promise((resolve,rej)=>{
        // heavy task is here
        if(typeof(a) == 'number' && typeof(b)=='number'){
            resolve(a+b)
        }else{
            rej("Please provide only number")
        }
    })
    return mypromise
}

export {addNumber}