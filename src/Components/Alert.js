import React from "react";

export default function Alert(props) {
  const capitalize = (word) => {
    let lower = word.toLowerCase();
    return lower.charAt(0).toUpperCase() + lower.slice(1);
    // first index capital baki as it is slice ignoring first
  };
  return (
    <>
      {props.alert && (
        <div
          className={`alert alert-${props.alert.msgtyp} alert-dismissible fade show`}
          role="alert"
        >
          <strong>{capitalize(props.alert.msgtyp)}! </strong> {props.alert.msg}
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="alert"
            aria-label="Close"
          ></button>
        </div>
      )}
    </>
  );
}
