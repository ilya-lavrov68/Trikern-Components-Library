import { Link } from "react-router-dom"
import { RiArrowRightLine, RiGithubFill } from "@remixicon/react"

const base = import.meta.env.BASE_URL
const asset = (path: string) => `${base}${path.replace(/^\//, "")}`

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t bg-background text-foreground">
      <div className="site-container grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:py-16">
        <div className="max-w-sm">
          <Link
            to="/"
            aria-label="Trikern UI — на главную"
            className="inline-flex rounded-md bg-muted p-2"
          >
            <img
              src={asset("logos/BlackTextTrikern.svg")}
              alt=""
              aria-hidden="true"
              className="h-10 w-auto dark:hidden"
            />
            <img
              src={asset("logos/WhiteTextTrikern.svg")}
              alt=""
              aria-hidden="true"
              className="hidden h-10 w-auto dark:block"
            />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-6 text-muted-foreground">
            Открытая библиотека React-компонентов для самостоятельной настройки.
            Построена на ui-sdk и открытых веб-стандартах.
          </p>
        </div>
        <div>
          <h2 className="mb-3 text-sm font-semibold">Документация</h2>
          <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
            <li>
              <Link
                className="transition-colors hover:text-foreground"
                to="/docs"
              >
                Начало работы
              </Link>
            </li>
            <li>
              <Link
                className="transition-colors hover:text-foreground"
                to="/installation"
              >
                Установка
              </Link>
            </li>
            <li>
              <Link
                className="transition-colors hover:text-foreground"
                to="/docs/theming"
              >
                Темизация
              </Link>
            </li>
            <li>
              <Link
                className="transition-colors hover:text-foreground"
                to="/docs/accessibility"
              >
                Доступность
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="mb-3 text-sm font-semibold">Библиотека</h2>
          <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
            <li>
              <Link
                className="transition-colors hover:text-foreground"
                to="/components"
              >
                Компоненты
              </Link>
            </li>
            <li>
              <Link
                className="transition-colors hover:text-foreground"
                to="/blocks"
              >
                Blocks
              </Link>
            </li>
            <li>
              <Link
                className="transition-colors hover:text-foreground"
                to="/charts"
              >
                Charts
              </Link>
            </li>
            <li>
              <Link
                className="transition-colors hover:text-foreground"
                to="/themes"
              >
                Темы
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="mb-3 text-sm font-semibold">Проект</h2>
          <a
            href="https://github.com/ilya-lavrov68/trikern-ui"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <RiGithubFill aria-hidden="true" className="size-4" />
            GitHub
            <RiArrowRightLine aria-hidden="true" className="size-3.5" />
          </a>
          <p className="mt-5 text-xs leading-5 text-muted-foreground">
            Лицензия проекта — MIT. Trikern не является частью shadcn/ui.
          </p>
        </div>
      </div>
      <div className="site-container flex flex-col gap-2 border-t border-border py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} Trikern UI</span>
        <span>
          Создано для разработчиков, которым важен контроль над интерфейсом.
        </span>
      </div>
    </footer>
  )
}
