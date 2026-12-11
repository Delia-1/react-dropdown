import "./index.css";

// disabled dropdown prop to passe an array of disabled options?
// Make some props mandatory and other optionals for more flexibility
//disabled field
// Add toUpperCase option
// Make type control to get sure of the validity of the data

const Dropdown = ({
  label,
  name,
  options,
  customSelectLabel,
  styles = {},
  disabled = false,
  required = false,
  pickerIconAnimated,
}) => {
  const {
    containerDir,
    gap,
    containerMarginB,
    containerAlignItems,
    labelCol,
    labelFont,
    labelSize,
    selectRadius,
    selectW,
    selectOptionSize,
    selectTextAlign,
    selectBg,
    selectColor,
    selectBorderColor,
    selectBorderW,
    selectFont,
    optionBg,
    optionColor,
    optionCheckmark,
    pickerBorder,
    pickerBg,
    pickerRadius,
    pickerPadding,
    pickerMargin,
    pickerCustomization,
    pickerIconColor,
    pickerIconRotationDuration,
    pickerIconPlacement,
    pickerIconSize,
    pickerIcon,
    pickerIconWeight,
  } = styles;
  if (!options) {
    return;
  }

  const isObjectValue = typeof options[0] === "object";

  const handleChange = (e) => {
    const selectElem = e.currentTarget;
    const selectedOpt = selectElem.value;

    return selectedOpt;
  };

  return (
    <div
      style={{
        "--container-dir": containerDir,
        "--container-gap": gap,
        "--container-margin-bottom": containerMarginB,
        "--container-align-items": containerAlignItems,
        "--label-color": labelCol,
        "--label-size": labelSize,
        "--label-font": labelFont,
        "--select-border-radius": selectRadius,
        "--select-w": selectW,
        "--select-option-size": selectOptionSize,
        "--select-text-align": selectTextAlign,
        "--select-bg": selectBg,
        "--select-color": selectColor,
        "--select-border-color": selectBorderColor,
        "--select-border-width": selectBorderW,
        "--select-font": selectFont,
        "--option-bg": optionBg,
        "--option-color": optionColor,
        "--option-checkmark": optionCheckmark,
        "--picker-border": pickerBorder,
        "--picker-bg": pickerBg,
        "--picker-radius": pickerRadius,
        "--picker-padding": pickerPadding,
        "--picker-margin": pickerMargin,
        "--picker-customization": pickerCustomization,
        "--picker-icon-color": pickerIconColor,
        "--picker-icon-rotation-duration": pickerIconRotationDuration,
        "--picker-icon-placement": pickerIconPlacement,
        "--picker-icon-size": pickerIconSize,
        "--picker-icon": pickerIcon,
        "--picker-icon-weight": pickerIconWeight,
      }}
    >
      <div className="lrd-container">
        <label htmlFor={label} className="lrd-label">
          {label}
        </label>
        <select
          id={label}
          name={name || label}
          onChange={handleChange}
          className={
            pickerIconAnimated ? "lrd-select lrd-select-rotate" : "lrd-select"
          }
          disabled={disabled}
          required={required}
        >
          {customSelectLabel && (
            <option value="" className="lrd-option">
              {customSelectLabel}
            </option>
          )}

          {!isObjectValue
            ? options.map((option) => (
                <option key={option} value={option} className="lrd-option">
                  {option}
                </option>
              ))
            : options.map((option) => (
                <option
                  key={option.value}
                  value={option.value}
                  className="lrd-option"
                >
                  {option.label}
                </option>
              ))}
        </select>
      </div>
    </div>
  );
};

export default Dropdown;
