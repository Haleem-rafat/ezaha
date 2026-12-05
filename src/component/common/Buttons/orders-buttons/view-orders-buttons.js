import React from "react";

import Sentoffermodel from "./sent-offer-model";
import Sentpickupdatemodel from "./sent-pick-up-date-model";
import Setcompletemodel from "./set-complete-model";
import Setdelivermodel from "./set-deliver-model";
import Setrejectmodel from "./set-reject-model";

// PENDING_PROVIDER_OFFER => (setoffer)
// AWAITING_DELIVERY => (set as deliver)
// EARLY_PICK_UP_REQUEST || FINAL_DATE_REACHED => (two button set as completes || send pickup date  )

// DELIVERED_ACTIVE => (close)
// PENDING_USER_PAYMENT => (close)
// COMPLETED => (close)
// USER_CANCELLED_ORDER => (close)
// USER_REJECTED_OFFER => (close)

const Viewordersbuttons = ({
  buttonsStat,
  requestId,
  orderId,
  onReload,
  dataButtons,
}) => {
  return (
    <div>
      <div>
        {buttonsStat === "PENDING_PROVIDER_OFFER" && (
          <div className="flex gap-x-3 sm:justify-end justify-center sm:mx-4 mx-auto">
            <Setrejectmodel
              requestId={requestId}
              onReload={onReload}
              numberOfContainers={dataButtons?.numberOfContainers}
              address={dataButtons?.address}
              containerSize={dataButtons?.container?.size}
            />
            <Sentoffermodel
              requestId={requestId}
              onReload={onReload}
              numberOfContainers={dataButtons?.numberOfContainers}
              address={dataButtons?.address}
              containerSize={dataButtons?.container?.size}
            />
          </div>
        )}
        {buttonsStat === "AWAITING_DELIVERY" && (
          <div className="flex gap-x-3 sm:justify-end justify-center sm:mx-4 mx-auto">
            <Setdelivermodel
              orderId={orderId}
              onReload={onReload}
              numberOfContainers={dataButtons?.numberOfContainers}
              address={dataButtons?.address}
              containerSize={dataButtons?.container?.size}
            />
          </div>
        )}
        {buttonsStat === "EARLY_PICK_UP_REQUEST" && (
          <div className="flex gap-x-3 sm:justify-end justify-center sm:mx-4 mx-auto">
            <Setcompletemodel orderId={orderId} onReload={onReload} />
            <Sentpickupdatemodel orderId={orderId} onReload={onReload} />
          </div>
        )}
        {buttonsStat === "FINAL_DATE_REACHED" && (
          <div className="flex gap-x-3 sm:justify-end justify-center sm:mx-4 mx-auto">
            <Setcompletemodel orderId={orderId} onReload={onReload} />
            <Sentpickupdatemodel orderId={orderId} onReload={onReload} />
          </div>
        )}
      </div>
    </div>
  );
};

export default Viewordersbuttons;
