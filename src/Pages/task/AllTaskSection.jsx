import { Link } from "react-router-dom";
import { useCollection } from "react-firebase-hooks/firestore";
import { collection } from "firebase/firestore";
import { db } from "../../firebase/Config.js";
export default function AllTaskSection({user}) {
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
    console.log(value.docs.length)
  return (
<section className="flex all-task">
  {value.docs.map((item) => {
    return(
      <article key={item.id} dir="auto" className="one-task">
              <Link to="/edit-task">
                <h2>New Tasks</h2>
                <ul>
                  <li>Sub task 1</li>
                  <li>Sub task 2</li>
                </ul>
                <p className="time">a day ago</p>
              </Link>
            </article>
          );
        })}
      </section>
    )
  }
}