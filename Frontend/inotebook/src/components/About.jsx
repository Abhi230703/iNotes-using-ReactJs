import React from "react";

const About = () => {
  return (
    <div className="container my-5">
      <h2 className="mb-3">About iNotes</h2>
      <p className="lead">
        <strong>iNotes</strong> is a simple, secure, and cloud-based notes
        management application. It allows you to create, edit, and organize your
        personal notes anytime, anywhere — all in one place.
      </p>

      <h4 className="mt-4">✨ Key Features :-</h4>
      <ul>
        <li>Create and edit notes in a clean, distraction-free interface.</li>
        <li>Secure login system to keep your notes private.</li>
        <li>Access your notes from any device with internet connection.</li>
        <li>Easy navigation with responsive design for mobile and desktop.</li>
      </ul>

      <h4 className="mt-4">🔒 Why iNotes?</h4>
      <p>
        Unlike traditional notepads, <strong>iNotes</strong> stores your notes
        safely in the cloud. Whether you're a student, professional, or someone
        who just loves organizing thoughts — iNotes keeps your ideas safe and
        accessible.
      </p>

      <h4 className="mt-4">🚀 Our Goal</h4>
      <p>
        Our mission is to make note-taking effortless and secure. We want to
        help people focus on their ideas instead of worrying about losing them.
      </p>
    </div>
  );
};

export default About;
