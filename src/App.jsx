import "./App.css";
import { useState } from "react";
import { FaTrash } from "react-icons/fa";

function App() {
  const [label, setLabel] = useState("");
  const [tasks, setTasks] = useState([]);

  const orderArray = (tab) => {
    const newTab = [];
    for (let i = 0; i < tab.length; i++) {
      if (tab[i].isDone) {
        newTab.push(tab[i]);
      } else {
        newTab.unshift(tab[i]);
      }
    }
    return newTab;
  };

  return (
    <>
      <header>
        <h1>Todo List</h1>
      </header>
      <main>
        {orderArray(tasks).map((element, index) => {
          console.log(element); // {label: 'test', isDone: false}
          return (
            <div className="line" key={`${element.label} + ${index}`}>
              <input
                type="checkbox"
                onChange={(event) => {
                  const copy = [...orderArray(tasks)];
                  copy[index].isDone = !copy[index].isDone;
                  setTasks(copy);
                }}
                checked={element.isDone}
              />
              <p className={element.isDone ? "line-through" : ""}>
                {element.label}
              </p>
              <FaTrash
                onClick={() => {
                  // 1 :
                  const copy = [...orderArray(tasks)];
                  // 2 :
                  copy.splice(index, 1);
                  // 3 :
                  setTasks(copy);
                }}
              />
            </div>
          );
        })}
        <input
          type="text"
          id="task"
          value={label}
          onChange={(event) => {
            setLabel(event.target.value);
          }}
        />
        <button
          onClick={() => {
            if (label.length < 1) {
              alert("Veuillez donner un nom à la tâche à ajouter.");
              return;
            }
            // idéalement il faudrait aussi vérifier que aucune tâche n'a déjà le label qu'on s'apprête à ajouter... (avec un .find ou un .filter...)
            const isAlreadyExisting = tasks.find(
              (element) => element.label === label,
            );
            if (isAlreadyExisting) {
              alert("Veuillez donner un autre nom : celui-ci existe déjà !");
              return;
            }
            // 1 :
            const copy = [...orderArray(tasks)];
            // 2 :
            const taskObject = {
              label: label,
              isDone: false,
            };
            copy.push(taskObject);
            // 3 :
            setTasks(copy);
            // permet de vider le contenu de l'input :
            setLabel("");
          }}
        >
          Add task
        </button>
      </main>
    </>
  );
}

export default App;
