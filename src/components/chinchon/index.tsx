'use client'

import { useChinchon } from '@/stores/chinchon'
import { RoundGameScreen } from '../game/round-game-screen'
import { RoundScoreboard } from '../game/round-scoreboard'
import { RoundDrawer } from '../game/round-drawer'
import { NumericRoundCarousel } from '../game/numeric-carousel'

function Chinchon() {
  return (
    <RoundGameScreen useStore={useChinchon}>
      <RoundDrawer useStore={useChinchon}>
        <NumericRoundCarousel useStore={useChinchon} />
      </RoundDrawer>
      <RoundScoreboard useStore={useChinchon} best='lowest' />
    </RoundGameScreen>
  )
}

export default Chinchon
