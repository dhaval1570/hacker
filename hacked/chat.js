const chatInput =document.querySelector(".chat-input textarea");
const sendChatBtn =document.querySelector(".chat-input span");
const chatbox = document.querySelector(".chatbox");

let userMessage;
const API_KEY ="AIzaSyA_ARUP3j-OAT2giUZ0yo3-OBgPG1rdPUI";
const API_URL = `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?
key=${API_KEY}`;

const createChatLi =(message ,className) => {
    const chatLi =document.createElement("li");
    chatLi.classList.add("chat" , className);
    let chatContent = className === "outgoing" ? `<p> ${message}</p>`: `<span class="material-sysmbols-outlined"><i class="fa-brands fa-android"></i></span><p>${message}</p>`;
    chatLi.innerHTML = chatContent;
    return chatLi;
}
const generateBotResponse = async () => {
    const requestOptions = {
        method :"POST",
        headers: { "Content-Type":"application/json"},
        body:JSON.stringify({
            contents: [{
                parts:[{text: userMessage.message}]
            }]
        })
    }
     try{
       const response =await fetch(API_URL , requestOptions);
       const data = await response.json()
       if(!response.ok)  throw new Error(data.error.message);

       console.log(data);
     }catch(error){
        console.log(error);

     }
}

const handleChat = () => {
 userMessage = chatInput.value.trim();
  if(!userMessage) return;
  chatbox.appendChild(createChatLi(userMessage, "outgoing"));
   setTimeout(() => {
    chatbox.appendChild(createChatLi("Thinking...", "incoming"));
    generateBotResponse();
   }, 600);
   
 
} 
sendChatBtn.addEventListener("click", handleChat); 

