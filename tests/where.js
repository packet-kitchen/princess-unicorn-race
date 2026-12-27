// Where the game is, and a folder for the pictures the checks take (tests/out, not saved in git)
const path=require('path'),fs=require('fs');const root=path.join(__dirname,'..')+path.sep,out=path.join(__dirname,'out');fs.mkdirSync(out,{recursive:true});process.chdir(out);
module.exports={file:root+'index.html',url:'file://'+root+'index.html',src:root+'src'+path.sep};
