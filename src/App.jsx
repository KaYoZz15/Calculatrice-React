import React from 'react'
import './App.css'

function App() {
  const calculate = () => {
    const num1 = parseFloat(document.getElementById('number1').value)
    const num2 = parseFloat(document.getElementById('number2').value)
    const operation = document.getElementById('operation').value
    const resultElement = document.getElementById('result')

    if (Number.isNaN(num1) || Number.isNaN(num2)) {
      resultElement.textContent = 'Veuillez saisir deux nombres.'
      return
    }

    if (operation === 'divide' && num2 === 0) {
      resultElement.textContent = 'Impossible de diviser par zéro.'
      return
    }

    let result

    switch (operation) {
      case 'add':
        result = num1 + num2
        break
      case 'subtract':
        result = num1 - num2
        break
      case 'multiply':
        result = num1 * num2
        break
      case 'divide':
        result = num1 / num2
        break
      default:
        result = 'Opération invalide'
    }

    resultElement.textContent = `Résultat : ${result}`
  }

  return (
    <div id="calculator">
      <h1>Calculatrice simple</h1>

      <input type="number" id="number1" placeholder="Premier nombre" step="any" />

      <select id="operation">
        <option value="add">Addition (+)</option>
        <option value="subtract">Soustraction (-)</option>
        <option value="multiply">Multiplication (×)</option>
        <option value="divide">Division (÷)</option>
      </select>

      <input type="number" id="number2" placeholder="Deuxième nombre" step="any" />

      <button onClick={calculate}>Calculer</button>

      <div id="result">Résultat :</div>
    </div>
  )
}

export default App
