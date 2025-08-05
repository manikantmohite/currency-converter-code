const exchangeRates = {
  USD: { INR: 83.2, EUR: 0.92 },
  INR: { USD: 0.012, EUR: 0.011 },
  EUR: { USD: 1.09, INR: 90.4 }
};

function convertCurrency() {
  const amount = parseFloat(document.getElementById("amount").value);
  const from = document.getElementById("fromCurrency").value;
  const to = document.getElementById("toCurrency").value;
  const resultElement = document.getElementById("result");

  if (!amount || from === to) {
    resultElement.innerText = "Please enter a valid amount and select different currencies.";
    return;
  }

  const rate = exchangeRates[from][to];
  const converted = (amount * rate).toFixed(2);
  resultElement.innerText = `${amount} ${from} = ${converted} ${to}`;
}
