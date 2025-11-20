import React, {useState, useRef} from "react";
import { useNavigate } from 'react-router-dom';

function Calculator(){
    
    const [number, setNumber] = useState("0");
    const [history, setHistory] = useState([]);
    const navigate = useNavigate();
    const [lastOperator, setLastOperator] = useState(null);
const [lastOperand, setLastOperand] = useState(null);
    const inputQuestion = (e) => {
        
        if( number === "0" && e.target.textContent === 'X'){
            setNumber('*');
            
        }
        else if( number === "0" ){
            setNumber(n => e.target.textContent);
            
        }
        else if ( number === 'Err'){
            setNumber(n => e.target.textContent)
        }
        
        
        else if ( e.target.textContent === "X"){
            setNumber(n => n + "*");
        }
        else{
            setNumber(n => n + e.target.textContent);
        }
       
    } 

  
    
    function calculateQuestion() {
        try{
            
            const splitting = number.split(/([+\-*/])/).filter(Boolean);

            const operands = splitting.filter((t) => !isNaN(t)); 
            // console.log(operands)
            const operators = splitting.filter((t) => isNaN(t)); 
            // console.log(operators)
    
            if (operands.length > 2 || operators.length > 1) {
                throw new Error("Only can 3 sequence");
            }

            //ini untuk supaya jika belum 3 sequence tidak akan melakukan perhitungan
            if (operands.length !== 2 || operators.length !== 1) {
                if (lastOperator && lastOperand && !isNaN(number)) {
                    // Gunakan operator dan operand terakhir untuk kalkulasi ulang
                    const newCalculation = `${number}${lastOperator}${lastOperand}`;
                    const answer = eval(newCalculation);
                    if (!isFinite(answer)) return;
                    setNumber(String(answer));
                    setHistory(h => [...h, answer]);
                   
                }
    
                return;
            }
            
            //Ini adalah fungsi untuk setelah menghasilkan output langsung pencet '=' akan melakukan perhitungan dengan operator dan sebelumnya
            //Contoh 1 + 1 = 2, Jika langsung pilih '=' lagi akan terjadi 2 + 1 = 3
            // if ( operands.length != 2 && operators.length != 1 ) {
            //    const newCalculation = number + String(lastOperator) + String(lastOperand);    
            //    const answer = eval(newCalculation);
            //    setNumber(String(answer));
            //    setHistory(h => [...h, answer]);
            //    return
            // }
    
            const answer = eval(number);
            if (!isFinite(answer)) throw new Error("Err");
            setNumber(String(answer));
            setHistory(h => [...h, answer]);
            setLastOperand(operands[1])
            setLastOperator(operators[0])
        }
        catch(error){
            setNumber("Err");
        }
        
        
    }
    function deleteOne(){
        if ( number == "Err") return
        if ( number.length > 1){
            setNumber(number.slice(0, -1));
        }
        else{
            setNumber("0");
        }
    }
    function reset(){
        setNumber("0");
    }
    

    return(
        <div className="calculator-container">
            <div className="output-container">
                <div className="history">
                    <ul className="history-list">
                       {
                        history.map((histori, index)=>(
                            <li key={index}>{histori}</li>
                        ))
                       }       
                    </ul>
                </div>
                <p className="output">{number}</p>
            </div>
            <div className="input-container">
                <button onClick={reset}>C</button>
                <button onClick={deleteOne}>DEL</button>
                <button onClick={() => navigate('/support')} className="calculator-support">?</button>
                <button className="calculator-op" onClick={inputQuestion}>/</button>
                <button onClick={inputQuestion}>1</button>
                <button onClick={inputQuestion}>2</button>
                <button onClick={inputQuestion}>3</button>
                <button className="calculator-op" onClick={inputQuestion}>X</button>
                <button onClick={inputQuestion}>4</button>
                <button onClick={inputQuestion}>5</button>
                <button onClick={inputQuestion}>6</button>
                <button onClick={inputQuestion} className="calculator-op">-</button>
                <button onClick={inputQuestion} >7</button>
                <button onClick={inputQuestion}>8</button>
                <button onClick={inputQuestion}>9</button>
                <button onClick={inputQuestion} className="calculator-op">+</button>
                
                <button onClick={inputQuestion} className="zero-btn" >0</button>
                <button onClick={calculateQuestion} className="calculator-op equal-btn">=</button>
            
            </div>

        </div>
    );
}
export default Calculator