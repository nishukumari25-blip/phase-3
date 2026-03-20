function calculateTip() {
    let bill = Number(document.getElementById("billAmount").value);
    let tipPercent = Number(document.getElementById("tipPercent").value);
    let people = Number(document.getElementById("peopleCount").value);
  
    if (bill === 0 || tipPercent === 0 || people === 0) {
      alert("Please enter valid values");
      return;
    }
  
    let tipAmount = bill * (tipPercent / 100);
    let totalBill = bill + tipAmount;
  
    let tipPerPerson = tipAmount / people;
    let totalPerPerson = totalBill / people;
  
    document.getElementById("tipPerPerson").innerText = tipPerPerson.toFixed(2);
    document.getElementById("totalPerPerson").innerText = totalPerPerson.toFixed(2);
  }
  