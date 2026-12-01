import Header from "../../component/Header.js";
import Footer from "../../component/Footer.js";
import { useEffect } from "react";
import { useNavigate } from "react-router";
import { auth, db } from "../../firebase/Config.js";
import { Helmet } from "react-helmet-async";
import { useAuthState } from "react-firebase-hooks/auth";
import "./Tasks.css";
import { FaPlus } from "react-icons/fa6";
import { useState } from "react";
import { doc, setDoc } from "firebase/firestore";
import TaskModal from "./TaskModal.jsx";
import AllTaskSection from "./AllTaskSection.jsx";

export default function Tasks() {
  let navigate = useNavigate();
  const [user, loading, error] = useAuthState(auth);
  const [showModal, setShowModal] = useState(false);
  const [array, setArray] = useState([]);
  const [subTask, setSubTask] = useState("");
  const [title, setTitle] = useState("");
  const [showLoading, setShowLoading] = useState(false);
  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate("/");
    }
  });
  const closeModal = () => {
    setShowModal(false);
    setTitle("");
    setArray([]);
  };
  const addBTN = (eo) => {
    eo.preventDefault();
    if(!array.includes(subTask)){
    array.push(subTask);
  }
    console.log(array);
    setSubTask("");
  };
  const titleInput = (eo) => {
    setTitle(eo.target.value);
  };
  const detailsInput = (eo) => {
    setSubTask(eo.target.value);
  };
  const submitBTN = async (eo) => {
    eo.preventDefault();
    console.log("waiting");
    setShowLoading(true);
    const idTask = new Date().getTime();
    await setDoc(doc(db, user.uid, `${idTask}`), {
      id: idTask,
      titleTask: title,
      details: array,
      completed: false
    });
    setShowLoading(false);
    setArray([]);
    setTitle("");
    setShowModal(false);
    setShowMessage(true);
    setTimeout(() => {
      setShowMessage(false);
    }, 3000);

    console.log("done");
  };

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
  if (user) {
    if (!user.emailVerified) {
      navigate("/");
    }
    if (user.emailVerified) {
    }
    return (
      <>
        <Helmet>
          <title>Tasks Page</title>
        </Helmet>
        <Header />
        <main className="task">
          <section className="layout">
            {/* filtered data */}
            <section className="btns flex">
              <select id="options">
                <option value="">All Tasks</option>
                <option value="">Completed</option>
                <option value="">Not Completed</option>
              </select>
              <button>Newest first</button>
              <button>Oldest first</button>
              <button
                className="add-task"
                onClick={() => {
                  setShowModal(true);
                }}
              >
                Add task
                <FaPlus />
              </button>
              {showModal && (
                <TaskModal
                  closeModal={closeModal}
                  titleInput={titleInput}
                  title={title}
                  detailsInput={detailsInput}
                  addBTN={addBTN}
                  subTask={subTask}
                  submitBTN={submitBTN}
                  array={array}
                  showLoading={showLoading}
                />
              )}
              <p
                className="success-message"
                style={{ right: showMessage ? "10vw" : "100vw" }}
              >
                Task added successfully <i className="fa-solid fa-check"></i>
              </p>
            </section>
            <section className="tasks-wrapper">
              {/* all taska */}
              <AllTaskSection user={user}/>
            </section>
          </section>
        </main>
        <Footer />
      </>
    );
  }
}
