
document.addEventListener("DOMContentLoaded",function() {  //anonymus fn
const form=document.getElementById("contactform");
const submitBtn=form.querySelector(".submit-btn");
const originalBtnText=submitBtn.textContent;

  form.addEventListener("submit",function(e){
    e.preventDefault();
    //btn loading state
    submitBtn.textContent="Sending......";
    submitBtn.style.opacity="0.7";
      submitBtn.disable=true;
      setTimeout(()=>{
        showNotification("Thanks for Query","success")
        form.reset();
        submitBtn.textContent=originalBtnText;
        submitBtn.style.opacity="1";
        submitBtn.disable=false;
      }, 1500);

});

function showNotification(message,type="info"){
           const notification=document.createElement("div");
           notification.className=`notification notification-${type}`;
           notification.innerHTML=`
           <div class="notification-content"> 
           <span class="notification-icon">${type==="Success" ? "":""}</span>
           <span class="notification-message">${message}</span>
           </div>
           `
           notification.style.cssText=`position: fixed;
      top: 20px;
      right: 20px;
      background: ${
        type === "success"
          ? "linear-gradient(135deg, #4CAF50, #45a049)"
          : "linear-gradient(135deg, #667eea, #764ba2)"
      };
      color: white;
      padding: 1rem 1.5rem;
      border-radius: 10px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.15);
      z-index: 1000;
      transform: translateX(100%);
      transition: transform 0.3s ease;
      max-width: 300px;
      backdrop-filter: blur(10px);


`;
notification.querySelector(".notification-content").style.cssText=`
display:flex;
align-items:center;
gap=0.5rem;
`;

document.body.appendChild(notification);
setTimeout(()=>{
notification.style.transform="translatex(0)";//translatex refers to occupysome portion

},100);
//Animate out
setTimeout(() =>{
  notification.style.transform="translatex(100%)";
  setTimeout(()=>{
    if(notification.parentNode){
      notification.parentNode.removeChild(notification);
    }
  },300);
},3000);

}


window.addEventListener("scroll",function(){
  const scrolled=this.window.pageYOffset;
  const header=this.document.querySelector("header");
  const rate=scrolled * -0.5;
  if(header){
    header.style.transform=`translatey(${rate}px)`;
  }
});

const subtitle = document.querySelector(".subtitle");

    if(subtitle){
      const text=subtitle.textContent;
      subtitle.textContent="";
      subtitle.style.borderRight="2px solid white";

      let i=0;
      const typeWriter=()=>{
        if(i<text.length){
          subtitle.textContent+=text.charAt(i);
          i++;
          setTimeout(typeWriter,100);
        }
        else{
          setTimeout(()=>{
            subtitle.style.borderRight="none";
  
          },1000);
        }
    }
      setTimeout(typeWriter,1000);
    }
});
