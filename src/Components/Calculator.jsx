
import React, { useState } from 'react'
import '../Components/Calculator.css'

const Calculator = () => {
    const [disvalue,setdis]=useState('')
    const [value, setvalue] = useState('')
    const [firstnumber, setfirstnumber] = useState('')
    const [operator, setoperator] = useState('')

    const button = (e) => {
        const num = e.target.value

        if (num === '.' && value.includes('.')) {
            return
        }

        setvalue(value + num)
        setdis(disvalue+num)
        console.log(disvalue)
    }

    const del = () => {
        setvalue(value.slice(0, -1))
        setdis(disvalue.slice(0,-1))
    }

    const reset = () => {
        setvalue('')
        setoperator('')
        setfirstnumber('')
        setdis('')
    }

    const operate = (e) => {
        const op = e.target.value
        setfirstnumber(Number(value))
        setoperator(op)
        setvalue('')
        setdis(disvalue+op)
    }

    const calculate = () => {
        const secondNumber = Number(value)
        setdis(disvalue+secondNumber)
        let result

        if (operator === '+') {
            result = Number(firstnumber) + secondNumber
        }
        else if (operator === '-') {
            result = Number(firstnumber) - secondNumber
        }
        else if (operator === '*') {
            result = Number(firstnumber) * secondNumber
        }
        else if (operator === '/') {
            if (secondNumber === 0) {
                setvalue('Error')
                return
            }
            result = Number(firstnumber) / secondNumber
        }

        if (result !== undefined) {
            setvalue(String(result))
            setdis(String(Number(result.toFixed(3))))
        }
    }

    return (
        <div className="calculator">

            <div className="Display">
                <h1>{disvalue}</h1>
            </div>

            <div className="buttons">

                <button className="function" onClick={reset}>AC</button>
                <button className="function" onClick={del}>DEL</button>
                <button className="function">%</button>
                <button className="operator" value="/" onClick={operate}>÷</button>

                <button value="7" onClick={button}>7</button>
                <button value="8" onClick={button}>8</button>
                <button value="9" onClick={button}>9</button>
                <button className="operator" value="*" onClick={operate}>×</button>

                <button value="4" onClick={button}>4</button>
                <button value="5" onClick={button}>5</button>
                <button value="6" onClick={button}>6</button>
                <button className="operator" value="-" onClick={operate}>−</button>

                <button value="1" onClick={button}>1</button>
                <button value="2" onClick={button}>2</button>
                <button value="3" onClick={button}>3</button>
                <button className="operator" value="+" onClick={operate}>+</button>

                <button className="zero" value="0" onClick={button}>0</button>
                <button value="." onClick={button}>.</button>
                <button className="equal" onClick={calculate}>=</button>

            </div>
        </div>
    )
}

export default Calculator
