const handleJsonData = async()=>{
  let api = await fetch(`https://jsonplaceholder.typicode.com/todos`);
  let faith  = await api.json();
  return faith;
}
// const url = "mongodb://127.0.0.1:27017";
// const database = "college";
// const table = "student";
// const Client = new MongoClient(url);
// const handleDatabase=async()=>{
//   const db = await Client.db(database);
//   const collection = await  db.collection(table);
//   const data = await collection.insertOne({});
  
// }
export default handleJsonData;