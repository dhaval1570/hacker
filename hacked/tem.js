document.getElementById("assessmentForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const stress = parseInt(this.stress.value);
    const sleep = parseInt(this.sleep.value);
    const score = stress + (3 - sleep); // higher score = more distress
  
    let message = "";
    if (score <= 2) {
      message = "You're doing well. Keep practicing self-care!";
    } else if (score <= 4) {
      message = "You're showing mild signs of stress. Explore our resources.";
    } else {
      message = "You may be experiencing significant distress. Please reach out for help.";
    }
  
    document.getElementById("result").innerText = message;
  });
  