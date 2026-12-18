# Light React Dropdown

A lightweight React library designed to easily integrate customizable dropdown components into your applications.

Built on the native HTML `<select>` element, it provides a simple, flexible, and modular solution that adapts to your project's needs.

The library also provides optional advanced picker customization through modern CSS features while preserving native dropdown functionality on unsupported browsers.

## Live Demo

Explore the component and its customization options through the interactive demo.

[Try Light React Dropdown](https://delia-1.github.io/react-dropdown/)

## Installation

Install Light React Dropdown using npm:

```bash
npm install @delia-1/light-react-dropdown
```

React 18 or 19 is required.

## Import

Import the `Dropdown` component and its stylesheet into your React application:

```jsx
import { Dropdown } from "@delia-1/light-react-dropdown";
import "@delia-1/light-react-dropdown/style.css";
```

The component and its CSS are distributed separately, allowing you to manage the styles independently.

## Quick Start

```jsx
import { Dropdown } from "@delia-1/light-react-dropdown";
import "@delia-1/light-react-dropdown/style.css";

const departments = ["Sales", "Marketing", "Engineering"];

function App() {
  return (
    <Dropdown label="Department" name="department" options={departments} />
  );
}

export default App;
```

The dropdown uses the native HTML `<select>` element and supports both arrays of strings and arrays of objects.

## Usage

Light React Dropdown automatically adapts to two different data formats: arrays of strings and arrays of objects.

### 1. Array of strings

You can provide a simple array of strings.

```jsx
const departments = ["Sales", "Marketing", "Engineering"];

<Dropdown label="Department" options={departments} />;
```

Each string is used as both the displayed text and the option's value.

### 2. Array of objects

You can also provide an array of objects containing `label` and `value` properties.

```jsx
const departments = [
  { label: "Sales", value: "sales" },
  { label: "Marketing", value: "marketing" },
  { label: "Engineering", value: "engineering" },
];

<Dropdown label="Department" name="department" options={departments} />;
```

In this case:

- `label` defines the text displayed to the user.
- `value` defines the value associated with the selected option.

This allows you to separate the displayed text from the actual value.

## Props

| Prop                 | Type    | Required | Description                                                                                    |
| -------------------- | ------- | -------- | ---------------------------------------------------------------------------------------------- |
| `label`              | string  | Yes\*    | Text identifying the dropdown.                                                                 |
| `options`            | array   | Yes      | Array of strings or objects containing `label` and `value`.                                    |
| `name`               | string  | No       | HTML name attribute used for form submission. Defaults to `label` when omitted.                |
| `customSelectLabel`  | string  | No       | Adds an initial option with a custom label and an empty value.                                 |
| `disabled`           | boolean | No       | Disables user interaction and excludes the dropdown from form submission. Defaults to `false`. |
| `required`           | boolean | No       | Enables native HTML form validation. Defaults to `false`.                                      |
| `pickerIconAnimated` | boolean | No       | Enables picker icon rotation. Defaults to `false`. Requires advanced picker customization.     |
| `styles`             | object  | No       | Allows customization of the dropdown appearance.                                               |

_`label` is intended to be provided for proper identification and usability. Runtime validation is not yet implemented._

## Optional name property

The `name` property is optional.

When provided, its value is used as the HTML `name` attribute.

```jsx
<Dropdown
  label="Choose your department"
  name="department"
  options={departments}
/>
```

The selected value can be retrieved using:

```js
formData.get("department");
```

If `name` is omitted, the component automatically uses the `label` value as a fallback.

```jsx
<Dropdown label="Department" options={departments} />
```

In this case:

```js
formData.get("Department");
```

**Important:** FormData keys are case-sensitive. If `name` is omitted, changing the `label` also changes the field name used during form submission.

## Native HTML attributes

Light React Dropdown supports the native HTML `disabled`
and `required` attributes.

Both properties are optional and default to `false`.

### Disabled dropdown

The `disabled` prop prevents user interaction with the dropdown.

```jsx
<Dropdown
  label="Department"
  name="department"
  options={departments}
  disabled={true}
/>
```

When a dropdown is disabled:

- The user cannot open the dropdown or select another option.
- The dropdown is skipped during keyboard navigation using Tab.
- Its name and value are excluded from form submission and FormData.
- The dropdown is excluded from native form validation.

### Required dropdown

The `required` prop enables native HTML form validation.

```jsx
<Dropdown
  label="Department"
  name="department"
  options={departments}
  customSelectLabel="Select a department"
  required={true}
/>
```

The browser prevents form submission until a valid option
is selected.

> **Important:** To require an explicit user selection,
> use `customSelectLabel` together with `required`.
>
> Without `customSelectLabel`, the first available option
> is selected by default. If its value is not empty,
> the required field is already considered valid.

### Combining disabled and required

Both properties can be used together.

```jsx
<Dropdown
  label="Department"
  name="department"
  options={departments}
  customSelectLabel="Select a department"
  disabled={true}
  required={true}
/>
```

When both properties are enabled, the dropdown remains
disabled and is excluded from native form validation.

These behaviors are provided directly by the native HTML
`<select>` element and do not require additional JavaScript
validation logic.

## Styling

Light React Dropdown provides a `styles` prop to customize the appearance and layout of the component.

The `styles` prop accepts an object containing CSS customization properties.

Each property is optional. If a property is not provided, the component uses its default CSS value.

### Example

```jsx
<Dropdown
  label="Department"
  name="department"
  options={departments}
  styles={{
    containerDir: "column",
    containerAlignItems: "center",
    gap: "10px",
    containerMarginB: "20px",
    labelCol: "green",
    labelSize: "20px",
    labelFont: "Arial",
    selectFont: "Arial",
    selectRadius: "8px",
    selectW: "250px",
    selectOptionSize: "16px",
    selectTextAlign: "center",
    selectBg: "#f5f5f5",
    selectColor: "#333",
    selectBorderColor: "green",
    selectBorderW: "2px",
    optionBg: "white",
    optionColor: "black",
  }}
/>
```

### Available style properties

#### Container

| Property              | CSS property     | Default   | Description                                                           |
| --------------------- | ---------------- | --------- | --------------------------------------------------------------------- |
| `containerDir`        | `flex-direction` | `row`     | Defines the layout direction.                                         |
| `containerAlignItems` | `align-items`    | `stretch` | Defines the alignment of the label and dropdown along the cross axis. |
| `gap`                 | `gap`            | `0px`     | Defines spacing between the label and dropdown.                       |
| `containerMarginB`    | `margin-bottom`  | `20px`    | Defines the bottom margin.                                            |

The behavior of `containerAlignItems` depends on the container direction.

For example, setting `containerAlignItems` to `center` with a `row` layout vertically aligns the label and dropdown.

This can be particularly useful when advanced picker customization is enabled.

#### Label

| Property    | CSS property  | Default      | Description                    |
| ----------- | ------------- | ------------ | ------------------------------ |
| `labelCol`  | `color`       | `black`      | Defines the label text color.  |
| `labelSize` | `font-size`   | `16px`       | Defines the label font size.   |
| `labelFont` | `font-family` | `sans-serif` | Defines the label font family. |

#### Select

| Property            | CSS property       | Default       | Description                                  |
| ------------------- | ------------------ | ------------- | -------------------------------------------- |
| `selectRadius`      | `border-radius`    | `4px`         | Defines the border radius.                   |
| `selectW`           | `width`            | `fit-content` | Defines the dropdown width.                  |
| `selectOptionSize`  | `font-size`        | `14px`        | Defines the text size of the select element. |
| `selectTextAlign`   | `text-align`       | `start`       | Defines text alignment.                      |
| `selectBg`          | `background-color` | `white`       | Defines the dropdown background color.       |
| `selectColor`       | `color`            | `black`       | Defines the dropdown text color.             |
| `selectBorderColor` | `border-color`     | `black`       | Defines the border color.                    |
| `selectBorderW`     | `border-width`     | `1px`         | Defines the border width.                    |
| `selectFont`        | `font-family`      | `sans-serif`  | Defines the dropdown font family.            |
| `selectPadding`     | `padding`          | `0`           | Defines the dropdown select inner spacing.   |

#### Options

| Property          | CSS property       | Default | Description                                                                              |
| ----------------- | ------------------ | ------- | ---------------------------------------------------------------------------------------- |
| `optionBg`        | `background-color` | `white` | Defines the options' background color.                                                   |
| `optionColor`     | `color`            | `black` | Defines the options' text color.                                                         |
| `optionCheckmark` | `content`          | `""`    | Defines the selected option's checkmark content. Requires advanced picker customization. |

#### Picker customization

| Property              | CSS property | Default | Description                                                      |
| --------------------- | ------------ | ------- | ---------------------------------------------------------------- |
| `pickerCustomization` | `appearance` | `auto`  | Enables advanced picker customization when set to `base-select`. |

#### Picker

The following properties require advanced picker customization.

| Property        | CSS property    | Default           | Description                       |
| --------------- | --------------- | ----------------- | --------------------------------- |
| `pickerBorder`  | `border`        | `1px solid black` | Defines the picker border.        |
| `pickerBg`      | `background`    | `white`           | Defines the picker background.    |
| `pickerRadius`  | `border-radius` | `0`               | Defines the picker border radius. |
| `pickerPadding` | `padding`       | `0`               | Defines the picker inner spacing. |
| `pickerMargin`  | `margin`        | `0`               | Defines the picker outer spacing. |

#### Picker icon

The following properties require advanced picker customization.

| Property                     | CSS property          | Default          | Description                                                                            |
| ---------------------------- | --------------------- | ---------------- | -------------------------------------------------------------------------------------- |
| `pickerIcon`                 | `content`             | Disclosure arrow | Defines the picker icon content.                                                       |
| `pickerIconColor`            | `color`               | `#000000`        | Defines the textual icon color.                                                        |
| `pickerIconSize`             | `font-size`           | `16px`           | Defines the textual icon font size.                                                    |
| `pickerIconWeight`           | `font-weight`         | `400`            | Defines the textual icon font weight.                                                  |
| `pickerIconPlacement`        | `align-self`          | `center`         | Defines the picker icon alignment.                                                     |
| `pickerIconRotationDuration` | `transition-duration` | `0.4s`           | Defines the duration of the picker icon rotation transition when animation is enabled. |

### CSS values

Style properties accept standard CSS values supported by the corresponding CSS property.

**Colors**

All valid CSS color formats can be used, including:

```jsx
labelCol: "red";
selectBg: "#f5f5f5";
selectColor: "rgb(50, 50, 50)";
selectBorderColor: "hsl(120, 100%, 25%)";
pickerIconColor: "#333333";
```

**Fonts**

The `labelFont` and `selectFont` properties accept valid CSS `font-family` values, including generic font families, system fonts and custom fonts available in the application.

```jsx
labelFont: "Arial";
labelFont: "Georgia, serif";
selectFont: "monospace";
selectFont: "'Open Sans', sans-serif";
```

Custom fonts must already be loaded by the application.

**Sizes and dimensions**

Properties controlling sizes and spacing accept valid CSS values appropriate to each property.

```jsx
labelSize: "18px";
selectW: "100%";
selectRadius: "0.5rem";
gap: "10px";
containerMarginB: "2em";
pickerPadding: "10px";
pickerMargin: "5px";
pickerIconSize: "20px";
```

**Content**

The `pickerIcon` and `optionCheckmark` properties accept valid CSS `content` values.

Textual content must include the quotation marks required by CSS.

```jsx
pickerIcon: '"▼"';
optionCheckmark: '"✓"';
```

Images can also be provided using the CSS `url()` function.

```jsx
pickerIcon: 'url("/icons/arrow.svg")';
```

To display empty content, use:

```jsx
pickerIcon: '""';
optionCheckmark: '""';
```

**Backgrounds**

Unlike `selectBg` and `optionBg`, which use the CSS `background-color` property, `pickerBg` uses the CSS `background` shorthand property.

It therefore supports colors, gradients, images and other valid CSS background values.

```jsx
pickerBg: "#f5f5f5";
pickerBg: "linear-gradient(to bottom, white, lightblue)";
pickerBg: 'url("/images/background.png") center / cover no-repeat';
```

**Duration**

The `pickerIconRotationDuration` property accepts valid CSS time values expressed in seconds or milliseconds.

```jsx
pickerIconRotationDuration: "0.5s";
pickerIconRotationDuration: "500ms";
```

### Notes

- All style properties are optional.
- Default values are applied when a property is not provided.
- The component uses CSS custom properties internally.
- Native HTML `<select>` and `<option>` styling may vary depending on the browser and operating system.
- Some visual aspects of native dropdown options cannot be fully customized through CSS.
- Advanced picker customization must be explicitly enabled and depends on browser support.

## Advanced picker customization

Light React Dropdown supports advanced customization of the native dropdown picker using modern CSS features.

This functionality is disabled by default to preserve the standard native dropdown behavior.

### Enabling picker customization

To enable advanced customization, set `pickerCustomization` to `base-select` inside the `styles` object.

```jsx
<Dropdown
  label="Department"
  name="department"
  options={departments}
  styles={{
    pickerCustomization: "base-select",
    containerAlignItems: "center",
  }}
/>
```

On supported browsers, this enables additional customization of the picker, picker icon and selected option's checkmark.

### Customizing the picker

The picker can be customized independently of the select element and its options.

```jsx
<Dropdown
  label="Department"
  options={departments}
  styles={{
    pickerCustomization: "base-select",
    containerAlignItems: "center",
    pickerBorder: "2px solid green",
    pickerRadius: "8px",
    pickerPadding: "10px",
    pickerMargin: "5px",
    pickerBg: "linear-gradient(to bottom, white, lightgreen)",
    optionBg: "transparent",
    optionColor: "black",
  }}
/>
```

**Understanding picker and option backgrounds**

- `selectBg` defines the background of the select element.
- `pickerBg` defines the background of the opened picker.
- `optionBg` defines the background of each individual option.

Since options have a white background by default, they may cover the picker background.

Use `pickerPadding` to create visible spacing around the options or set `optionBg` to `transparent` to display the picker background behind them.

### Customizing and animating the picker icon

The picker icon can be replaced with textual content, Unicode characters or images.

The `pickerIconAnimated` prop enables a 180-degree rotation when the dropdown opens. The icon returns to its initial position when the dropdown closes.

```jsx
<Dropdown
  label="Department"
  options={departments}
  pickerIconAnimated={true}
  styles={{
    pickerCustomization: "base-select",
    containerAlignItems: "center",
    pickerIcon: '"▼"',
    pickerIconColor: "green",
    pickerIconSize: "20px",
    pickerIconWeight: "bold",
    pickerIconPlacement: "center",
    pickerIconRotationDuration: "0.5s",
    optionCheckmark: '"✓"',
  }}
/>
```

**Important:** `pickerIconAnimated` is a component prop, not a property of the `styles` object.

The rotation transition duration can be customized independently for each dropdown instance.

### Using imported images

You can use an imported image as a custom picker icon by passing its resolved URL to the CSS `url()` function.

```jsx
import arrowIcon from "./assets/arrow.svg";

<Dropdown
  label="Department"
  options={departments}
  pickerIconAnimated={true}
  styles={{
    pickerCustomization: "base-select",
    containerAlignItems: "center",
    pickerIcon: `url("${arrowIcon}")`,
    pickerIconSize: "0px",
    pickerIconRotationDuration: "0.4s",
  }}
/>;
```

This example assumes that the application's build tool resolves imported image assets to URLs.

The `pickerIconSize: "0px"` setting can help prevent incorrect rotation behavior with imported images.

See the Known limitations section for more information about image customization.

### Customizing the checkmark

The `optionCheckmark` property allows you to customize the indicator displayed next to the selected option.

```jsx
<Dropdown
  label="Department"
  options={departments}
  customSelectLabel="Choose a department"
  styles={{
    pickerCustomization: "base-select",
    optionCheckmark: '"✓"',
  }}
/>
```

When advanced picker customization is enabled, the default checkmark content is empty.

You can explicitly provide a checkmark or leave it empty depending on your application's design.

## Browser compatibility

Light React Dropdown uses a progressive enhancement approach to advanced picker customization.

The library checks browser support using the following CSS feature query:

```css
@supports (appearance: base-select) and selector(::picker(select)) {
  /* Advanced picker customization */
}
```

Advanced picker customization is only applied when the required CSS features are supported and `pickerCustomization` is set to `base-select`.

On unsupported browsers, the component falls back to the standard native HTML `<select>` element.

The dropdown remains functional, including option selection, keyboard navigation, native validation and form submission.

Standard styling properties remain available, although their visual rendering may vary depending on the browser and operating system.

### Browser compatibility matrix

The following results are based on manual desktop browser testing of version 0.2.0 using the production build of the interactive demo.

| Feature                       | Chrome 158 | Edge 159 | Firefox 162 | Safari 18 |
| ----------------------------- | ---------- | -------- | ----------- | --------- |
| Rendering and alignment       | ✅         | ✅       | ✅          | ✅        |
| Option selection              | ✅         | ✅       | ✅          | ✅        |
| Standard styling              | ✅         | ✅       | ✅          | ✅        |
| Advanced picker customization | ✅         | ✅       | ⚠️          | ➖        |
| Picker icon customization     | ✅         | ✅       | ➖          | ➖        |
| Picker icon animation         | ✅         | ✅       | ➖          | ➖        |
| Custom option checkmark       | ✅         | ✅       | ➖          | ➖        |
| Disabled attribute            | ✅         | ✅       | ✅          | ✅        |
| Required attribute            | ✅         | ✅       | ✅          | ✅        |
| Keyboard navigation           | ✅         | ✅       | ✅          | ✅        |
| Form submission and reset     | ✅         | ✅       | ✅          | ✅        |
| No console errors             | ✅         | ✅       | ✅          | ✅        |

**Legend:**

- ✅ Fully supported in the tested environment.
- ⚠️ Partially supported.
- ➖ Advanced customization unavailable; native functionality remains available.

### Tested browser versions

| Browser | Version            |
| ------- | ------------------ |
| Chrome  | 158.0.8127.108     |
| Edge    | 159.0.4402.55      |
| Firefox | 162.0.1            |
| Safari  | 18 (macOS Sequoia) |

All essential dropdown functionality passed manual testing across the four tested browsers.

Advanced picker customization, custom picker icons, icon rotation and custom checkmarks depend on the browser's support for modern customizable select features.

These results reflect the tested browser versions and do not guarantee identical behavior across older or newer versions, operating systems or mobile browsers.

## Accessibility

Light React Dropdown is built on the native HTML `<select>` element rather than a custom JavaScript dropdown implementation.

This approach preserves native browser functionality, including keyboard navigation, focus management and form integration.

The component associates its label with the select element. When using multiple dropdown instances, provide unique label values to avoid duplicate HTML IDs.

The `disabled` and `required` props preserve native HTML
semantics and browser validation behavior without requiring
custom JavaScript validation or additional ARIA attributes.

### Reduced motion

The library respects the user's `prefers-reduced-motion` system preference.

When reduced motion is enabled, the picker icon rotation transition is automatically disabled.

The icon still changes its orientation when the dropdown opens or closes, but the change occurs instantly without an animated transition.

No additional configuration is required.

## Known limitations

### Imported image customization

The following properties apply to textual icons, including the default disclosure arrow and Unicode characters:

- `pickerIconColor`
- `pickerIconSize`
- `pickerIconWeight`

These properties use the CSS `color`, `font-size` and `font-weight` properties.

They do not directly control the color, dimensions or weight of imported SVG or raster images provided through `url()`.

When using imported images, prepare the image with the desired dimensions and appearance before importing it into your application.

The visual effect of `pickerIconWeight` on textual icons also depends on the font being used.

### Imported image rotation

During testing, imported images could rotate around an unexpected center when picker icon animation was enabled.

If this behavior occurs, set `pickerIconSize` to `0px`.

```jsx
pickerIconSize: "0px";
```

This workaround can prevent the font size from interfering with the rotation of the imported image.

### Picker background visibility

The picker background may be partially or completely covered by individual option backgrounds.

To make the picker background visible, use:

```jsx
optionBg: "transparent";
```

Alternatively, use `pickerPadding` to create visible spacing between the picker border and its options.

### Updating customSelectLabel during development

During development, changes to `customSelectLabel` may not always be immediately reflected in the dropdown.

A full page refresh or restarting the development build may be necessary to display the updated label.

### Browser-dependent customization

Advanced picker customization relies on modern CSS features that are not supported uniformly across all browsers.

The following limitations were observed during manual browser testing of version 0.2.0.

#### Firefox

- Advanced picker customization is partially supported.
- Custom picker icons are not rendered.
- Picker icon rotation is unavailable, including animation of the native fallback icon.
- Custom option checkmarks are not displayed.

#### Safari

- Advanced picker customization is unavailable.
- Custom picker icons are not rendered.
- Picker icon rotation is unavailable.
- Native option checkmarks remain visible instead of the requested custom checkmark.

These limitations do not prevent the dropdown from functioning correctly.

Option selection, keyboard navigation, native form validation, disabled and required attributes, form submission and reset remain functional across all tested browsers.

Native select and option rendering may vary depending on the browser and operating system.

These observations apply to the browser versions listed in the Browser compatibility section.

## Artifact integrity and provenance

All packages generated by the CI workflow are automatically attested using Sigstore and verified before being uploaded to GitHub Actions.

Users who wish to independently verify a downloaded CI artifact can use GitHub CLI:

```bash
gh attestation verify *.tgz --repo Delia-1/react-dropdown
```

This requires an authenticated GitHub CLI and a directory containing a single `.tgz` package.

Artifact attestations establish integrity and build provenance but do not guarantee the absence of vulnerabilities.
