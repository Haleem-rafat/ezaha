import React from "react";
import { Redirect, Route } from "react-router-dom";
import { Switch } from "react-router-dom";
import Createnewpassword from "../pages/auth/create-new-password";
import Forgetpassword from "../pages/auth/forget-password";
import Login from "../pages/auth/log-in";
import Otpforgetpassword from "../pages/auth/otp-forget-password";
import routes from "../routes";

const AuthLayout = () => {
  return (
    <div className="bg-maincolor h-screen">
      <Switch>
        <Route path={routes.auth.logIn} component={Login} />
        <Route path={routes.auth.forgetPassword} component={Forgetpassword} />
        <Route
          path={routes.auth.forgetPasswordOtp}
          component={Otpforgetpassword}
        />
        <Route
          path={routes.auth.Createnewpassword}
          component={Createnewpassword}
        />
        <Redirect to={routes.auth.logIn} />
      </Switch>
    </div>
  );
};

export default AuthLayout;
