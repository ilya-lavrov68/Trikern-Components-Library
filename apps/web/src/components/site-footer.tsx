import { Link } from "react-router-dom"
import { RiArrowRightLine, RiGithubFill } from "@remixicon/react"

const base = import.meta.env.BASE_URL
const asset = (path: string) => `${base}${path.replace(/^\//, "")}`

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t bg-foreground text-background">
      <div className="site-container grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:py-16">
        <div className="max-w-sm">
          <Link
            to="/"
            aria-label="Trikern UI — на главную"
            className="inline-flex rounded-md bg-background/5 p-2"
          >
            <img
              src={asset("logos/WhiteTextTrikern.svg")}
              alt="Trikern UI"
              className="h-10 w-auto dark:hidden"
            />
            <img
              src={asset("logos/BlackTextTrikern.svg")}
              alt=""
              aria-hidden="true"
              className="hidden h-10 w-auto dark:block"
            />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-6 text-background/65">
            Открытая библиотека React-компонентов для самостоятельной настройки.
            Построена на ui-sdk и открытых веб-стандартах.
          </p>
        </div>
        <div>
          <h2 className="mb-3 text-sm font-semibold">Документация</h2>
          <ul className="space-y-2 text-sm text-background/65">
            <li>
              <Link
                className="transition-colors hover:text-background"
                to="/docs"
              >
                Начало работы
              </Link>
            </li>
            <li>
              <Link
                className="transition-colors hover:text-background"
                to="/installation"
              >
                Установка
              </Link>
            </li>
            <li>
              <Link
                className="transition-colors hover:text-background"
                to="/docs/theming"
              >
                Темизация
              </Link>
            </li>
            <li>
              <Link
                className="transition-colors hover:text-background"
                to="/docs/accessibility"
              >
                Доступность
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="mb-3 text-sm font-semibold">Библиотека</h2>
          <ul className="space-y-2 text-sm text-background/65">
            <li>
              <Link
                className="transition-colors hover:text-background"
                to="/components"
              >
                Компоненты
              </Link>
            </li>
            <li>
              <Link
                className="transition-colors hover:text-background"
                to="/blocks"
              >
                Blocks
              </Link>
            </li>
            <li>
              <Link
                className="transition-colors hover:text-background"
                to="/charts"
              >
                Charts
              </Link>
            </li>
            <li>
              <Link
                className="transition-colors hover:text-background"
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
            href="https://github.com/ilya-lavrov68/Trikern-Components-Library"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm text-background/65 transition-colors hover:text-background"
          >
            <RiGithubFill aria-hidden="true" className="size-4" />
            GitHub
            <RiArrowRightLine aria-hidden="true" className="size-3.5" />
          </a>
          <p className="mt-5 text-xs leading-5 text-background/45">
            Лицензия проекта — MIT. Trikern не является частью shadcn/ui.
          </p>
        </div>
      </div>
      <div className="site-container flex flex-col gap-2 border-t border-background/15 py-5 text-xs text-background/45 sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} Trikern UI</span>
        <span>
          Создано для разработчиков, которым важен контроль над интерфейсом.
        </span>
      </div>
    </footer>
  )
}
