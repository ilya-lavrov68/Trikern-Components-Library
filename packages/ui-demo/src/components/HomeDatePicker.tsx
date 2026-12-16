import { DatePicker } from "@trikern/ui"

export default function HomeDatePicker({
  value,
  onChange,
}: {
  value: Date | undefined
  onChange: (date: Date | undefined) => void
}) {
  return (
    <DatePicker
      value={value}
      onChange={onChange}
      placeholder="Выберите дату"
      className="h-8 min-w-0 px-2 text-micro"
    />
  )
}
