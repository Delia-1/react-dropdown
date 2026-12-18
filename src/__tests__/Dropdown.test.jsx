import { describe, it, expect, afterEach } from "vitest";
import { render, screen, cleanup, fireEvent } from "@testing-library/react";
import Dropdown from "../Dropdown";

const departments = ["Sales", "Marketing", "Engineering"];

const states = [
  { label: "California", value: "CA" },
  { label: "New York", value: "NY" },
  { label: "Texas", value: "TX" },
];
afterEach(cleanup);

describe("Dropdown", () => {
  describe("Rendering", () => {
    it("REN-01 - should render the label correctly", () => {
      render(<Dropdown label="Department" options={departments} />);

      const label = screen.getByText("Department");

      expect(label.tagName).toBe("LABEL");
      expect(label.textContent).toBe("Department");
    });

    it("REN-02 - should render the select correctly", () => {
      render(<Dropdown label="Department" options={departments} />);
      const select = screen.getByRole("combobox");

      expect(select.tagName).toBe("SELECT");
    });

    it("REN-03 - should render 3 options in the select", () => {
      render(<Dropdown label="Department" options={departments} />);
      const options = screen.getAllByRole("option");

      expect(options).toHaveLength(3);
    });

    it("REN-04 - should render options in the same order as the original array passed", () => {
      render(<Dropdown label="Department" options={departments} />);

      const options = screen.getAllByRole("option");
      const optionsArray = options.map((option) => option.value);

      expect(optionsArray).toEqual(departments);
    });

    it("REN-05 - should render multiple dropdown instances", () => {
      render(
        <>
          <Dropdown label="Department" options={departments} />
          <Dropdown label="State" options={states} />
        </>,
      );
      const dropdowns = screen.getAllByRole("combobox");

      expect(dropdowns).toHaveLength(2);
    });

    it("REN-06 - should render nothing when options are missing", () => {
      const { container } = render(<Dropdown label="Department" />);
      expect(container.innerHTML).toBe("");
    });
  });

  describe("Data handling", () => {
    it("DAT-01 - should preserve labels and values from an array of strings", () => {
      render(<Dropdown label="Department" options={departments} />);

      const options = screen.getAllByRole("option");
      const optionsName = options.map((option) => option.textContent);
      const optionsValue = options.map((option) => option.value);

      expect(optionsValue).toEqual(departments);
      expect(optionsName).toEqual(departments);
    });

    it("DAT-02 - should preserve labels, values and order from an array of objects", () => {
      render(<Dropdown label="State" options={states} />);

      const options = screen.getAllByRole("option");
      const objectRebuilded = options.map((option) => ({
        label: option.textContent,
        value: option.value,
      }));

      expect(objectRebuilded).toEqual(states);
    });

    it("DAT-03 - should render an empty select when options is an empty array", () => {
      render(<Dropdown label="State" options={[]} />);

      const select = screen.getByRole("combobox");
      const options = screen.queryAllByRole("option");

      expect(select.tagName).toBe("SELECT");
      expect(options).toHaveLength(0);
    });

    it("DAT-04 - should correctly render a single option", () => {
      render(<Dropdown label="State" options={["Sales"]} />);

      const options = screen.queryAllByRole("option");

      expect(options).toHaveLength(1);
      expect(options[0].textContent).toBe("Sales");
      expect(options[0].value).toBe("Sales");
    });

    it("DAT-05 - should preserve special characters in option labels and values", () => {
      const baseOptions = [
        "Sâlés",
        "L/e*g!a-l",
        "123",
        "Human Resources",
        "日本語",
        "R&D",
      ];
      render(<Dropdown label="State" options={baseOptions} />);

      const options = screen.queryAllByRole("option");
      const optionsText = options.map((option) => option.textContent);
      const optionsValue = options.map((option) => option.value);

      expect(optionsText).toEqual(baseOptions);
      expect(optionsValue).toEqual(baseOptions);
    });
  });

  describe("Feature", () => {
    it("Fea-01 - should render the customSelectLabel as first option when prop is passed", () => {
      render(
        <Dropdown
          label="Department"
          options={departments}
          customSelectLabel={"Select your state"}
        />,
      );
      const options = screen.queryAllByRole("option");

      expect(options[0].textContent).toEqual("Select your state");
      expect(options[0].value).toBe("");
    });

    it("Fea-02 - should render an disabled or required dropdown in the relative prop is passed", () => {
      const { rerender } = render(
        <Dropdown label="Department" options={departments} disabled />,
      );

      const select = screen.getByRole("combobox");
      expect(select.disabled).toBe(true);
      expect(select.required).toBe(false);

      rerender(<Dropdown label="Department" options={departments} required />);
      expect(select.required).toBe(true);
      expect(select.disabled).toBe(false);
    });

    it("Fea-03 - should render an animated picker when the pickerIconAnimated is passed ", () => {
      const { rerender } = render(
        <Dropdown
          label="Department"
          options={departments}
          pickerIconAnimated
        />,
      );
      const select = screen.getByRole("combobox");
      expect(select.classList).toContain("lrd-select-rotate");

      rerender(<Dropdown label="Department" options={departments} />);
      expect(select.classList).not.toContain("lrd-select-rotate");
    });

    it("Fea-04 - should apply all passed styles properties", () => {
      const styles = {
        containerDir: "row",
        gap: "2px",
        containerMarginB: "2px",
        containerAlignItems: "start",
        labelCol: "blue",
        labelFont: "cursive",
        labelSize: "20px",
        selectRadius: "2px",
        selectW: "200px",
        selectOptionSize: "20px",
        selectTextAlign: "center",
        selectBg: "blue",
        selectColor: "blue",
        selectBorderColor: "blue",
        selectBorderW: "2px",
        selectFont: "cursive",
        selectPadding: "2px",
        optionBg: "blue",
        optionColor: "blue",
        optionCheckmark: '"-"',
        pickerBorder: "1px solid red",
        pickerBg: "blue",
        pickerRadius: "2px",
        pickerPadding: "2px",
        pickerMargin: "2px",
        pickerCustomization: "base-select",
        pickerIconColor: "blue",
        pickerIconRotationDuration: "0.8s",
        pickerIconPlacement: "center",
        pickerIconSize: "20px",
        pickerIcon: '"+"',
        pickerIconWeight: "700",
      };

      const expectedVariables = {
        "--container-dir": "row",
        "--container-gap": "2px",
        "--container-margin-bottom": "2px",
        "--container-align-items": "start",
        "--label-color": "blue",
        "--label-size": "20px",
        "--label-font": "cursive",
        "--select-border-radius": "2px",
        "--select-w": "200px",
        "--select-option-size": "20px",
        "--select-text-align": "center",
        "--select-bg": "blue",
        "--select-color": "blue",
        "--select-border-color": "blue",
        "--select-border-width": "2px",
        "--select-font": "cursive",
        "--select-padding": "2px",
        "--option-bg": "blue",
        "--option-color": "blue",
        "--option-checkmark": '"-"',
        "--picker-border": "1px solid red",
        "--picker-bg": "blue",
        "--picker-radius": "2px",
        "--picker-padding": "2px",
        "--picker-margin": "2px",
        "--picker-customization": "base-select",
        "--picker-icon-color": "blue",
        "--picker-icon-rotation-duration": "0.8s",
        "--picker-icon-placement": "center",
        "--picker-icon-size": "20px",
        "--picker-icon": '"+"',
        "--picker-icon-weight": "700",
      };

      const { container } = render(
        <Dropdown label="Department" options={departments} styles={styles} />,
      );
      const wrapper = container.firstElementChild;
      Object.entries(expectedVariables).forEach(([variable, value]) => {
        expect(wrapper.style.getPropertyValue(variable)).toBe(value);
      });
    });
  });

  describe("Accessibility", () => {
    it("Acc-01 - should have a label associated to the select and its name est correct", () => {
      render(<Dropdown label="Department" options={departments} />);
      const label = screen.getByLabelText("Department");
      const role = screen.getByRole("combobox", { name: "Department" });
      expect(label).toBe(role);
    });
  });

  describe("Native behaviour", () => {
    it("Nat-01 - sould render the first option before an interaction and the chosen one after", () => {
      render(<Dropdown label="Department" options={departments} />);
      const select = screen.getByRole("combobox");
      expect(select.value).toBe("Sales");

      fireEvent.change(select, {
        target: { value: "Marketing" },
      });

      expect(select.value).toBe("Marketing");
    });
  });

  describe("Form integration", () => {
    it("FRM-01 - should give the right values to formData with an explicit name and a label fallback if no name provided", () => {
      const { container } = render(
        <form>
          <Dropdown
            label="Department"
            options={departments}
            name="department"
          />
          <Dropdown label="State" options={states} />,
        </form>,
      );
      const form = container.querySelector("form");
      const formData = new FormData(form);

      expect(formData.get("department")).toBe("Sales");
      expect(formData.get("State")).toBe("CA");
      expect(formData.has("Department")).toBe(false);
    });
    it("FRM-02 - should exclude from FormData a disabled select, and a required select with an empty customSelectLabel should block the form validation until an option is selected", () => {
      const { container } = render(
        <form>
          <Dropdown
            label="Department"
            options={departments}
            name="department"
            disabled
          />
          <Dropdown
            label="State"
            name="state"
            options={states}
            customSelectLabel="Select your state"
            required
          />
        </form>,
      );
      const form = container.querySelector("form");
      const formData = new FormData(form);
      const stateSelect = screen.getByRole("combobox", { name: "State" });
      expect(formData.has("department")).toBe(false);

      expect(form.checkValidity()).toBe(false);

      fireEvent.change(stateSelect, {
        target: { value: "NY" },
      });
      const updatedFormData = new FormData(form);

      expect(updatedFormData.get("state")).toBe("NY");
      expect(form.checkValidity()).toBe(true);
    });
  });
});
