import useTheme from '@/providers/theme/use-theme'
import { Button } from '../ui/button'
import { IconMoon, IconSun } from '@tabler/icons-react'
import type { ComponentProps } from 'react'

const ModeToggle = ({ ...props }: ComponentProps<typeof Button>) => {
  const { theme, setTheme } = useTheme()

  const handleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  return (
    <Button {...props} onClick={() => handleTheme()}>
      <IconSun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
      <IconMoon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
      <span className="sr-only">Cambiar tema</span>
    </Button>
  )
}

export default ModeToggle
