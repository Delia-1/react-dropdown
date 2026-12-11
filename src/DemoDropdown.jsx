import Dropdown from "./Dropdown";
import { useState } from "react";
import "./DemoDropdown.css";

const states = [
  { label: "Virginia", value: "VA" },
  { label: "Washington", value: "WA" },
  { label: "West Virginia", value: "WV" },
  { label: "Wisconsin", value: "WI" },
  { label: "Wyoming", value: "WY" },
];

const departments = [
  "Sales",
  "Marketing",
  "Engineering",
  "Human Resources",
  "Legal",
];

const countries = ["France", "Italy", "Germany", "United States"];

const languages = ["English", "French", "Italian", "German"];

const themes = ["Light", "Dark", "System"];

const priorities = ["Low", "Medium", "High", "Urgent"];

const baseStyles = {
  containerDir: "column",
  containerAlignItems: "start",
  containerMarginB: "0px",
  gap: "8px",
  labelCol: "#334155",
  labelSize: "14px",
  labelFont: "Arial, sans-serif",
  selectFont: "Arial, sans-serif",
  selectOptionSize: "14px",
  selectW: "100%",
  selectRadius: "8px",
  selectBg: "#ffffff",
  selectColor: "#1e293b",
  selectBorderColor: "#cbd5e1",
  selectBorderW: "1px",
};

const pickerStyles = {
  pickerCustomization: "base-select",
  pickerBorder: "1px solid #cbd5e1",
  pickerRadius: "8px",
  pickerPadding: "6px",
  pickerMargin: "6px 0px",
  pickerBg: "#f8fafc",
  pickerIconColor: "#4f46e5",
  optionBg: "transparent",
  optionColor: "#1e293b",
  optionCheckmark: '"✓"',
};

