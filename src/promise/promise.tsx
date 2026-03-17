export const promis = async () => {
    await new Promise((resolve, reject) => setTimeout(()=>{
        if(Math.random() > 0.5) {
            resolve(true)
        }else {
            reject(true)
        }
    }, 1000));
}
