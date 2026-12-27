import {MongoClient} from 'mongodb';
let client;
export const db=async()=>{
  client??=new MongoClient(process.env.MONGODB_URI).connect().catch(e=>{client=undefined;throw e});
  return (await client).db('portfolio');
};
