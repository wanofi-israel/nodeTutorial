const {readFile,writeFile}=require('fs')

console.log("start");


readFile('./content/first.txt','utf-8',(err,result)=>{
    if(err){
        console.log("error");
    }else{
        const  first=result 
        readFile('./content/test.txt','utf-8',(err,result)=>{
            if(err){
                console.log("error second");
                
            }else{
                const second=result
                writeFile('./content/fs-async.doc',`${first}, ${second}`,(err,result)=>{
                    if(err){
                        console.log("write error");
                       return  
                    }else{
                        console.log("done");
                        
                    }
                })

            }
        })
    }
})

console.log("end");
