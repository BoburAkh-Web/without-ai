import Button, { ButtonDemo } from "./components/ui/Button";
import { InputDemo } from "./components/ui/Input";
import LastButton from "./components/ui/LastButton";
import { ModalDemo } from "./components/ui/Modal";
import MyButton from "./components/ui/MyButton";
import MyInput from "./components/ui/MyInput";
import SecondInput from "./components/ui/SecondInput";
// import MyModal from "./components/ui/MyModal";
import { useState } from "react";
import { TabsDemo } from "./components/ui/Tabs";

function App() {
  const [closeModal, setCloseModal] = useState(true);
  return (
    <div>
      <p>Button component</p>
      <Button type="button" variant="primary" size="md">
        Click me
      </Button>
      <ButtonDemo />
      <MyButton type="button" variant="third" size="tablet">
        My button
      </MyButton>
      <InputDemo />
      <MyInput error="Something wrong" placeholder="fill with the name" />
      <SecondInput
        // error="this error belongs to second input"
        helperText="this text belongs to second input"
      />
      {/* <MyModal closeModal={closeModal} setCloseModal={setCloseModal}>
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
      </MyModal> */}
      <ModalDemo />
      <LastButton variant="ikki">Salom</LastButton>
      <TabsDemo />
    </div>
  );
}

export default App;
