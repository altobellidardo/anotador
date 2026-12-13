'use client'

import { useBerenjena } from '@/stores/berenjena'
import { RoundGameScreen } from '../game/round-game-screen'
import { RoundScoreboard } from '../game/round-scoreboard'
import { RoundDrawer } from '../game/round-drawer'
import { BerenjenaCarousel } from './carousel'

function Berenjena() {
  return (
    <RoundGameScreen useStore={useBerenjena}>
      <RoundDrawer useStore={useBerenjena}>
        <BerenjenaCarousel useStore={useBerenjena} />
      </RoundDrawer>
      <RoundScoreboard useStore={useBerenjena} best='highest' positive='success' />
    </RoundGameScreen>
  )
}

export default Berenjena
