'use client'

import { usePedro } from '@/stores/pedro'
import { RoundGameScreen } from '../game/round-game-screen'
import { RoundScoreboard } from '../game/round-scoreboard'
import { RoundDrawer } from '../game/round-drawer'
import { NumericRoundCarousel } from '../game/numeric-carousel'

function Pedro() {
  return (
    <RoundGameScreen useStore={usePedro}>
      <RoundDrawer useStore={usePedro}>
        <NumericRoundCarousel useStore={usePedro} />
      </RoundDrawer>
      <RoundScoreboard useStore={usePedro} best='lowest' />
    </RoundGameScreen>
  )
}

export default Pedro
