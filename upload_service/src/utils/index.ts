import fs from 'fs'
import path from 'path';


export const generateID = () => {
    let ans = "";
    const subset = "1234567890qwertyuioplkhgfdsazxcvbnm";
    for(let i = 0 ; i < 5 ; i++){
        ans += subset[Math.floor(Math.random() * subset.length)];
    }
    return ans;
}

export const getAllFiles = (folderPath: string) => {
    let response: string[] = [];
     const allFilesAndFolders = fs.readdirSync(folderPath);
     allFilesAndFolders.forEach(file => {
        const fullFilePath = path.join(folderPath, file);
        if (fs.statSync(fullFilePath).isDirectory()) {
            response = response.concat(getAllFiles(fullFilePath))
        } else {
            response.push(fullFilePath);
        }
    });
    return response;
}