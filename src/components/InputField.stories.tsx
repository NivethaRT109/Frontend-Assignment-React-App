import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { InputField } from './InputField'

const meta = {
  title: 'Components/InputField',
  component: InputField,
  parameters: {
    layout: 'centered',
    docs: { description: { component: 'Flexible input with validation states, variants, and sizes.' } },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'radio', options: ['filled', 'outlined', 'ghost'] },
    size: { control: 'radio', options: ['sm', 'md', 'lg'] },
  },
} satisfies Meta<typeof InputField>
export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    label: 'Email',
    placeholder: 'you@example.com',
    helperText: 'We will never share your email.',
    variant: 'outlined',
    size: 'md',
  }
}

export const Error: Story = {
  args: {
    label: 'Email',
    placeholder: 'you@example.com',
    helperText: 'We will never share your email.',
    errorMessage: 'Please enter a valid email address',
    invalid: true,
  }
}

export const Disabled: Story = {
  args: {
    label: 'Name',
    placeholder: 'Type here...',
    disabled: true,
  }
}

export const Loading: Story = {
  args: {
    label: 'Searching',
    placeholder: 'Type to search...',
    loading: true,
  }
}

export const WithClearButton: Story = {
  render: (args) => {
    const [val, setVal] = useState('Hello')
    return <InputField {...args} value={val} onChange={(e) => setVal(e.target.value)} clearable label="Message" />
  }
}

export const PasswordToggle: Story = {
  args: {
    label: 'Password',
    placeholder: 'Enter your password',
    passwordToggle: true,
    type: 'password'
  }
}

export const DarkMode: Story = {
  render: (args) => (
    <div className="dark p-6 bg-gray-900 w-[400px]">
      <InputField {...args} label="Dark mode" helperText="This supports dark theme." />
    </div>
  )
}
