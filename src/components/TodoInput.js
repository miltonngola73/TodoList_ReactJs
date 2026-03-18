import React, { useState } from "react";

function TodoInput(props) {
    //Criação e actualização de textos
    const [inputText,setInputText] = useState('');

    //Função para tecla enter
    const EnterPress = (e) => {
        if(e.key === 'Enter'){
            props.addTarefa(inputText)
            setInputText("")
        }
    }
    return (
        <div className="input-container">
            <input type="text" className="input-box-todo" placeholder="Insira uma Tarefa"
            value={inputText}
            onChange={e=>{
                setInputText(e.target.value) 
            }}
            onKeyDown={EnterPress}/>
            <button className="add-btn"
            onClick={()=>{
                props.addTarefa(inputText)
                setInputText("") 
            }}>+</button>
        
        </div>
    );
}

export default TodoInput;