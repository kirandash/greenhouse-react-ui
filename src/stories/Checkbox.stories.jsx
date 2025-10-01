import React from 'react';
import { Checkbox } from '../Checkbox';

export default {
  title: 'Components/Checkbox',
  component: Checkbox,
  argTypes: {
    checked: { control: 'boolean' },
    disabled: { control: 'boolean' },
    error: { control: 'boolean' },
  },
};

const Template = (args) => <Checkbox {...args} />;

export const Unchecked = Template.bind({});
Unchecked.args = {
  checked: false,
};

export const Checked = Template.bind({});
Checked.args = {
  checked: true,
};

export const DisabledUnchecked = Template.bind({});
DisabledUnchecked.args = {
  checked: false,
  disabled: true,
};

export const DisabledChecked = Template.bind({});
DisabledChecked.args = {
  checked: true,
  disabled: true,
};

export const ErrorUnchecked = Template.bind({});
ErrorUnchecked.args = {
  checked: false,
  error: true,
};

export const ErrorChecked = Template.bind({});
ErrorChecked.args = {
  checked: true,
  error: true,
};
