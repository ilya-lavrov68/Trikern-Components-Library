import type { Meta, StoryObj } from "@storybook/react"

import { Button } from "../button"

const meta = {
  title: "UI/Button",
  component: Button,
  args: { children: "Button" },
  argTypes: {
    variant: { control: "select", options: [{{button.variantsQuoted}}] },
    size: { control: "select", options: [{{button.sizesQuoted}}] },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

{{#each button.variants}}
export const {{this.capitalized}}: Story = { args: { variant: "{{this.value}}" } }
{{/each}}

export const Loading: Story = { args: { loading: true } }
export const Disabled: Story = { args: { disabled: true } }
