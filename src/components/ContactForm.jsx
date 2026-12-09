import { useState } from "react";

const initial = {
  name: "",
  email: "",
  message: "",
  topic: "Collaboration",
  subscribe: false,
  reply: "email",
};

function ContactForm({ onSend }) {
  const [form, setForm] = useState(initial);

  // Isang handler para sa lahat ng input (gumagamit ng name attribute)
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // para hindi mag-reload ang page
    onSend(form);
    setForm(initial);
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <label>
        Name
        <input name="name" value={form.name} onChange={handleChange} required />
      </label>

      <label>
        Email
        <input name="email" type="email" value={form.email} onChange={handleChange} required />
      </label>

      <label>
        Topic
        <select name="topic" value={form.topic} onChange={handleChange}>
          <option>Collaboration</option>
          <option>Internship / OJT</option>
          <option>Say hi</option>
        </select>
      </label>

      <label>
        Message
        <textarea name="message" rows="4" value={form.message} onChange={handleChange} />
      </label>

      <label className="inline">
        <input
          type="checkbox"
          name="subscribe"
          checked={form.subscribe}
          onChange={handleChange}
        />
        Send me updates
      </label>

      <fieldset>
        <legend>Preferred reply</legend>
        {["email", "messenger"].map((opt) => (
          <label key={opt} className="inline">
            <input
              type="radio"
              name="reply"
              value={opt}
              checked={form.reply === opt}
              onChange={handleChange}
            />
            {opt}
          </label>
        ))}
      </fieldset>

      <button type="submit">Send</button>
    </form>
  );
}

export default ContactForm;