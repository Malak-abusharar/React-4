import { useCollection } from "react-firebase-hooks/firestore";
import { collection } from "firebase/firestore";
import { db } from "../../firebase/Config.js";
export default function ButtonSection({user, id}) {
      const [value, loading, error] = useCollection(collection(db, user.uid));
  return (
       <section className="center mtt">
        

          <div>
            <button className="delete">Delete task</button>
          </div>
        </section>
  )
}
