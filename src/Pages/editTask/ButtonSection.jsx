import { useCollection } from "react-firebase-hooks/firestore";
import { collection } from "firebase/firestore";
import { db } from "../../firebase/Config.js";
export default function ButtonSection({user, id, deleteBTN}) {
      const [value, loading, error] = useCollection(collection(db, user.uid));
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
       <section className="center mtt">
          <div>
            <button className="delete"
            onClick={() => {
              deleteBTN();
              
            }
            
            }>Delete task</button>
          </div>
        </section>
  )
  }
}
