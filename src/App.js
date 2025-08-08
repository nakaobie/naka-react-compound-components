import Counter from "./Counter";
import "./styles.css";

export default function App() {
  const piss = 2;

  return (
    <div>
      <h1>Compound Component Pattern</h1>
      {/*       <Counter
        iconIncrease="+"
        iconDecrease="-"
        label="My NOT so flexible counter"
        hideLabel={false}
        hideIncrease={false}
        hideDecrease={false}
      />
      <br />
      <br />
      <br /> */}

      <Counter>
        <Counter.Label>My super flexible counter</Counter.Label>
        <Counter.Decrease icon="-" />
        <Counter.Count />
        <Counter.Increase icon="+" />
      </Counter>

      <div>
        <Counter>
          <Counter.Decrease icon="⏪" />
          <div>
            <Counter.Count />
          </div>
          <Counter.Increase icon="⏩" />
        </Counter>
      </div>
    </div>
  );
}

// The Compound Component Pattern is a design pattern in React that enables the creation of highly flexible and reusable components by composing multiple related sub-components under a single parent component.

// The first counter will be a traditional way, where everything is rigid, since they don't possess sub-components.
