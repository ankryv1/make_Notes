//   New card create krna hai, aur localStorage me save krna hai
//   Local Storage se hi card ko show krna hai
//   Buttons ko handle krna hai



let addNote=document.querySelector('#add-note');

addNote.addEventListener('click',function(){
    document.querySelector('.cardform').style.display='block';
    document.querySelector('.profile-card').style.display='none';
});

let cancel= document.querySelector('.cancel');

cancel.addEventListener('click',function(){
    document.querySelector('.cardform').style.display='none';
    document.querySelector('.profile-card').style.display='block';
});

const imageUrl   = document.querySelector('#imageUrl');
const fullName   = document.querySelector('#fullName');
const homeTown   = document.querySelector('#homeTown');
const purpose    = document.querySelector('#purpose');
const categorytags = document.querySelectorAll('.tag');


let form=document.querySelector('form');


// start

let maincard= document.querySelector('.main-card');

function saveTolocalStorage(obj){

  //   agr purana local storage data nhi hai to oldtask ko null krdo 
    if(localStorage.getItem('tasks')===null){
      let oldTasks= [];
      oldTasks.push(obj); 
      localStorage.setItem('tasks',  JSON.stringify(oldTasks));
}

  //   agar purana task hua to ussime hume naya task add kr dena hai

  else{
    let oldTasks=localStorage.getItem('tasks');
    oldTasks=JSON.parse(oldTasks);
    oldTasks.push(obj);
    localStorage.setItem('tasks',  JSON.stringify(oldTasks));
  }
}


form.addEventListener('submit',function(evt){
    evt.preventDefault();
    console.log(evt);
   if ( imageUrl.value.trim() !== '' &&
  fullName.value.trim() !== '' &&
  homeTown.value.trim() !== '' &&
  purpose.value.trim() !== '')
{
 
  console.log("All required fields are filled!");

} else {
  alert("Please fill in all the fields before creating the note.");
  return;
}
let selected=false;
categorytags.forEach(function(cate){
  if(cate.checked)
    selected=cate.value;
  
})

if(selected===false)
  {alert('please select a category');
    return;
  }

saveTolocalStorage({
  imageUrl:imageUrl.value.trim(),fullName:fullName.value.trim(),purpose:purpose.value.trim(),homeTown:homeTown.value.trim(),selected
})

form.reset();
  document.querySelector('.cardform').style.display='none';
   document.querySelector('.profile-card').style.display='block';
});



document.querySelector('.view').addEventListener('click',function(){
  window.location.href='my-notes.html'
})