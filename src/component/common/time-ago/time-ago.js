import React from "react";
import ReactTimeAgo from "react-time-ago";

export default function Timeago({ date }) {
  return (
    <div>
      Last seen: <ReactTimeAgo date={date} />
    </div>
  );
}
