import "./EditTask.css";
import Header from "../../component/Header";
import Footer from "../../component/Footer";
import { Helmet } from "react-helmet-async";
import { auth } from "../../firebase/Config.js";
import { useAuthState } from "react-firebase-hooks/auth";
import TitleSection from "./TitleSection";
import SubTaskSection from "./SubTaskSection";
import ButtonSection from "./ButtonSection";
import { useParams } from "react-router";
import { db } from "../../firebase/Config.js";
import { useNavigate } from "react-router";
import { useState } from "react";
import { arrayRemove, doc, updateDoc, deleteDoc } from "firebase/firestore";
const EditTask = () => {
    const [user, loading, error] = useAuthState(auth);
      let navigate = useNavigate();
        const [showData, setShowData] = useState(false);
  
          let {stringId} = useParams();
          //Tite Section
          const titleInput = async (eo) => {
            await updateDoc(doc(db, user.uid, stringId), {
titleTask: eo.target.value,
});
          }
          //SubTask Section
          const completedCheckbox = async (eo) => {
              if(eo.target.checked){
                await updateDoc(doc(db, user.uid, stringId), {
completed: true
});
              }else{
                    await updateDoc(doc(db, user.uid, stringId), {
completed: false,
});
              }
          }
          const trashIcon = async (item) => {
            await updateDoc(doc(db, user.uid, stringId), {
details: arrayRemove(item),
});

          }
          //BTNS Section
          const addMoreBTN = () => {
            
          }
          const deleteBTN = async () => {
            setShowData(true);
            await deleteDoc(doc(db, user.uid, stringId));
            navigate("/Tasks");

          }
          
          
    if (loading) {
      return (
        <div>
          <Header />
          <p>Loading...</p>
          <Footer />
        </div>
      );
    }
    if (error) {
      return (
        <div>
          <Header />
          <p>Error: {error.message}</p>
          <Footer />
        </div>
      );
    }
      if(user){
  return (
    <div>
      <Helmet>
        <title>Edit Task Pges</title>
      </Helmet>
      <Header />
      {showData? (
        <main><p>loading</p></main>
      ) : (  <div className="edit-task">
       {/* title  */}
      <TitleSection user={user} id={stringId} titleInput={titleInput}/>
       {/* sub task */}
<SubTaskSection user={user} id={stringId} 
completedCheckbox={completedCheckbox}
trashIcon={trashIcon}/>

       {/* buttons */}
<ButtonSection user={user} id={stringId} deleteBTN={deleteBTN}/>
      </div>)}
    
      <Footer />
    </div>
  );
}
}

export default EditTask;