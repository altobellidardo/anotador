'use client'

import { HelpCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger
} from '@/components/ui/drawer'
import { GAME_RULES } from '@/lib/rules'

interface RulesDrawerProps {
  gameId: string
  gameName: string
}

export function RulesDrawer({ gameId, gameName }: RulesDrawerProps) {
  const rules = GAME_RULES[gameId]
  if (!rules) return null

  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button
          type='button'
          variant='ghost'
          size='sm'
          aria-label={`Ver reglas de ${gameName}`}
          className='ml-auto gap-1.5 text-muted-foreground hover:text-foreground touch-manipulation'
        >
          <HelpCircle className='size-4' />
          <span>Reglas</span>
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <div className='mx-auto flex w-full max-w-lg flex-col overflow-hidden'>
          <DrawerHeader className='text-left'>
            <DrawerTitle>Reglas de {gameName}</DrawerTitle>
            <DrawerDescription>{rules.summary}</DrawerDescription>
          </DrawerHeader>
          <div className='max-h-[55dvh] space-y-5 overflow-y-auto px-4 pb-2'>
            {rules.sections.map((section) => (
              <section key={section.title} className='space-y-2'>
                <h3 className='text-xs font-bold tracking-wider text-muted-foreground uppercase'>
                  {section.title}
                </h3>
                <ul className='space-y-1.5 text-sm leading-relaxed text-foreground'>
                  {section.items.map((item) => (
                    <li key={item} className='flex gap-2'>
                      <span className='text-muted-foreground select-none'>•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          <DrawerFooter>
            <DrawerClose asChild>
              <Button type='button' variant='outline' className='w-full'>
                Cerrar
              </Button>
            </DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  )
}
