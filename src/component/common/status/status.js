import React from "react";
import { AiOutlineClockCircle } from "react-icons/ai";
import { BsCheckLg } from "react-icons/bs";
import { FiGitBranch } from "react-icons/fi";
import { GiCancel } from "react-icons/gi";
import { useLanguage } from "../../../context/language-context";
import { content } from "../../../localization/content";
//  AWAITING_DELIVERY =>   On the way  // yes
//  DELIVERED_ACTIVE =>   Arrived //yes
//  PENDING_PROVIDER_OFFER =>   Requested // no
//  PENDING_USER_PAYMENT =>   Waiting for the user // no
//  COMPLETED =>   Completed //yes
//  USER_CANCELLED_ORDER || PAYMENT_TIMED_OUT =>   Cancelled // no
//  USER_REJECTED_OFFER =>   Rejected by user /no
//  PROVIDER_REJECTED_REQUEST=> Rejected by provider // no
//  EARLY_PICK_UP_REQUEST =>  Early pickup request // yes
//  FINAL_DATE_REACHED =>  Regular pickup date // yes

const Status = ({ statusOrder }) => {
  const [lang, setLang] = useLanguage("");
  const langContent = content[lang];

  return (
    <div>
      {statusOrder === "AWAITING_DELIVERY" && (
        <div className="bg-[#0F96CF]/10 text-[#0F96CF] text-xs font-normal py-1 rounded-lg w-fit mx-auto px-4  ">
          {langContent.status.onTheWay}
        </div>
      )}
      {statusOrder === "DELIVERED_ACTIVE" && (
        <div className="bg-maincolor/10 text-maincolor text-xs font-normal py-1 rounded-lg w-fit mx-auto px-6  ">
          {langContent.status.arrived}
        </div>
      )}
      {statusOrder === "PENDING_PROVIDER_OFFER" && (
        <div className="bg-[#C72D2DCC]/10 text-[#C72D2DCC] text-xs font-normal py-1 rounded-lg w-fit mx-auto px-4 ">
          {langContent.status.requested}
        </div>
      )}
      {statusOrder === "PENDING_USER_PAYMENT" && (
        <div className="bg-buttonYllow/10 text-buttonYllow text-xs font-normal py-1 rounded-lg w-fit mx-auto px-3 ">
          {langContent.status.waitingForTheUser}
        </div>
      )}
      {statusOrder === "COMPLETED" && (
        <div className="bg-maincolor/10 text-maincolor text-xs font-normal py-1 rounded-lg w-fit mx-auto px-4  ">
          {langContent.status.completed}
        </div>
      )}
      {statusOrder === "USER_CANCELLED_ORDER" ||
      statusOrder === "PAYMENT_TIMED_OUT" ? (
        <div className="bg-[#C72D2D]/10 text-[#C72D2D] text-xs font-normal py-1 rounded-lg w-fit mx-auto px-4  ">
          {langContent.status.canceled}
        </div>
      ) : (
        ""
      )}
      {statusOrder === "USER_REJECTED_OFFER" && (
        <div className="bg-textGray1/10 text-textGray1 text-xs font-normal py-1 rounded-lg w-fit mx-auto px-4">
          {langContent.status.rejectedus}
        </div>
      )}
      {statusOrder === "PROVIDER_REJECTED_REQUEST" && (
        <div className="bg-textGray1/10 text-textGray1 text-xs font-normal py-1 rounded-lg w-fit mx-auto px-4">
          {langContent.status.rejectedpr}
        </div>
      )}
      {statusOrder === "EARLY_PICK_UP_REQUEST" && (
        <div className="bg-buttonYllow/10 text-buttonYllow text-xs font-normal py-1 rounded-lg w-fit mx-auto px-4 ">
          {langContent.status.earlypickuprequest}
        </div>
      )}
      {statusOrder === "FINAL_DATE_REACHED" && (
        <div className="bg-textGray1/10 text-textGray1 text-xs font-normal py-1 rounded-lg w-fit mx-auto px-6  ">
          {langContent.status.regularpickupdate}
        </div>
      )}
    </div>
  );
};

export default Status;
