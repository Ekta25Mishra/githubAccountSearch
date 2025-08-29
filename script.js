let searchBtn=document.querySelector(".search");
let usernameinp=document.querySelector(".usernameinp");
let card=document.querySelector(".card");


function getProfileData(username){
  return fetch(`https://api.github.com/users/${username}`).then((raw)=>{
    if(!raw.ok) throw new Error("User not found.");
    return raw.json();
  });
}
function getRepos(username){
return fetch(`https://api.github.com/users/${username}/repos?sort=updated`).then((raw)=>{
  if(!raw.ok) throw new Error("Failed to fetch repos...");
  return raw.json();
})
}


function decorateProfileData(details){
let data= `<img 
          src="${details.avatar_url}" 
          alt="User Avatar" 
          class="w-24 h-24 rounded-full border-4 border-indigo-100"
        />

        <div class="flex-1">
          <h2 class="text-2xl font-bold text-gray-900">${details.name}</h2>
        <p class="text-gray-600">@${details.login}</p>
          <p class="mt-2 text-gray-700 leading-relaxed">
            ${details.bio ? details.bio : "Sorry there is no bio..."}
          </p>
          <div class="mt-4 grid grid-cols-3 gap-4 text-center">

            <div class="bg-gray-50 rounded-xl py-3">
              <p class="text-xl font-bold text-gray-800">${details.public_repos}</p>
              <p class="text-sm text-gray-500">Repos</p>
            </div>

            <div class="bg-gray-50 rounded-xl py-3">
              <p class="text-xl font-bold text-gray-800">${details.followers}</p>
              <p class="text-sm text-gray-500">Followers</p>
            </div>

            <div class="bg-gray-50 rounded-xl py-3">
              <p class="text-xl font-bold text-gray-800">${details.following}</p>
              <p class="text-sm text-gray-500">Following</p>
            </div>

            <div class="bg-gray-50 rounded-xl py-3">
              <p class="text-xl font-bold text-gray-800">${details.location ? details.location: "N/A"}</p>
              <p class="text-sm text-gray-500">Location</p>
            </div>

            <div class="bg-gray-50 rounded-xl py-3">
              <p class="text-xl font-bold text-gray-800">${details.company ? details.company: "N/A"}</p>
              <p class="text-sm text-gray-500">Company</p>
            </div>

          </div>`;
          card.innerHTML=data;
}



searchBtn.addEventListener('click', function(){
  let username=usernameinp.value.trim();
  if(username.length>0){
getProfileData(username).then(data=>{
decorateProfileData(data);  
})
  }
  else{
    alert();
  }
})
