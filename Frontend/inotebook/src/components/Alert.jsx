import React from "react";

function Alert(props) {
  const capitalize = (word) => {
    if (!word) return "";
    const lower = word.toLowerCase();
    return lower.charAt(0).toUpperCase() + lower.slice(1);
  };

  return (
    <div style={{ height: "40px" }}>
      {props.alert && (
        <div
          className={`alert alert-${props.alert.type} alert-dismissible fade show`}
          role="alert"
          style={{
            position: "fixed",   // 🔑 keeps it on screen
            top: "60px",         // adjust below navbar
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: "9999",      // stays above everything
            width: "90%",
            maxWidth: "600px",
          }}
        >
          <strong>{capitalize(props.alert.type)}</strong>: {props.alert.msg}
        </div>
      )}
    </div>
  );
}

export default Alert;
