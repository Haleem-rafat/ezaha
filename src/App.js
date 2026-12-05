import { Redirect, Route, Switch } from "react-router-dom";
import routes from "./routes";
import AuthLayout from "./layouts/Auth-Layouts";
import AppLayouts from "./layouts/App-Layouts";
import Editpersonalinfolayouts from "./layouts/edit-personal-info-layouts";
import { useEffect } from "react";
import { ToastContainer } from "react-toastify";
import Paymentlayouts from "./layouts/payment-layouts";
import { useLanguage } from "./context/language-context";

const basePath = process.env.REACT_APP_BASE_PATH || "";

function App() {
  const [lang] = useLanguage();
  useEffect(() => {
    const directionTag = document
      .getElementsByTagName("html")[0]
      .getAttribute("dir");
    const style = document.getElementById("semanticStyle");
    if (directionTag === "ltr") {
      style.href = `${basePath}/assets/css/semantic.min.css`;
    } else {
      style.href = `${basePath}/assets/css/semantic.rtl.min.css`;
    }
  }, [lang]);

  return (
    <div className="">
      <Switch>
        <Route path={routes.payment.payment} component={Paymentlayouts} />

        <Route path={routes.auth.default} component={AuthLayout} />
        <Route path={routes.Dashboard.default} component={AppLayouts} />
        <Route
          path={routes.ediPersonalInfo.default}
          component={Editpersonalinfolayouts}
        />
        <Redirect to={routes.Dashboard.containers.base} />
      </Switch>
      <ToastContainer
        position="top-center"
        autoClose={2000}
        hideProgressBar={false}
        closeOnClick={true}
        pauseOnHover={true}
        draggable={true}
        progress={undefined}
      />
    </div>
  );
}

export default App;
