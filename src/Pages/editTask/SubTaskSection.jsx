import { db } from "../../firebase/Config.js";
import { useDocument } from "react-firebase-hooks/firestore";
import Moment from 'react-moment';
import { useState } from "react";
import { arrayUnion, doc, updateDoc } from "firebase/firestore";

export default function SubTaskSection({user, id, completedCheckbox, trashIcon}) {
const [value, loading, error] = useDocument(doc(db, user.uid, id));
  const [showAddTask, setShowAddTask] = useState(false);
    const [subTask, setSubTask] = useState("");


  if (loading) {
      return (
        <div>
          <p>Loading...</p>
        </div>
      );
    }
    if (error) {
      return (
        <div>
          <p>Error: {error.message}</p>
        </div>
      );
    }
    if(value){
  return (
       <section className="sub-task mtt">
          <div className="parent-time">
            <p className="time">Created: <Moment fromNow ago date={value.data().id}/></p>
            <div>
              <input 
            onChange={ async (eo) => {
            completedCheckbox(eo)
            
            }
            

            }
              checked={value.data().completed}
              id="checkbox" type="checkbox" />
              <label htmlFor="checkbox">Completed </label>
            </div>
          </div>

          <ul>
            {value.data().details.map((item) => {
              return(
              <li key={item} className="card-task flex">
                  <p>{item}</p>
                    <i className="fas fa-trash"
                    onClick={() => {
                      trashIcon(item)
                    }
                    }></i>
              </li>
          )  }  )}
          </ul>
          {showAddTask && <div className="add-new-task">
            <input className="add-task" type="text"
            value={subTask}
            onChange={(eo) => {
              setSubTask(eo.target.value)
            }
            }/>
            <button className="cancle"
            onClick={() => {
                setShowAddTask(false)
              }
              }>Cancle</button>
            <button className="add"
            onClick={async() => {
              await updateDoc(doc(db, user.uid, id), {
details: arrayUnion(subTask),
});

            }
            }>Add</button>
          </div>}
<div>
              <button className="add-more-btn"
              onClick={() => {
                setShowAddTask(true)
              }
              }>
              Add more <i className="fas fa-plus"></i>
            </button>
</div>
        </section>
  )
  }
}
