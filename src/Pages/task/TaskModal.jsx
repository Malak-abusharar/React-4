import ReactLoading from 'react-loading';
import Modal from "shared/Modal.jsx";
export default function TaskModal({closeModal, titleInput, title, detailsInput, addBTN,
  subTask, submitBTN, array, showLoading}) {
  return (
<Modal closeModal={closeModal}>
        <div className="task-modal">
           <input
               onChange={(eo) => {
                 titleInput(eo)
               }}
               required
               placeholder="task"
               type="text"
               value={title}
             />
             <div className="sub-task">
              <input
                onChange={(eo) => {
                detailsInput(eo)
                }}
                required
                placeholder="sub-task"
                type="text"
                value={subTask}
              />
              <button onClick={(eo) => {
              addBTN(eo)
                }}>
               add
              </button>
             </div>
             {array.map((item) => (
               <li key={item}>{item}</li>
             )
             )}
             <button
               onClick={ async (eo) => {
            submitBTN(eo)
               }}
             >
     {showLoading ? <ReactLoading type={"spin"} color={"white"} height={20} width={20} /> : "Submit"}

             </button>
        </div>
           
        </Modal>
  )
}