const DemoDropdown = () => {
  const [data, setData] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const dataUser = {
      firstName: formData.get("firstName"),
      state: formData.get("state"),
      department: formData.get("department"),
    };

    setData(dataUser);
    form.reset();
  };

  return (
    <main className="demo-page">
      <header className="demo-header">
        <span className="demo-badge">React component library</span>

        <h1>Light React Dropdown</h1>

        <p>Lightweight, customizable and built on the native HTML select.</p>

        <div className="demo-tags">
          <span>Native HTML</span>
          <span>CSS customization</span>
          <span>Progressive enhancement</span>
        </div>
      </header>

      <section className="demo-section">
        <h2>Explore the components</h2>

        <div className="demo-grid">
          {/* Native dropdown */}

          <article className="demo-card">
            <span className="demo-category">01 — Native</span>

            <h3>Basic dropdown</h3>

            <p>A simple native dropdown with no additional configuration.</p>

            <Dropdown
              label="Country"
              name="country"
              options={countries}
              customSelectLabel="Select a country"
            />
          </article>

          {/* Horizontal layout */}

          <article className="demo-card">
            <span className="demo-category">02 — Layout</span>

            <h3>Horizontal layout</h3>

            <p>
              Control the direction, alignment and spacing of your dropdown.
            </p>

            <Dropdown
              label="Language"
              name="language"
              options={languages}
              styles={{
                ...baseStyles,
                containerDir: "row",
                containerAlignItems: "center",
                gap: "10px",
                selectW: "150px",
                selectPadding: "5px 2px",
              }}
            />
          </article>

          {/* Custom picker */}

          <article className="demo-card">
            <span className="demo-category">03 — Custom picker</span>

            <h3>Appearance settings</h3>

            <p>
              Customize the picker background, borders and selected option
              indicator.
            </p>

            <Dropdown
              label="Theme"
              name="theme"
              options={themes}
              styles={{
                ...baseStyles,
                ...pickerStyles,
                pickerBg: "linear-gradient(135deg, #dddfffe1, #ffffff)",
                pickerIcon: '"🔵"',
                pickerIconSize: "10px",
                selectPadding: "5px",
                pickerIconWeight: "bold",
                pickerIconPlacement: "center",
                pickerBorder: "1px solid #7d91f9",
                selectFont: "cursive",
                labelFont: "cursive",
              }}
            />
          </article>

          {/* Animated picker */}

          <article className="demo-card">
            <span className="demo-category">04 — Animation</span>

            <h3>Task priority</h3>

            <p>
              Customize and animate the picker icon when opening the dropdown.
            </p>

            <Dropdown
              label="Priority"
              name="priority"
              options={priorities}
              customSelectLabel="Select a priority"
              pickerIconAnimated={true}
              styles={{
                ...baseStyles,
                ...pickerStyles,
                pickerIcon: '"+"',
                pickerIconSize: "16px",
                pickerIconWeight: "bold",
                pickerIconRotationDuration: "0.5s",
                selectPadding: "5px",
                selectBg: "#eef2ff",
                selectBorderColor: "#818cf8",
                pickerBg: "#ffffff",
                optionCheckmark: "none",
              }}
            />
          </article>
        </div>
      </section>

      <section className="demo-section demo-card">
        <span className="demo-category">05 — Native HTML attributes</span>
        <h2>Disabled and required</h2>

        <p>
          Light React Dropdown supports native HTML attributes such as disabled
          and required, without additional JavaScript logic.
        </p>

        <div className="demo-grid">
          {/* Disabled dropdown */}
          <article className=" demo-form-card">
            <h3>Disabled dropdown</h3>

            <p>
              Prevents user interaction and excludes the field from form
              submission.
            </p>

            <Dropdown
              label="Disabled department"
              name="disabledDepartment"
              options={["Sales", "Marketing", "Engineering"]}
              disabled={true}
              styles={{ ...baseStyles, selectPadding: "2px" }}
            />
          </article>

          {/* Required dropdown */}
          <article>
            <h3>Required dropdown</h3>

            <p>Select an option before submitting the form.</p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Form successfully submitted!");
              }}
            >
              <Dropdown
                label="Required department"
                name="requiredDepartment"
                options={["Sales", "Marketing", "Engineering"]}
                customSelectLabel="Select a department"
                required={true}
                styles={{
                  ...baseStyles,
                  selectPadding: "2px",
                  containerMarginB: "8px",
                }}
              />

              <button className="demo-button-tertiary" type="submit">
                Submit
              </button>
            </form>

            <p className="demo-note">
              Use customSelectLabel with required to enforce an explicit user
              selection. Otherwise, the first option is selected by default.
            </p>
          </article>
        </div>
      </section>

      {/* Form integration */}

      <section className="demo-section">
        <h2>Form integration</h2>

        <article className="demo-card demo-form-card">
          <span className="demo-category">06 — Real-world example</span>

          <h3>Create an employee</h3>

          <p>
            Combine native form submission with different dropdown data formats.
          </p>

          <form onSubmit={handleSubmit} className="demo-form">
            <div className="demo-field">
              <label htmlFor="firstName">First name</label>

              <input
                id="firstName"
                type="text"
                name="firstName"
                placeholder="John"
              />
            </div>

            <Dropdown
              label="Department"
              name="department"
              options={departments}
              customSelectLabel="Select a department"
              pickerIconAnimated={true}
              styles={{
                ...baseStyles,
                ...pickerStyles,
                pickerIcon: '"▼"',
                pickerIconSize: "12px",
              }}
            />

            <Dropdown
              label="State"
              name="state"
              options={states}
              customSelectLabel="Select a state"
              pickerIconAnimated={true}
              styles={{
                ...baseStyles,
                ...pickerStyles,
                pickerIcon: '"▼"',
                pickerIconSize: "12px",
              }}
            />

            <div className="demo-actions">
              <button type="reset" className="demo-button-secondary">
                Reset
              </button>

              <button type="submit" className="demo-button-primary">
                Save employee
              </button>
            </div>
          </form>

          {data && (
            <div className="demo-result" role="status">
              <h4>Submitted form data</h4>

              <pre>{JSON.stringify(data, null, 2)}</pre>
            </div>
          )}
        </article>
      </section>

      <footer className="demo-footer">
        Light React Dropdown — Built on native HTML and modern CSS.
      </footer>
    </main>
  );
};

export default DemoDropdown;
