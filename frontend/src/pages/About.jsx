function About() {
  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "40px auto",
        background: "#fff",
        padding: "30px",
        borderRadius: "12px",
        boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
      }}
    >
      <h1 style={{ color: "#2563eb" }}>
        🚀 About TeamSync
      </h1>

      <p style={{ marginTop: "20px", lineHeight: "1.8" }}>
        TeamSync is a collaborative project management
        application developed using the MERN Stack.
      </p>

      <h3>Features</h3>

      <ul>
        <li>✅ User Authentication</li>
        <li>✅ Team Management</li>
        <li>✅ Task Assignment</li>
        <li>✅ Kanban Task Board</li>
        <li>✅ Activity Feed</li>
        <li>✅ Team Chat</li>
        <li>✅ Notifications</li>
        <li>✅ Analytics Dashboard</li>
        <li>✅ Online Users</li>
      </ul>

      <h3>Technology Stack</h3>

      <p>
        React • Node.js • Express • MongoDB •
        Socket.IO • JWT Authentication
      </p>
    </div>
  );
}

export default About;