/**
 * Types and utility functions for the CheckboxGroupInput component.
 *
 * @packageDocumentation
 */

import type { Stringable } from '@emperorrag/utilities';

/**
 * Represents the props for the CheckboxGroupInput component.
 *
 * @remarks
 * The `input` property contains the configuration for the checkbox group.
 * The optional `styles` property allows custom styling.
 *
 * @property input - Configuration object for the checkbox group.
 * @property styles - Optional styles for the checkbox group.
 *
 * @example
 * ```tsx
 * <CheckboxGroupInput input={config} styles={customStyles} />
 * ```
 */
export interface CheckboxGroupInputProps {
	input: CheckboxGroupInputConfig;
	styles?: CheckboxGroupInputStyles;
}

/**
 * Specifies validation constraints for the CheckboxGroupInput component.
 *
 * @remarks
 * - `min` and `max` define the minimum and maximum number of checkboxes that must be selected.
 * - `required` is intentionally omitted for this input type.
 *
 * @property min - Minimum number of selections allowed.
 * @property max - Maximum number of selections allowed.
 * @property required - Not applicable for checkbox groups.
 *
 * @example
 * ```ts
 * const validations: CheckboxGroupInputValidations = { min: 1, max: 3 };
 * ```
 */
export interface CheckboxGroupInputValidations {
	min?: number;
	max?: number;
	required?: never;
}

/**
 * Configuration object for a CheckboxGroupInput instance.
 *
 * @remarks
 * This interface defines all required and optional properties for rendering a checkbox group.
 *
 * @property id - Unique identifier for the checkbox group.
 * @property formId - Identifier for the parent form.
 * @property errorId - Identifier for the error message element.
 * @property name - Name attribute for the input group.
 * @property key - React key for the group.
 * @property defaultValue - Default selected value(s), can be a single value or array.
 * @property options - Array of available checkbox options.
 * @property valid - Indicates if the input is valid (affects ARIA attributes).
 *
 * @example
 * ```ts
 * const config: CheckboxGroupInputConfig = {
 *   id: "colors",
 *   formId: "mainForm",
 *   errorId: "colors-error",
 *   name: "favoriteColors",
 *   key: "colors-group",
 *   defaultValue: ["red", "blue"],
 *   options: [{ label: "Red", value: "red" }, { label: "Blue", value: "blue" }],
 *   valid: true
 * };
 * ```
 */
export interface CheckboxGroupInputConfig {
	id: string;
	formId: string;
	errorId: string;
	name: string;
	key: string;
	defaultValue?: Stringable | Stringable[];
	options: CheckboxGroupInputOption[];
	valid: boolean; //related to aria-invalid and aria-describedby
}

/**
 * Represents a single option in the CheckboxGroupInput.
 *
 * @property label - Display label for the checkbox option.
 * @property value - Value associated with the checkbox option.
 *
 * @example
 * ```ts
 * const option: CheckboxGroupInputOption = { label: "Apple", value: "apple" };
 * ```
 */
export interface CheckboxGroupInputOption {
	label: string;
	value: Stringable;
}

/**
 * Defines custom styles for the CheckboxGroupInput component.
 *
 * @property styles - CSS class names or style definitions as a string.
 *
 * @example
 * ```ts
 * const styles: CheckboxGroupInputStyles = { styles: "my-custom-class" };
 * ```
 */
export interface CheckboxGroupInputStyles {
	styles: string;
}
