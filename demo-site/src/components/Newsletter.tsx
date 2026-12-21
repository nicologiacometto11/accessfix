export default function Newsletter() {
  return (
    <form className="newsletter" onSubmit={(event) => event.preventDefault()}>
      <p className="hint">One email a month, no spam.</p>
      <input type="email" name="email" aria-label="Email address" />
      <select name="frequency" aria-label="Email frequency">
        <option>Monthly</option>
        <option>Weekly</option>
      </select>
      <button type="submit">Subscribe</button>
    </form>
  );
}
