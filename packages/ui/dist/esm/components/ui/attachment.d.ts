import * as React from "react";
/**
 * Attachment — прикреплённый файл: иконка, имя, размер, удаление.
 *
 *   <Attachment name="brief.pdf" size="248 КБ" onRemove={() => …} />
 *
 * Показывает файл до отправки — пользователь видит, что именно приложил,
 * а не полагается на память. Кнопка удаления обязательна: ошибочно
 * выбранный файл надо убрать без перезагрузки формы.
 *
 * Размер форматируйте в человекочитаемом виде (КБ, МБ), а не байтами.
 * Для изображений вместо иконки показывайте миниатюру — так проще узнать
 * файл.
 */
interface AttachmentProps extends React.ComponentProps<"div"> {
    name: string;
    size?: string;
    icon?: React.ReactNode;
    onRemove?: () => void;
    removeLabel?: string;
}
declare function Attachment({ name, size, icon, onRemove, removeLabel, className, ...props }: AttachmentProps): React.JSX.Element;
declare function AttachmentGroup({ className, ...props }: React.ComponentProps<"div">): React.JSX.Element;
export { Attachment, AttachmentGroup };
export type { AttachmentProps };
//# sourceMappingURL=attachment.d.ts.map