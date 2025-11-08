import { S3Client , PutObjectCommand } from '@aws-sdk/client-s3';
import fs from 'fs'
import dotenv from 'dotenv'
dotenv.config();



const s3Client = new S3Client({
    region : "auto",
    endpoint : process.env.ENDPOINT as string,
    credentials : {
       accessKeyId : process.env.ACCESS_KEY_ID as string,
       secretAccessKey : process.env.SECRET_ACCESS_KEY as string ,    
    }
})

export const uploadFile = async (fileName : string , localFilePath: string) => {
    console.log("Upload function called");
    const fileContent = fs.readFileSync(localFilePath);

    const response = await s3Client.send(new PutObjectCommand({
        Body : fileContent,
        Bucket : "vercel",
        Key : fileName
    }));

    console.log("response",response);
}