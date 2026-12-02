import Button, { ButtonDemo } from "./components/ui/Button";

function App() {
  return (
    <div>
      <p>Button component</p>
      <Button type="button" variant="primary" size="md">
        Click me
      </Button>
      <ButtonDemo />
    </div>
  );
}

export default App;
