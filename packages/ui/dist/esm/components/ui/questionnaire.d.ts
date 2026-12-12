import * as React from "react";
/**
 * Questionnaire — пошаговый опрос с прогрессом.
 *
 *   const steps = [
 *     { id: "goal", title: "Цель", question: "Для чего нужен брендбук?", options: ["Сайт", "Презентации"] },
 *   ]
 *   <Questionnaire steps={steps} onComplete={(answers) => …} />
 *
 * Зачем по шагам: один длинный список вопросов отпугивает, а шаги дают
 * ощущение продвижения и позволяют вернуться назад. Прогресс — часть
 * интерфейса, а не украшение: пользователь должен знать, сколько осталось.
 *
 * Ответы копятся в объекте { [stepId]: string }. Кнопка «Назад» не теряет
 * выбор. onComplete срабатывает на последнем шаге.
 */
interface QuestionnaireStep {
    id: string;
    title: string;
    question: string;
    options: string[];
    helperText?: string;
}
interface QuestionnaireProps {
    steps: QuestionnaireStep[];
    onComplete?: (answers: Record<string, string>) => void;
    className?: string;
    finishLabel?: string;
}
declare function Questionnaire({ steps, onComplete, className, finishLabel }: QuestionnaireProps): React.JSX.Element | null;
export { Questionnaire };
export type { QuestionnaireStep, QuestionnaireProps };
//# sourceMappingURL=questionnaire.d.ts.map