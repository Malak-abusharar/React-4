import { db } from "../../firebase/Config.js";
import { useDocument } from "react-firebase-hooks/firestore";
import Moment from 'react-moment';
import { doc, updateDoc } from "firebase/firestore";
export default function SubTaskSection({user, id, completedCheckbox, trashIcon}) {
const [value, loading, error] = useDocument(doc(db, user.uid, id));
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
        </section>
  )
  }
}
