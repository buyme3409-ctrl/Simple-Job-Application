function checkEligibility() {
  const age = parseFloat(prompt('What is your age?'));

  const language = prompt('What programming language do you know?').toLowerCase();


  if (age >= 18 && language === 'javascript') {
    alert(`You are eligible to apply!/ Welcome, Javascript Developer!`);
  } else if (age < 18) {
    alert(`Sorry you must be at least 18`);
  } else {
    alert(`We are only hiring JavaScript developers at the moment.`);
  }
}


  


   