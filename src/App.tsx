import Button, { ButtonDemo } from "./components/ui/Button";
import { InputDemo } from "./components/ui/Input";
import MyButton from "./components/ui/MyButton";
import MyInput from "./components/ui/MyInput";

function App() {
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
    </div>
  );
}

export default App;
