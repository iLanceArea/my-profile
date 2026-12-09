import { useReducer } from "react";
import ContactForm from "../components/ContactForm";

function reducer(state, action) {
  switch (action.type) {
    case "add":
      return [...state, { id: Date.now(), ...action.payload }];
    case "remove":
      return state.filter((m) => m.id !== action.id);
    case "clear":
      return [];
    default:
      return state;
  }
}

function Contact() {
  const [messages, dispatch] = useReducer(reducer, []);

  return (
    <section className="contact">
      <h2>Contact &amp; Guestbook</h2>

      <ContactForm onSend={(data) => dispatch({ type: "add", payload: data })} />

      {messages.length > 0 && (
        <>
          <h3>Messages ({messages.length})</h3>
          <button onClick={() => dispatch({ type: "clear" })}>Clear all</button>
          <ul className="messages">
            {messages.map((m) => (
              <li key={m.id}>
                <strong>{m.name}</strong> ({m.topic}): {m.message}
                <button onClick={() => dispatch({ type: "remove", id: m.id })}>x</button>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}

export default Contact;