'use client';

import { CheckboxGroup } from '@radix-ui/themes';
import type { CheckboxGroupInputProps } from './CheckboxGroupInput.types';
import { isValueArrayOfStringable, toArray, toString, type Stringable } from '@emperorrag/utilities';

export default function CheckboxGroupInput({ input: { id, formId, errorId, name, key, defaultValue, options, valid } }: CheckboxGroupInputProps) {
	return (
		<CheckboxGroup.Root
			id={id}
			key={key}
			defaultValue={
				defaultValue
					? isValueArrayOfStringable(defaultValue)
						? toString(defaultValue)
						: toString(toArray(defaultValue) satisfies Stringable[])
					: undefined
			}
			name={name}
		>
			{options.map(({ label, value }) => {
				return (
					<CheckboxGroup.Item
						key={`${key}-${toString(value)}`}
						id={`${id}-${toString(value)}`}
						form={formId}
						value={toString(value)}
						aria-invalid={!valid || undefined}
						aria-describedby={!valid ? errorId : undefined}
					>
						{label}
					</CheckboxGroup.Item>
				);
			})}
		</CheckboxGroup.Root>
	);
}
