
import{onAuthStateChanged,auth,collection,db,onSnapshot ,query,orderBy,serverTimestamp} from"./firebase.js"

onAuthStateChanged(auth,(user)=>{


    if(user){

      
      
      
      
      
      
      getData(user)
      
    }else{
      location="index.html"
    }

})


let getData=  async(user)=>{
        

let collectionRef = collection(db,user.uid)

let dbRef = query(collectionRef,orderBy("timeatamp" ,"asc"))

await  onSnapshot (dbRef,(snapshot)=>{
  
  snapshot.forEach((doc)=>{
    
let fireStoreDate = doc.data()?.timeatamp?.toDate?.()
let time = moment(fireStoreDate).format(' hh:mm:ss');
let date  =  moment(fireStoreDate).format('DD/MM/YYYY');


console.log(time);
console.log(date);

let tbody = document.getElementById("tbody")
     




  tbody.innerHTML += `
  <tr>
    <td data-label="Date">${date}</td>
    <td data-label="Time">${time}</td>
    <td data-label="Name">${user.displayName}</td>
    <td data-label="Status">${doc.data().present}</td>
  </tr>
`;
  })
  
})

}







