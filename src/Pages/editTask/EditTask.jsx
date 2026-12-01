import "./EditTask.css";
import Header from "../../component/Header";
import Footer from "../../component/Footer";
import { Helmet } from "react-helmet-async";
import { auth } from "../../firebase/Config.js";
import { useAuthState } from "react-firebase-hooks/auth";
import TitleSection from "./TitleSection";
import SubTaskSection from "./SubTaskSection";
import ButtonSection from "./ButtonSection";

const EditTask = () => {
    const [user, loading, error] = useAuthState(auth);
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
      <div className="edit-task">
       {/* title  */}
      <TitleSection user={user}/>
       {/* sub task */}
<SubTaskSection user={user}/>

       {/* buttons */}
<ButtonSection user={user}/>
      </div>
      <Footer />
    </div>
  );
}
}

export default EditTask;