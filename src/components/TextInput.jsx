import React from "react";

// Text Input Component
export const TextInput = ({
  label,
  name,
  value,
  onChange,
  onBlur,                 // ✅ ADDED
  errors = {},             // ✅ ADDED
  placeholder = "",
  type = "text",
  required = false,
  disabled = false,
  className = "",
  style = {},
  containerClass = "",
  ...props
}) => {
  const inputId = `input-${name}`;

  // For file inputs, we must NOT set value
  const inputProps =
    type === "file"
      ? {
          name,
          onChange,
          onBlur,          // ✅ ADDED
          type,
          placeholder,
          required,
          disabled,
          className,
          style,
          ...props,
        }
      : {
          id: inputId,
          name,
          value,
          onChange,
          onBlur,          // ✅ ADDED
          type,
          placeholder,
          required,
          disabled,
          className,
          style,
          ...props,
        };

    return (
    <div className={`form-section ${containerClass}`}>
      {label && <h3>{label}</h3>}

      <input {...inputProps} />

      {errors?.[name] && (
        <div className="error-text" style={{ color: "red", fontSize: "12px" }}>
          {errors[name]}
        </div>
      )}
    </div>
  );
};

// Select Input Component
export const SelectInput = ({
  label,
  name,
  value,
  onChange,
  options = [],
  required = false,
  disabled = false,
  className = "",
  style = {},
  containerClass = "",
  ...props
}) => {
  const selectId = `select-${name}`;

  return (
    <div className={`form-section ${containerClass}`}>
      {label && <h3>{label}</h3>}
      <select
        id={selectId}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        className={className}
        style={style}
        {...props}
      >
        {options.map((option, index) => (
          <option key={index} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

// Textarea Component
export const TextareaInput = ({
  label,
  name,
  value,
  onChange,
  placeholder = "",
  required = false,
  disabled = false,
  className = "",
  style = {},
  containerClass = "",
  rows = 4,
  ...props
}) => {
  const textareaId = `textarea-${name}`;

  return (
    <div className={`form-section ${containerClass}`}>
      {label && <h3>{label}</h3>}
      <textarea
        id={textareaId}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        className={className}
        style={style}
        rows={rows}
        {...props}
      />
    </div>
  );
};

// Sub Input Component (for grouped fields)
export const SubInput = ({
  name,
  value,
  onChange,
  placeholder = "",
  type = "text",
  required = false,
  disabled = false,
  className = "",
  style = {},
  ...props
}) => {
  return (
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      disabled={disabled}
      className={`sub-input ${className}`}
      style={style}
      {...props}
    />
  );
};

// Dynamic Form Field Renderer
export const FormField = ({
  fieldConfig,
  name,
  value,
  onChange,
  onBlur,          // ✅ ADDED
  errors,          // ✅ ADDED
  formData,
  ...props
}) => {
  const config = fieldConfig || {};

  switch (config.type) {
    case "select":
      return (
        <SelectInput
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}      // ✅ PASS DOWN
          errors={errors}      // ✅ PASS DOWN
          label={config.label}
          options={config.options || []}
          required={config.required}
          disabled={config.disabled}
          className={config.className}
          style={config.style}
          placeholder={config.placeholder}
          {...props}
        />
      );

    case "textarea":
      return (
        <TextareaInput
          name={name}
          value={value}
          onChange={onChange}
          label={config.label}
          required={config.required}
          disabled={config.disabled}
          className={config.className}
          style={config.style}
          rows={config.rows}
          placeholder={config.placeholder}
          {...props}
        />
      );

    case "date":
    case "number":
    case "text":
    case "tel":
    case "email":
    case "search":
    default:
      return (
        <TextInput
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}      // ✅ ADD THIS
          errors={errors}      // ✅ ADD THIS
          label={config.label}
          type={config.type}
          required={config.required}
          disabled={config.disabled}
          className={config.className}
          style={config.style}
          placeholder={config.placeholder}
          {...props}
        />
      );
  }
};

// Form Section Component
export const FormSection = ({ title, children, className = "", ...props }) => {
  if (!title) {
    return (
      <div className={className} {...props}>
        {children}
      </div>
    );
  }

  return (
    <div className={`form-section ${className}`} {...props}>
      <h3>{title}</h3>
      {children}
    </div>
  );
};

// Form Row Component (for 2-column layouts)
export const FormRow = ({
  children,
  className = "",
  gap = "20px",
  ...props
}) => {
  return (
    <div
      className={`form-row ${className}`}
      style={{ gap, ...props.style }}
      {...props}
    >
      {children}
    </div>
  );
};

// Package Fields Component (for grouped inputs)
export const PackageFields = ({
  children,
  className = "",
  columns = 2,
  gap = "15px",
  ...props
}) => {
  const columnsClass = columns === 3 ? "three-columns" : "";

  return (
    <div
      className={`package-fields ${columnsClass} ${className}`}
      style={{ gap, ...props.style }}
      {...props}
    >
      {children}
    </div>
  );
};

// Sub Fields Component (for wrapped sub-inputs)
export const SubFields = ({
  children,
  className = "",
  gap = "12px",
  ...props
}) => {
  return (
    <div
      className={`sub-fields ${className}`}
      style={{ gap, ...props.style }}
      {...props}
    >
      {children}
    </div>
  );
};

// Dynamic Form Section Renderer
export const DynamicFormSection = ({
  sectionConfig,
  formData,
  onBlur,           // ✅ ADDED
  errors,           // ✅ ADDED
  onChange,
  fieldsConfig,
}) => {
  const { title, layout, fields } = sectionConfig;

  const renderField = (fieldName) => {
    const fieldConfig = fieldsConfig[fieldName];
    if (!fieldConfig) return null;

    return (
      <FormField
        key={fieldName}
        fieldConfig={fieldConfig}
        name={fieldName}
        value={
          fieldConfig.type === "file"
            ? undefined // 🔥 file input must be uncontrolled
            : formData[fieldName] || ""
        }
        onChange={onChange}
        onBlur={onBlur}     // ✅ PASS DOWN
        errors={errors}     // ✅ PASS DOWN
        formData={formData}
      />
    );
  };

  const renderComplexSection = (complexConfig) => {
    if (complexConfig.type === "form-row") {
      return (
        <FormRow style={{ marginTop: "10px" }}>
          {complexConfig.fields.map(renderField)}
        </FormRow>
      );
    } else if (complexConfig.type === "sub-fields") {
      return (
        <SubFields style={{ marginTop: "10px" }}>
          {complexConfig.fields.map(renderField)}
        </SubFields>
      );
    } else if (complexConfig.type === "package-fields") {
      return (
        <PackageFields>{complexConfig.fields.map(renderField)}</PackageFields>
      );
    } else if (
      complexConfig.type === "custom" &&
      complexConfig.layout === "inline"
    ) {
      return (
        <div className="package-fields">
          {complexConfig.fields.map((fieldDef, index) => (
            <div
              key={index}
              className={fieldDef.containerClass || "form-section"}
            >
              {renderField(fieldDef.field)}
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  if (layout === "form-row") {
    return (
      <FormSection title={title}>
        <FormRow style={{ marginTop: "10px" }}>
          {fields.map(renderField)}
        </FormRow>
      </FormSection>
    );
  }

  if (layout === "package-fields") {
    return (
      <FormSection title={title}>
        <PackageFields>{fields.map(renderField)}</PackageFields>
      </FormSection>
    );
  }

  if (layout === "complex") {
    return (
      <FormSection title={title}>
        {fields.map((complexConfig, index) => (
          <React.Fragment key={index}>
            {renderComplexSection(complexConfig)}
          </React.Fragment>
        ))}
      </FormSection>
    );
  }

  // Default full layout
  return <FormSection title={title}>{fields.map(renderField)}</FormSection>;
};
