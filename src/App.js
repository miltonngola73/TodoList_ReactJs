import React, { useState } from 'react'
import "./App.css"
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';

function App() {
  //Array que guarda todas as tarefas criadas
  const [novaTarefa, setNovaTarefa] = useState([]);
  let addTarefa = (inputText)=>{
    if(inputText !== '')
    setNovaTarefa([...novaTarefa,inputText]);
  }

  const deletarItem = (key) =>{
    const listaAtual = novaTarefa.filter((_, i) => i !== key);
    setNovaTarefa(listaAtual)
  }

  return (
    <div className="main-container">
      <div className="center-container">
      <TodoInput addTarefa={addTarefa} />
      <h1 className="app-heading">Lista de Tarefas</h1>
      <hr/>
      {novaTarefa.map((listaItem,i)=>{
        return (
          <TodoList 
            key={i} 
            index={i} 
            item={listaItem} 
            deleteItem={deletarItem}/>
        )
      })}
      
      </div>
    </div>
  );
}

export default App;
