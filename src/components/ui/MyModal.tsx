import { useState } from "react";
import Button from "./Button";

function MyModal() {
  const [closeModal, setCloseModal] = useState(true);
  return (
    <>
      {closeModal && (
        <div className="bg-amber-300 px-10 py-10 text-center rounded-4xl w-100 mx-auto">
          <Button
            variant="danger"
            className="mb-6"
            onClick={() => setCloseModal((modal) => !modal)}
          >
            Close
          </Button>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Recusandae
            perspiciatis corporis adipisci nemo laboriosam harum exercitationem
            suscipit laudantium ea libero?
          </p>
        </div>
      )}
      {!closeModal && (
        <Button
          variant="secondary"
          onClick={() => setCloseModal((modal) => !modal)}
        >
          Show modal
        </Button>
      )}
    </>
  );
}

export default MyModal;
