import React from "react";
import { Field } from "formik";
import InputForm from "../input-form/Input-Form";
import ErrorMessage from "./error-message";

function FormikInput({
  label,
  name,
  className,
  classNamee,
  placeholder,
  value,
  icon,
  login,
  ...props
}) {
  return (
    <>
      <Field name={name}>
        {({ form, field }) => {
          const { errors, touched } = form;
          return (
            <div>
              <InputForm
                label={label}
                placeholder={placeholder}
                type={props.type}
                value={value}
                icon={icon}
                {...field}
                {...props}
                login={login}
                className={className}
              />
              <p className="mx-12">
                {touched[name] && errors[name] && (
                  <ErrorMessage error={errors[name]} />
                )}
              </p>
            </div>
          );
        }}
      </Field>
    </>
  );
}

export default FormikInput;
