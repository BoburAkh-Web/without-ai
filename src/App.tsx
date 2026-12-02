import Button, { ButtonDemo } from "./components/ui/Button";
import MyButton from "./components/ui/MyButton";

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
    </div>
  );
}

export default App;
