const searchInput=document.querySelector("#searchInput")
const searchBtn=document.querySelector("#searchBtn")
const userList=document.querySelector("#userList")
getUsers()

searchBtn.addEventListener("click",()=>{
   const userName= searchInput.value
   getUsersName(userName)
   searchInput.value=""
})

async function getUsers() {
 try{
  const URL=`https://api.github.com/users`
  
        const options = {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            }
        }
    const response=await fetch(URL,options)
    const data=await response.json()
    console.log(data)
    renderData(data)
   
 }
 catch(err){
console.log(err)
 }
 finally{

 }
    
}

async function getUsersName(name) {
  try {
    const URL = `https://api.github.com/users/${name}`;
    const options = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",    
        }
    };
    const response = await fetch(URL, options);
    if (!response.ok) throw new Error("User tapılmadı");
    const data = await response.json();

    renderData([data]);
  } catch (err) {
    console.log(err);
  }
}

 function renderData(userData){
      if (!Array.isArray(userData)) {
    userData = [userData];
  }
userList.innerHTML=userData.map((user)=>`
  <div class="col-md-4">
        <div class="card p-3 text-center">
          <img src="${user.avatar_url}" class="avatar" alt="avatar">
          <h5 class="mt-2">${user.login}</h5>
          <p class="text-muted mb-1">ID: ${user.id}</p>
          <p class="text-muted mb-1">${user.user_view_type}</p>
          <a href="${user.html_url}" target="_blank" class="btn btn-outline-dark btn-sm">Profile</a>
        </div>
      </div>
`).join("")
}