import { GAMES_ID } from '@/common/constants'

export interface RuleSection {
  title: string
  items: string[]
}

export interface GameRules {
  summary: string
  sections: RuleSection[]
}

export const GAME_RULES: Record<string, GameRules> = {
  [GAMES_ID.TRUCO]: {
    summary: '2 jugadores o equipos (2v2). Gana el primero en llegar a 30 puntos.',
    sections: [
      {
        title: 'Objetivo',
        items: [
          'Llegar a 30 puntos (15 malas + 15 buenas).',
          'Se juega con baraja española de 40 cartas (sin 8 ni 9), repartiendo 3 cartas por jugador.'
        ]
      },
      {
        title: 'Cómo se suman puntos',
        items: [
          'Se ganan puntos con Envido, Truco (Retruco / Vale 4) y, si se acuerda, Flor.',
          'Cada punto se anota en el fósforo de a 1 hasta completar grupos de 5.'
        ]
      }
    ]
  },
  [GAMES_ID.BERENJENA]: {
    summary: '3+ jugadores. Gana quien termina con más puntos.',
    sections: [
      {
        title: 'Objetivo',
        items: [
          'Acertar exactamente cuántas bazas vas a ganar en cada ronda.',
          'En rondas sucesivas se reparten cantidades crecientes y decrecientes de cartas.'
        ]
      },
      {
        title: 'Cómo se puntúa',
        items: [
          'Si acertás tu apuesta: 5 puntos base + 1 por cada baza ganada.',
          'Si errás la apuesta: 0 puntos (nunca baja de 0).'
        ]
      }
    ]
  },
  [GAMES_ID.PEDRO]: {
    summary: '2+ jugadores. Gana la ronda quien suma menos puntos al cantar "Pedro".',
    sections: [
      {
        title: 'Inicio y turnos',
        items: [
          'Se reparten 4 cartas por jugador.',
          'Al inicio solo podés mirar 2 de tus cartas y después las dejás boca abajo.',
          'Por turno: agarrás 1 carta del medio (descarte) o del mazo y descartás 1.'
        ]
      },
      {
        title: 'Colar y penalizaciones',
        items: [
          'Podés colar si alguien tiró el mismo número que una carta tuya.',
          'Si mirás una carta que no corresponde o te equivocás de número al colar, te llevás una carta más dada vuelta.'
        ]
      },
      {
        title: 'Cartas especiales (al sacarlas del mazo y tirarlas)',
        items: [
          '10: ves una carta tuya.',
          '11: ves una carta de otro jugador.',
          '12: intercambias una carta boca abajo.'
        ]
      },
      {
        title: 'Acciones opcionales y cierre',
        items: [
          '-10 puntos si te quedás sin cartas.',
          '0 puntos: el comodín.',
          'La ronda la gana quien suma menos puntos al cantar "Pedro" (sin penalización extra si otro empató o tuvo menos).'
        ]
      }
    ]
  },
  [GAMES_ID.CHINCHON]: {
    summary: '2+ jugadores. Gana el último en quedar debajo del límite (usualmente 100).',
    sections: [
      {
        title: 'Cómo se juega',
        items: [
          'Formá escaleras del mismo palo o tríos/cuartetos del mismo número.',
          'En cada turno robás 1 carta (mazo o descarte) y descartás 1.',
          'Podés cortar cuando tus cartas sin combinar suman 5 o menos (o 7 según regla de casa).'
        ]
      },
      {
        title: 'Puntaje',
        items: [
          'Se suman los puntos de las cartas que no combinaron.',
          '-10 puntos al cerrar combinando las 7 cartas sin comodín.'
        ]
      }
    ]
  },
  [GAMES_ID.CHANCHO]: {
    summary: '3+ jugadores. Pierde quien completa primero la palabra CHANCHO.',
    sections: [
      {
        title: 'Cómo se juega',
        items: [
          'Todos pasan 1 carta al mismo tiempo al jugador de al lado diciendo "¡Chancho va!".',
          'Cuando alguien junta 4 cartas del mismo número, apoya la mano diciendo "¡Chancho!".',
          'El último en apoyar la mano pierde la ronda y suma una letra: C → H → A → N → C → H → O.'
        ]
      }
    ]
  },
  [GAMES_ID.EL_PINTOR]: {
    summary: '3+ jugadores. Uno dibuja, el resto adivina — buscá que adivinen algunos, no todos ni nadie.',
    sections: [
      {
        title: 'Objetivo',
        items: [
          'El pintor elige o recibe una categoría y dibuja intentando que no adivinen todos ni tampoco nadie.',
          'El resto de la mesa intenta adivinar lo que está dibujando.'
        ]
      },
      {
        title: 'Ejemplo de puntaje (3 jugadores)',
        items: [
          '0 adivinan: 0 puntos.',
          '1 adivina: +2 puntos.',
          '2 adivinan: +1 punto.',
          'Todos adivinan: -1 punto.'
        ]
      }
    ]
  }
}
