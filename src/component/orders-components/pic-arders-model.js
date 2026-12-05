import React from "react";
import { Button, Header, Image, Modal } from "semantic-ui-react";

function Picordersmodel({ pic }) {
  const [open, setOpen] = React.useState(false);

  return (
    <Modal
      className="w-96  rounded-xl scale-in"
      onClose={() => setOpen(false)}
      onOpen={() => setOpen(true)}
      open={open}
      closeIcon
      trigger={
        <img
          className="w-32 h-14 object-cover border-maincolor/70 border-2 rounded-lg cursor-pointer  "
          src={pic}
          alt="pic"
        />
      }
    >
      <div>
        <img className="w-full h-full rounded-xl " src={pic} alt="pic" />
      </div>
    </Modal>
  );
}

export default Picordersmodel;
