import type * as React from "react"
import type { Meta, StoryObj } from "@storybook/react"

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../card"
import { Button } from "../button"

const meta = {
  title: "UI/Card",
  component: Card,
  argTypes: {
    variant: { control: "select", options: [{{card.variantsQuoted}}] },
    padding: { control: "select", options: ["compact", "normal", "spacious"] },
  },
  render: (args: React.ComponentProps<typeof Card>) => (
    <Card {...args} className="max-w-sm">
      <CardHeader>
        <CardTitle>Заголовок</CardTitle>
        <CardDescription>Описание карточки</CardDescription>
      </CardHeader>
      <CardContent>
        <Button size="sm">Действие</Button>
      </CardContent>
    </Card>
  ),
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
